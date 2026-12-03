
# Use Node.js 22 as the base image
FROM node:22

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Application port
EXPOSE 5000

# Start backend
CMD ["node", "server.js"]

