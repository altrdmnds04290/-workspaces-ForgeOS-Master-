import Fastify from 'fastify';
import cors from '@fastify/cors';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// --- Configuration ---
const PORT = parseInt(process.env.PORT || '3000', 10);
const EMPIRE_TOKEN_PATH = process.env.EMPIRE_TOKEN_PATH || '';
if (!EMPIRE_TOKEN_PATH) {
    console.error("CRITICAL: EMPIRE_TOKEN_PATH environment variable not set.");
    process.exit(1);
}
const EMPIRE_TOKEN = fs.readFileSync(EMPIRE_TOKEN_PATH, 'utf-8').trim();

const BACKENDS = {
    image: process.env.BACKENDS_IMAGE,
    music: process.env.BACKENDS_MUSIC,
    video: process.env.BACKENDS_VIDEO,
    llm: process.env.BACKENDS_LLM,
    rag: process.env.BACKENDS_RAG,
};

const fastify = Fastify({
    logger: {
        transport: {
            target: 'pino-pretty',
        },
    },
});

fastify.register(cors, {
    origin: '*', // Restrict this in production
});

// --- Middleware: Authentication ---
fastify.addHook('onRequest', async (request, reply) => {
    if (request.url === '/api/health') return;

    const authHeader = request.headers.authorization;
    if (!authHeader || authHeader.split(' ')[1] !== EMPIRE_TOKEN) {
        reply.code(401).send({ code: 'UNAUTHORIZED', message: 'Invalid or missing empire.token' });
    }
});

// In-memory job store for demo purposes. Replace with Redis or a DB.
const jobStore = new Map();

// --- Routes ---
fastify.get('/api/health', async (request, reply) => {
    const services = {};
    for (const [name, url] of Object.entries(BACKENDS)) {
        try {
            if (!url) throw new Error('URL not configured');
            const res = await fetch(`${url}/health`);
            services[name] = res.ok ? 'online' : 'offline';
        } catch (error) {
            services[name] = `offline: ${error.message}`;
        }
    }
    return { status: 'online', services };
});

const createJobHandler = (serviceName) => async (request, reply) => {
    const backendUrl = BACKENDS[serviceName];
    if (!backendUrl) {
        return reply.code(503).send({ code: 'SERVICE_UNAVAILABLE', message: `Service '${serviceName}' is not configured.` });
    }

    const jobId = uuidv4();
    const job = {
        id: jobId,
        state: 'queued',
        startedAt: new Date().toISOString(),
        service: serviceName,
        artifacts: [],
        logsUrl: `/api/jobs/${jobId}/logs`
    };
    jobStore.set(jobId, job);

    // Asynchronously forward the request
    (async () => {
        try {
            job.state = 'running';
            const response = await fetch(`${backendUrl}/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(request.body),
            });

            if (!response.ok) {
                throw new Error(`Backend service failed with status ${response.status}`);
            }

            const result = await response.json();
            job.state = 'done';
            job.finishedAt = new Date().toISOString();
            job.artifacts = result.artifacts || [];
        } catch (error) {
            job.state = 'error';
            job.finishedAt = new Date().toISOString();
            job.error = error.message;
            fastify.log.error(`Job ${jobId} failed: ${error.message}`);
        }
    })();
    
    reply.code(202).send(job);
};

fastify.post('/api/image/generate', createJobHandler('image'));
fastify.post('/api/music/generate', createJobHandler('music'));
fastify.post('/api/video/generate', createJobHandler('video'));
fastify.post('/api/llm/generate', createJobHandler('llm'));
fastify.post('/api/rag/query', createJobHandler('rag')); // Using job handler for consistency

fastify.get('/api/jobs/:id', async (request, reply) => {
    const { id } = request.params;
    const job = jobStore.get(id);
    if (!job) {
        return reply.code(404).send({ code: 'NOT_FOUND', message: `Job with id ${id} not found.` });
    }
    return job;
});


// --- Server Ignition ---
const start = async () => {
    try {
        await fastify.listen({ port: PORT, host: '0.0.0.0' });
        fastify.log.info(`🔥 API Orchestrator burning bright on port ${PORT}`);
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
