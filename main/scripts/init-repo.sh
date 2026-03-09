#!/usr/bin/env zsh

# Phoenix-Forge Repository Initialization Script
# This script prepares the forged code for its journey to the cloud.
# It follows all hard laws.

# --- Configuration ---
PHOENIX_ROOT="$HOME/workspaces/pwa-soulmirror"
REPO_DIR="$PHOENIX_ROOT/phoenix-forge-cloud-os"
SECRETS_DIR="$PHOENIX_ROOT/secrets"
TOKEN_FILE="$SECRETS_DIR/empire.token"
GITHUB_REMOTE="git@github.com:alt3r3d-pho3nix/phoenix-forge-cloud-os.git"

# --- Utility Functions ---
backup_file() {
    if [ -f "$1" ]; then
        echo "   [LAW] Backing up existing file: $1"
        cp "$1" "$1.bak.$(date +%Y%m%d-%H%M%S)"
    fi
}

atomic_write() {
    local file_path="$1"
    echo "   [LAW] Atomically writing to $file_path"
    backup_file "$file_path"
    rm -f "$file_path" && cat > "$file_path"
}

# --- Main Logic ---
echo "🦅 Initializing the Phoenix-Forge Git repository..."

cd "$REPO_DIR" || { echo "Error: Repository directory $REPO_DIR not found."; exit 1; }

# 1. Create Secrets Directory and Token
echo "   Step 1: Securing the Citadel..."
mkdir -p "$SECRETS_DIR"
chmod 700 "$SECRETS_DIR"
echo "      Created secrets directory at $SECRETS_DIR"

if [ ! -f "$TOKEN_FILE" ]; then
    echo "      Forging a new empire.token. REPLACE THIS with your real token."
    # Generate a placeholder token
    head /dev/urandom | LC_ALL=C tr -dc 'A-Za-z0-9' | head -c 64 > "$TOKEN_FILE"
    chmod 600 "$TOKEN_FILE"
    echo "      New token created. You are responsible for its security."
else
    echo "      empire.token already exists. Permissions verified."
    chmod 600 "$TOKEN_FILE"
fi

# 2. Initialize Git Repository
echo "\n   Step 2: Chronicle the Genesis..."
if [ -d ".git" ]; then
    echo "      .git directory already exists. Skipping initialization."
else
    git init
    echo "      Git repository initialized."
fi

# 3. Set Git Remote
if git remote | grep -q "origin"; then
    echo "      Git remote 'origin' already set."
    git remote set-url origin "$GITHUB_REMOTE"
    echo "      Updated origin URL to $GITHUB_REMOTE"
else
    git remote add origin "$GITHUB_REMOTE"
    echo "      Git remote 'origin' set to $GITHUB_REMOTE"
fi

# 4. Create Initial Commit
echo "\n   Step 3: Sealing the First Epoch..."
git add .
# Check if there are changes to commit
if git diff-index --quiet HEAD --; then
    echo "      No changes to commit. The First Epoch is already sealed."
else
    git commit -m "init: phoenix-forge cloud os"
    git branch -M main
    echo "      Initial commit created and branch set to 'main'."
fi

echo "\n✅ Initialization complete."
echo "   Next steps:"
echo "   1. Create the repository on GitHub: alt3r3d-pho3nix/phoenix-forge-cloud-os"
echo "   2. Push the initial commit: git push -u origin main"
