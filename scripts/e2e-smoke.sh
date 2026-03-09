#!/usr/bin/env zsh

# Phoenix-Forge End-to-End Smoke Test
# Verifies that all core services are operational and can generate artifacts.

# --- Configuration ---
API_URL="http://127.0.0.1:3000"
PHOENIX_ROOT="$HOME/workspaces/pwa-soulmirror"
TOKEN=$(cat "$PHOENIX_ROOT/secrets/empire.token")
HEADERS=(-H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json")

# --- Helper Functions ---
log_header() {
    echo "\n"
    echo "================================================="
    echo "🔥 $1"
    echo "================================================="
}

check_health() {
    log_header "HEALTH CHECK"
    echo "Pinging orchestrator at $API_URL/api/health..."
    if curl -sfS --connect-timeout 5 "$API_URL/api/health"; then
        echo "\n✅ Orchestrator is healthy."
    else
        echo "\n❌ CRITICAL: Orchestrator health check failed. Is the stack running?"
        exit 1
    fi
}

run_job() {
    local service="$1"
    local payload="$2"
    log_header "TESTING: $service"
    echo "   Sending job request..."
    echo "   Payload: $payload"
    
    local job_response
    job_response=$(curl -sfS -X POST "${HEADERS[@]}" -d "$payload" "$API_URL/api/$service/generate")
    
    if [ -z "$job_response" ]; then
        echo "   ❌ FAILED to submit job for $service."
        return 1
    fi
    
    local job_id
    job_id=$(echo "$job_response" | grep -o '"id":"[^"]*' | cut -d'"' -f4)
    
    if [ -z "$job_id" ]; then
        echo "   ❌ FAILED to get job ID from response: $job_response"
        return 1
    fi
    
    echo "   Job submitted successfully. ID: $job_id"
    echo "   Polling for status..."
    
    local status="running"
    local attempts=0
    while [[ "$status" != "done" && "$status" != "error" && "$attempts" -lt 30 ]]; do
        sleep 5
        job_status_response=$(curl -sfS "${HEADERS[@]}" "$API_URL/api/jobs/$job_id")
        status=$(echo "$job_status_response" | grep -o '"state":"[^"]*' | cut -d'"' -f4)
        echo "      ... current state: $status"
        ((attempts++))
    done
    
    echo "   Final Status: $status"
    echo "$job_status_response"
    
    if [[ "$status" == "done" ]]; then
        echo "   ✅ SUCCESS: $service job completed."
    else
        echo "   ❌ FAILED: $service job did not complete successfully."
        exit 1
    fi
}

# --- Main Execution ---
check_health

run_job "image" '{"prompt": "phoenix armor cracks glowing embers, transparent background"}'
run_job "music" '{"prompt": "stoner trap 110 BPM 808 heavy cosmic pads, 10s duration"}'
run_job "video" '{"prompt": "smoke tendrils over ember logo, 3s, 8 fps"}'
run_job "llm" '{"prompt": "Who are you?", "model": "llama3"}'

log_header "SMOKE TEST COMPLETE"
echo "✅ All services responded and completed jobs successfully."
echo "Check the 'data/' directory inside your Docker volumes for artifacts."

