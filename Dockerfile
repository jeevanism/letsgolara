# Stage 1: Build Frontend (React + Vite)
FROM node:22-alpine AS frontend
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Build Go Binary
FROM golang:1.27-alpine AS backend
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
COPY --from=frontend /app/public ./public
RUN go build -o app .

# Stage 3: Final Lightweight Image
FROM alpine:latest
WORKDIR /app
RUN apk add --no-cache ca-certificates
COPY --from=backend /app/app ./app
COPY --from=backend /app/public ./public
RUN mkdir -p storage

EXPOSE 8000
CMD ["sh", "-c", "./app migrate --force && ./app"]
