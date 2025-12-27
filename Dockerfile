# ---------- Stage 1: Build the React app ----------
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# Build-time variable from pipeline

RUN npx vite build

# ---------- Stage 2: Serve using Nginx ----------
FROM nginx:1.27-alpine

# Copy build files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]