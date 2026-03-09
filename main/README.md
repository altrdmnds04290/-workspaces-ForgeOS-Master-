# 🔥 Phoenix-Forge Cloud OS

Welcome, creator. You've accessed the blueprint for **Phoenix-Forge**, a self-contained, self-upgrading creative operating system. This is more than a tool; it's an extension of your will, designed to orchestrate a symphony of generative AI.

This monorepo contains the entire architecture: a resilient PWA frontend, a powerful orchestrator API, and a legion of containerized AI services for generating images, music, video, and text. It's built on a foundation of open-source models, designed for modularity, and deployed with the velocity of Fly.io.

> We don't just build apps. We forge worlds.

## 🚀 Core Philosophy

* **Sovereignty**: Your keys, your models, your creations. The system runs on your infrastructure.
* **Modularity**: Each component is a self-contained microservice, easily upgraded or replaced.
* **Automation**: From CI/CD to self-patching, the OS aims to manage itself.
* **Brand-Grounded**: All creations are guided by your unique lore, aesthetic, and voice, ingested via the RAG.

## ✨ Getting Started

1.  **Initialize the Environment**: Run the bootstrap script. It has already completed if you are reading this.
2.  **Set Your Secrets**: The `empire.token` is your master key. Guard it.
    ```bash
    # Generate a secure token
    echo "your-secret-token-here" > ~/workspaces/pwa-soulmirror/secrets/empire.token
    chmod 700 ~/workspaces/pwa-soulmirror/secrets
    chmod 600 ~/workspaces/pwa-soulmirror/secrets/empire.token
    ```
3.  **Ignite the Local Stack**: Bring all services online.
    ```bash
    docker compose up --build
    ```
4.  **Access the Forge**:
    * **PWA**: [http://localhost:5173](http://localhost:5173)
    * **API**: [http://localhost:3000](http://localhost:3000)

## 🦅 System Architecture

* **/frontend**: The React/Vite PWA, your window into the system.
* **/api**: The Node.js/Fastify orchestrator, the central nervous system.
* **/image, /music, /video**: Generator microservices (ComfyUI, MusicGen).
* **/llm**: The language core, bridging local Ollama and cloud Gemini.
* **/rag**: The memory core, powered by Qdrant for Retrieval-Augmented Generation.
* **/infra**: The Docker Compose and Fly.io deployment blueprints.
* **/.github**: The CI/CD pipelines that grant the system its self-deploying capabilities.

Let the forge burn bright.
