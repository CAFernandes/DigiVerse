# Dockerfile for Digimon Backend API

FROM node:18-alpine

# Install pnpm and dumb-init
RUN npm install -g pnpm@10 && apk add --no-cache dumb-init

WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Copy package files
COPY --chown=nodejs:nodejs package.json ./

# Install dependencies
RUN pnpm install --no-frozen-lockfile

# Copy source code and configuration
COPY --chown=nodejs:nodejs tsconfig.json ./
COPY --chown=nodejs:nodejs prisma ./prisma
COPY --chown=nodejs:nodejs src ./src

# Generate Prisma Client
RUN pnpm prisma:generate

# Build TypeScript explicitly
RUN npx tsc -p tsconfig.json

# Create images directory
RUN mkdir -p /app/images && chown nodejs:nodejs /app/images

# Switch to non-root user
USER nodejs

# Expose application port
EXPOSE 3333

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3333/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start application with dumb-init
CMD ["dumb-init", "node", "dist/src/server.js"]
