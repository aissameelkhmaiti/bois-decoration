🌳 Décoration Bois Platform

A full-stack web application for showcasing and managing wood decoration projects, built with modern technologies and scalable architecture.

🚀 Tech Stack
🌐 Frontend (Client)

Next.js (TypeScript)

Tailwind CSS

🛠 Backoffice (Admin Dashboard)

React (TypeScript)

Tailwind CSS / UI Libraries

⚙️ Backend

Laravel (PHP)

RESTful API

🔄 Backend Advanced Features

Jobs & Queues

Event & Listeners

Notifications System

🗄 Database

MySQL / PostgreSQL

🧪 API Testing

Postman

🐳 DevOps

Docker & Docker Compose

📌 Features
🌐 Client Website (Next.js)

Display wood decoration projects

Responsive design (mobile & desktop)

SEO optimized with Next.js

Project details pages

🧑‍💼 Backoffice (React)

Admin dashboard

Manage projects (CRUD)

Upload images

Manage content dynamically

⚙️ Backend (Laravel API)

Authentication system (JWT or Sanctum)

REST API for frontend & backoffice

🔄 Asynchronous Processing

Jobs & Queues

Handle heavy tasks (image processing, emails)

Events & Listeners

Trigger actions after specific events (e.g., project creation)

Notifications

Real-time or delayed notifications (database/email)

📁 Project Structure
project-root/
│
├── frontend/        # Next.js (client)
│
├── backoffice/      # React dashboard
│
├── backend/         # Laravel API
│   ├── app/Jobs/
│   ├── app/Events/
│   ├── app/Listeners/
│   ├── app/Notifications/
│   └── ...
│
├── docker/
├── docker-compose.yml
└── README.md
⚙️ Installation
1. Clone the repository
git clone https://github.com/your-username/decoration-bois.git
cd decoration-bois
🐳 Run with Docker (Recommended)
docker-compose up --build
Services:

Frontend (Next.js): http://localhost:3000

Backoffice (React): http://localhost:5173

Backend (Laravel API): http://localhost:8000

🛠 Manual Setup
Backend (Laravel)
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve

Run queue worker:

php artisan queue:work
Frontend (Next.js)
cd frontend
npm install
npm run dev
Backoffice (React)
cd backoffice
npm install
npm run dev
🔑 Environment Variables
Backend (.env)
APP_NAME=DecorationBois
APP_ENV=local
APP_KEY=base64:...
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=decoration_bois
DB_USERNAME=root
DB_PASSWORD=secret

QUEUE_CONNECTION=database
📡 API Endpoints (Examples)
Auth

POST /api/login

POST /api/register

Projects

GET /api/projects

POST /api/projects

PUT /api/projects/{id}

DELETE /api/projects/{id}

🔄 Queue & Events Workflow

User creates a project

Event is triggered (ProjectCreated)

Listener handles:

Sending notification

Dispatching a job

Job processes heavy tasks asynchronously

🧪 Testing (Postman)

Import Postman collection

Test all API endpoints

Validate authentication & CRUD operations

🐳 Docker Setup

Multi-container architecture:

Laravel backend

Next.js frontend

React backoffice

Database

Ensures consistency across environments

📈 Future Improvements

CI/CD pipeline (GitHub Actions)

Role & permission system

Image optimization (Cloudinary / S3)

Real-time notifications (WebSockets / Pusher)

👨‍💻 Author

Aissame Elkhmaiti
Full Stack Developer (Laravel, React, Next.js, Node.js)

⭐ Support

If you like this project, give it a ⭐ on GitHub!
