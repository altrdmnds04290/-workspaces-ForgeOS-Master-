#!/usr/bin/env python3
import os, time, subprocess, json

# Path to your ForgeOS repo
REPO_PATH = os.path.expanduser("~/workspaces-ForgeOS-Master")
# Inbox file where new instructions will drop
INBOX_FILE = os.path.join(REPO_PATH, "forgeInbox.json")

def git_push(commit_message):
    try:
        subprocess.run(["git", "add", "."], cwd=REPO_PATH, check=True)
        subprocess.run(["git", "commit", "-m", commit_message], cwd=REPO_PATH, check=True)
        subprocess.run(["git", "pull", "--rebase"], cwd=REPO_PATH, check=True)
        subprocess.run(["git", "push", "origin", "main"], cwd=REPO_PATH, check=True)
        print("✅ Git push complete")
    except subprocess.CalledProcessError as e:
        print(f"⚠️ Git error: {e}")

def main():
    print("📡 Writer Daemon listening…")
    while True:
        if os.path.exists(INBOX_FILE):
            with open(INBOX_FILE, "r") as f:
                data = json.load(f)
            commit_message = data.get("message", "ForgeOS auto-update")
            print(f"➡️ Found payload: {commit_message}")
            git_push(commit_message)
            os.remove(INBOX_FILE)
            print("📭 Inbox cleared")
        time.sleep(5)  # check every 5s

if __name__ == "__main__":
    main()
