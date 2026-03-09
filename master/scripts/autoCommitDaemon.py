#!/usr/bin/env python3
import time, os

LOG_DIR = os.path.join(os.getenv("HOME"), "ForgeOS", "logs")
os.makedirs(LOG_DIR, exist_ok=True)
logfile = os.path.join(LOG_DIR, "autocommit.log")

while True:
    with open(logfile, "a") as f:
        f.write(f"{time.ctime()} AutoCommit Daemon heartbeat\n")
    time.sleep(60)
