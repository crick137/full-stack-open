#!/bin/sh
# Usage: ./curler.sh [url] (default https://helsinki.fi)
curl "${1:-https://helsinki.fi}"
