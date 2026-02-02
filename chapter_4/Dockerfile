# Use an official node.js runtime as a parent image 
FROM node:24.13-alpine

# Set the working directory in the container
WORKDIR /app

# Copy the packagge.json and the package-lock.json files ot the container 
# COPY;regex.fileEx;workingDir 
COPY package*.json . 

# Install all dependencies
RUN npm install

# Copy the rest of the application 
# COPY;currentLocalDir;workingDir
COPY . . 

# Expose the port that the app runs on
EXPOSE 5000

# Define the command to run your application 
CMD ["node", "./src/server.js"]