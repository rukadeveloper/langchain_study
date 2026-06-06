#!/bin/bash
# Script to run FastAPI server using the local virtual environment
echo "Starting FastAPI server on http://localhost:8000..."
./.venv/bin/uvicorn main:app --reload --port 8000
