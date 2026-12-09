#!/bin/sh
# 3.3: build, push and deploy the example application.
# Usage: FLY_API_TOKEN=... DOCKERHUB_USERNAME=... DOCKERHUB_TOKEN=... bash part12/scripts/deploy.sh
set -e
cd "$(dirname "$0")/../.."
echo "Building images..."
docker build -t example-frontend part12/example-frontend
docker build -t example-backend part12/example-backend
if [ -n "$DOCKERHUB_USERNAME" ] && [ -n "$DOCKERHUB_TOKEN" ]; then
  echo "$DOCKERHUB_TOKEN" | docker login -u "$DOCKERHUB_USERNAME" --password-stdin
  docker tag example-frontend "$DOCKERHUB_USERNAME/example-frontend:latest"
  docker push "$DOCKERHUB_USERNAME/example-frontend:latest"
  docker tag example-backend "$DOCKERHUB_USERNAME/example-backend:latest"
  docker push "$DOCKERHUB_USERNAME/example-backend:latest"
else
  echo "DEPLOY SKIPPED: no Docker Hub credentials in environment; images built locally only."
fi
if [ -n "$FLY_API_TOKEN" ]; then
  echo "Deploying to Fly.io..."
  flyctl deploy --remote-only
else
  echo "DEPLOY SKIPPED: no FLY_API_TOKEN in environment; no cloud deployment performed."
  echo "To deploy: set FLY_API_TOKEN and re-run this script."
fi
