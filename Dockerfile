FROM node:18-alpine
WORKDIR /app
# Copy package files
COPY package*.json ./
# Install deps
RUN npm ci --only=production
# Copy app
COPY index.js .
# Non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001
USER nodejs
EXPOSE 3000
CMD ["node", "index.js"]
