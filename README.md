# TaskFlow – Full Stack Task Management Application

A modern, responsive task management application built with React, Node.js, Express and MongoDB, deployed on AWS EC2 using Docker and an automated GitHub Actions CI/CD pipeline.

## 🚀 Live Application

**Live URL:** http://3.107.23.172:3000

## 📌 Project Overview

TaskFlow is a full-stack task management application that helps users organize and manage their daily tasks.

Users can:
- Create new tasks.
- View all tasks.
- Mark tasks as completed.
- Delete tasks.
- Store tasks persistently using MongoDB.

The project demonstrates containerization, cloud deployment, and automated CI/CD practices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database integration |
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Docker Hub | Container image registry |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD automation |
| AWS EC2 | Cloud hosting |
| Nginx | Frontend web server and API reverse proxy |

## 🏗️ Project Architecture

```text
                  Developer
                      |
                      v
                 GitHub Repo
                      |
                      v
              GitHub Actions
                      |
              +-------+-------+
              |               |
              v               v
         Build Frontend   Build Backend
              |               |
              +-------+-------+
                      |
                      v
                  Docker Hub
                      |
                      v
                   AWS EC2
                      |
                Docker Compose
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Frontend    Backend     MongoDB
       (Nginx)    (Express)   (Database)
          |
          v
       Browser
```

## 📂 Project Structure

```text
Taskflow/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## 🐳 Docker Hub Images

The application uses the following Docker images:

- Frontend: `athira2raj/taskflow-frontend:v1`
- Backend: `athira2raj/taskflow-backend:v1`
- Database: `mongo:8`

## ⚙️ Run Locally Using Docker Compose

### Prerequisites

- Git
- Docker Desktop
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/Athira0302/Taskflow-devops-project.git
cd Taskflow-devops-project
```

### 2. Create the persistent database volume

```bash
docker volume create taskflow-mongo-data
```

### 3. Start the application

```bash
docker compose up -d
```

### 4. Verify containers

```bash
docker compose ps
```

### 5. Access the application

Open:

http://localhost:3000

## ☁️ AWS Deployment

TaskFlow is deployed on an AWS EC2 Ubuntu instance.

Deployment configuration:

- Cloud provider: AWS
- Compute service: EC2
- Container runtime: Docker
- Orchestration: Docker Compose
- Frontend port: 3000
- Backend port: 5000 (internal)
- MongoDB port: 27017 (internal)

MongoDB data is persisted using a Docker named volume.

## 🔄 CI/CD Pipeline

GitHub Actions automates the application deployment whenever code is pushed to the `main` branch.

### Pipeline workflow

1. Developer pushes code to GitHub.
2. GitHub Actions triggers automatically.
3. Source code is checked out.
4. Docker Buildx is configured.
5. GitHub Actions authenticates with Docker Hub using GitHub Secrets.
6. Frontend and backend Docker images are built.
7. Updated images are pushed to Docker Hub.
8. GitHub Actions connects to AWS EC2 through SSH.
9. Docker Compose pulls the updated images.
10. The application is redeployed automatically.

### GitHub Secrets

The pipeline uses securely configured repository secrets:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `EC2_HOST`
- `EC2_USERNAME`
- `EC2_SSH_KEY`

Sensitive credentials are not stored in the source code.

## 🧪 Testing and Verification

The following checks were performed:

- Verified frontend availability.
- Tested backend API through the Nginx reverse proxy.
- Verified MongoDB connectivity.
- Tested task creation and persistence.
- Verified Docker containers using `docker compose ps`.
- Verified successful GitHub Actions workflow execution.
- Tested automatic deployment after pushing a frontend code change.

## 🎯 Project Objectives

- Understand full-stack application deployment.
- Learn Docker containerization.
- Manage multiple services using Docker Compose.
- Implement GitHub Actions CI/CD.
- Deploy applications on AWS EC2.
- Automate Docker image building and deployment.
- Understand cloud infrastructure and container networking.

## 👩‍💻 Author

**Athira Raj**

GitHub: [Athira0302](https://github.com/Athira0302)

---

*TaskFlow – A calmer way to get things done.*