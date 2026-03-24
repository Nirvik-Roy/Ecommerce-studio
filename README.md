# Ecommerce Studio

A monorepo containing both frontend and backend for the Ecommerce Studio application.

## Project Structure

```
ecommerce-studio/
├── frontend/          # Next.js frontend application
│   ├── app/          # Next.js app router pages
│   ├── components/   # React components
│   ├── public/      # Static assets
│   └── package.json # Frontend dependencies
│
├── backend/          # Django REST API backend
│   ├── apps/        # Django apps (users, products, orders, cart, wishlist)
│   ├── config/      # Django project settings
│   ├── media/       # User-uploaded media files
│   ├── static/      # Static files
│   ├── requirements/# Python dependencies
│   └── manage.py    # Django management script
│
└── README.md        # This file
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:3000`

### Backend

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements/

# Run migrations
python manage.py migrate

# Start development server
python manage.py runserver
```

The backend API will be available at `http://localhost:8000`

### Using Docker

```bash
cd backend
docker-compose up --build
```

## Tech Stack

- **Frontend:** Next.js 16, React 19
- **Backend:** Django 5, Django REST Framework
- **Database:** SQLite (development) / PostgreSQL (production)
