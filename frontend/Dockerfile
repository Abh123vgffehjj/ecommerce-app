# ---- Frontend Dockerfile (multi-stage: build then serve with Nginx) ----

# Stage 1: Build the Vite app
FROM node:18-alpine AS build
WORKDIR /app

# Accept the API base URL at build time (Vite inlines env vars during build)
ARG VITE_API_BASE_URL=http://localhost:5000/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve static files with Nginx
FROM nginx:alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
