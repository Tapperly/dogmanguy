#!/bin/bash

# Deploy dogmanguy.com website
# This script uploads the site files to the AWS server

set -e  # Exit on error

# Configuration
PEM_KEY="dogmanguy-awskeypair.pem"
SSH_USER="ubuntu"
SSH_HOST="184.169.133.216"
REMOTE_DIR="/opt/bitnami/apps/wordpress/htdocs"
LOCAL_SITE_DIR="../site"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

echo -e "${GREEN}=== Deploying dogmanguy.com website ===${NC}"
echo ""

# Check if PEM key exists
if [ ! -f "$PEM_KEY" ]; then
    echo -e "${RED}ERROR: PEM key file not found: $PEM_KEY${NC}"
    exit 1
fi

# Check if site directory exists
if [ ! -d "$LOCAL_SITE_DIR" ]; then
    echo -e "${RED}ERROR: Site directory not found: $LOCAL_SITE_DIR${NC}"
    exit 1
fi

echo -e "${YELLOW}Step 1: Uploading HTML files...${NC}"
scp -i "$PEM_KEY" "$LOCAL_SITE_DIR/index.html" "$LOCAL_SITE_DIR/bio.html" "$SSH_USER@$SSH_HOST:/tmp/"

echo -e "${YELLOW}Step 2: Uploading CSS and JavaScript...${NC}"
scp -i "$PEM_KEY" "$LOCAL_SITE_DIR/styles.css" "$LOCAL_SITE_DIR/script.js" "$SSH_USER@$SSH_HOST:/tmp/"

echo -e "${YELLOW}Step 3: Uploading images...${NC}"
scp -i "$PEM_KEY" "$LOCAL_SITE_DIR/images/"*.jpg "$SSH_USER@$SSH_HOST:/tmp/" 2>/dev/null || echo "No images to upload"

echo -e "${YELLOW}Step 4: Moving files to web directory...${NC}"
ssh -i "$PEM_KEY" "$SSH_USER@$SSH_HOST" << 'ENDSSH'
    # Move HTML, CSS, JS files
    sudo mv /tmp/index.html /tmp/bio.html /tmp/styles.css /tmp/script.js /opt/bitnami/apps/wordpress/htdocs/

    # Move images if they exist
    sudo mv /tmp/*.jpg /opt/bitnami/apps/wordpress/htdocs/images/ 2>/dev/null || true

    # Set proper ownership and permissions
    sudo chown -R bitnami:daemon /opt/bitnami/apps/wordpress/htdocs/
    sudo chmod -R 755 /opt/bitnami/apps/wordpress/htdocs/
    sudo chmod 644 /opt/bitnami/apps/wordpress/htdocs/*.html
    sudo chmod 644 /opt/bitnami/apps/wordpress/htdocs/*.css
    sudo chmod 644 /opt/bitnami/apps/wordpress/htdocs/*.js
    sudo chmod 644 /opt/bitnami/apps/wordpress/htdocs/images/*.jpg 2>/dev/null || true
ENDSSH

echo ""
echo -e "${GREEN}✓ Deployment complete!${NC}"
echo -e "${GREEN}✓ Site is live at: https://dogmanguy.com${NC}"
echo ""
