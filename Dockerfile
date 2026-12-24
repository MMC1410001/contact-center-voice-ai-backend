# Use official Node.js LTS version as base image
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Copy only package files to install dependencies first (layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install
# Copy the rest of the app code
COPY . .

# Expose the port the app runs on (change if your app uses a different port)
EXPOSE 8080

# Command to run the app
CMD ["node", "index.js"]
