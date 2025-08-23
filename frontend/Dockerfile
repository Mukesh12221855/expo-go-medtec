# Frontend Dockerfile
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of frontend code
COPY . .

# Build React app
RUN npm run build

# Use nginx to serve the build
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html

# Expose port (nginx default is 80)
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
