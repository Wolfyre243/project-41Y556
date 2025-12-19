FROM node:20-bullseye AS base
WORKDIR /app

COPY package*.json ./

# --- Builder stage (for TypeScript compilation) ---
FROM base AS builder
RUN npm install
COPY . .
# Compile TypeScript to JavaScript
RUN npm run build

# --- Final stage ---
FROM base AS production

# Copy built artifacts from builder
COPY --from=builder /app/dist ./dist
RUN npm --omit=dev -f install

# Set environment variables
# ENV NODE_ENV=production
ENV OLLAMA_URL=http://ollama:11434

EXPOSE 5175
CMD ["node", "dist/app.js"]