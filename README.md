# 🚀 Secure App

<p align="center">
  <b>A containerized Node.js application deployed on Kubernetes using Docker and Minikube.</b>
  <br><br>
  Built to demonstrate modern DevOps practices including containerization, Kubernetes deployment, and CI/CD readiness.
</p>

---

## 📖 Overview

**Secure App** is a lightweight Node.js application built with **Express.js** and deployed on a **Kubernetes cluster** using **Minikube**.

This project demonstrates how to:

- Build a Node.js application
- Containerize it with Docker
- Deploy it on Kubernetes
- Expose it using a Kubernetes Service
- Prepare the application for CI/CD pipelines

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Backend Runtime |
| Express.js | Web Framework |
| Docker | Containerization |
| Kubernetes | Container Orchestration |
| Minikube | Local Kubernetes Cluster |
| kubectl | Kubernetes CLI |
| Git & GitHub | Version Control |
| GitHub Actions | CI/CD (Ready) |

---

## 📁 Project Structure

```text
secure-app/
├── Dockerfile
├── README.md
├── index.js
├── package.json
├── package-lock.json
├── k8s/
│   ├── deployment.yaml
│   └── service.yaml
├── .gitignore
└── .dockerignore
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/secure-app.git

cd secure-app
```

Install dependencies

```bash
npm install
```

Run the application

```bash
node index.js
```

Application URL

```
http://localhost:3000
```

---

## 🐳 Docker

Build the Docker image

```bash
docker build -t secure-app:v1 .
```

Run the container

```bash
docker run -d -p 3000:3000 secure-app:v1
```

Verify

```bash
docker ps
```

---

## ☸️ Kubernetes Deployment

Start Minikube

```bash
minikube start
```

Load the Docker image

```bash
minikube image load secure-app:v1
```

Deploy the application

```bash
kubectl apply -f k8s/
```

Verify

```bash
kubectl get deployments
kubectl get pods
kubectl get svc
```

Access the application

```bash
minikube service secure-app-service
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Home Page |
| GET | `/health` | Health Check |
| GET | `/version` | Application Version |

---

## 📊 Sample Response

### Health Endpoint

```json
{
  "status": "ok",
  "timestamp": "2026-08-02T10:30:00.000Z"
}
```

### Version Endpoint

```json
{
  "version": "1.0.0",
  "commit": "unknown"
}
```

---

## 🚀 Features

- Dockerized Node.js Application
- Kubernetes Deployment
- NodePort Service
- Health Check Endpoint
- Version Endpoint
- Easy Local Development
- CI/CD Ready
- Lightweight and Scalable

---

## 🔮 Future Improvements

- GitHub Actions CI/CD Pipeline
- Argo CD GitOps Deployment
- Ingress Controller
- Liveness & Readiness Probes
- Prometheus & Grafana Monitoring
- Container Security Scanning
- Helm Charts
- Horizontal Pod Autoscaler

---

## 📷 Architecture

```
           Developer
                │
                ▼
         GitHub Repository
                │
                ▼
        GitHub Actions (CI)
                │
                ▼
         Docker Image Build
                │
                ▼
        Kubernetes Deployment
                │
                ▼
          Secure App Pod
                │
                ▼
        Kubernetes Service
                │
                ▼
             Web Browser
```

---

## 👨‍💻 Author

**Yogesh Nimje**

DevOps Engineer | AWS | Docker | Kubernetes | CI/CD

---

⭐ If you found this project useful, consider giving it a star!