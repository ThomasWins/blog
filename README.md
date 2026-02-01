# Personal Blog

A full-stack personal blogging platform built with modern web technologies and containerized deployment infrastructure.

## Tech Stack

### Frontend
- **React** - UI library for building interactive interfaces
- **Vite** - Fast build tool and development server
- **JavaScript** - Core language

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework for API development
- **MongoDB** - NoSQL database for data persistence

### Infrastructure & DevOps
- **Docker** - Containerization of services
- **Docker Compose** - Multi-container orchestration
- **Nginx** - Reverse proxy and web server
- **Cloudflare** - DNS and DDoS protection with domain routing

## Architecture

The application follows a containerized microservices approach:

- **Frontend Service** - React app served via Vite (port 5173)
- **Backend Service** - Express API (port 5000)
- **Database** - MongoDB instance for data storage
- **Nginx** - Reverse proxy handling routing and SSL termination
- **Cloudflare** - Manages DNS and security at the edge

## Project Structure

```
.
├── frontend/          # React application
├── backend/           # Express API server
├── nginx/             # Nginx configuration
├── docker-compose.yml # Service orchestration
└── README.md          # This file
```

## License

Personal project - All rights reserved
