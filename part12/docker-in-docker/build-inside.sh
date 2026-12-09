#!/bin/sh
# 3.4: build an image from inside a container (Docker socket mounted).
# Run: docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v /workspaces/full-stack-open:/workspaces/full-stack-open docker-builder
set -e
docker build -t curler /workspaces/full-stack-open/part12/curler
docker images curler --format "{{.Repository}}:{{.Tag}} {{.Size}}"
