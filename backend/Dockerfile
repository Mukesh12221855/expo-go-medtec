# Backend Dockerfile
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of backend code
COPY . .

# Expose port (assuming backend runs on 5000)
EXPOSE 5000

# Start server
CMD ["npm", "start"]
