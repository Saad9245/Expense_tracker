# Stage 1: Build React app
FROM node:18-alpine AS build
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code and build
COPY . .
RUN npm run build

# Stage 2: Serve the built app
FROM node:18-alpine
WORKDIR /app

# Install 'serve' to serve static files
RUN npm install -g serve

# Copy the build output from the previous stage
COPY --from=build /app/build /app/build

EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
