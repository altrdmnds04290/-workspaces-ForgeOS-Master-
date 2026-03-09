#!/usr/bin/env python3
import time

print("📝 AutoCommit Daemon active. Listening for changes...")

try:
    while True:
        # Placeholder loop — extend later with real git commits
        time.sleep(30)
except KeyboardInterrupt:
    print("🛑 AutoCommit Daemon stopped.")
