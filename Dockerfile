# Use a Node.js base image
FROM node:18-alpine

# Install Python and build tools
# RUN apk add --no-cache python3 py3-pip make g++ 

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Expose the application port
EXPOSE 5000

# Start the application
CMD ["node", "server.js"]
