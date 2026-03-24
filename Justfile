# Default recipe
default:
  @just --list

# Run both frontend and backend development servers
dev:
  #!/bin/bash
  set -e
  
  # Kill any existing processes on ports 3000 and 8000
  echo "Checking for existing processes..."
  lsof -ti:3000 | xargs kill -9 2>/dev/null || true
  lsof -ti:8000 | xargs kill -9 2>/dev/null || true
  
  # Start backend in background
  echo "Starting Django backend..."
  cd backend && source venv/bin/activate && python manage.py runserver &
  BACKEND_PID=$!
  
  # Start frontend in background
  echo "Starting Next.js frontend..."
  cd frontend && npm run dev &
  FRONTEND_PID=$!
  
  # Trap SIGINT to kill both processes
  trap 'kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit' SIGINT SIGTERM
  
  # Wait for both processes
  wait $BACKEND_PID $FRONTEND_PID

# Install dependencies for both frontend and backend
install:
  #!/bin/bash
  set -e
  echo "Installing frontend dependencies..."
  cd frontend && npm install
  echo "Installing backend dependencies..."
  cd backend && source venv/bin/activate && pip install -r requirements/base.txt -r requirements/development.txt

# Build frontend for production
build:
  #!/bin/bash
  set -e
  echo "Building frontend..."
  cd frontend && npm run build

# Run Django migrations
migrate:
  #!/bin/bash
  set -e
  echo "Running migrations..."
  cd backend && source venv/bin/activate && python manage.py migrate

# Run backend with Docker Compose
docker:
  #!/bin/bash
  set -e
  echo "Starting with Docker Compose..."
  cd backend && docker-compose up --build

# Lint both frontend and backend
lint:
  #!/bin/bash
  set -e
  echo "Linting frontend..."
  cd frontend && npm run lint
  echo "Linting backend..."
  cd backend && source venv/bin/activate && ruff check .

# Run frontend only
dev-frontend:
  #!/bin/bash
  set -e
  echo "Starting Next.js frontend..."
  cd frontend && npm run dev

# Run backend only
dev-backend:
  #!/bin/bash
  set -e
  echo "Starting Django backend..."
  cd backend && source venv/bin/activate && python manage.py runserver
