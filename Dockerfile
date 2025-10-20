## Multi-stage Dockerfile: build the Vite app then serve with nginx
FROM node:18-alpine AS build
WORKDIR /app

# copy package manifests first to leverage docker cache
COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build

FROM nginx:stable-alpine
# Copy built files to nginx html directory
COPY --from=build /app/dist /usr/share/nginx/html
# Replace default nginx config with SPA-friendly config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
