# 1️⃣ Base image
FROM node:18-alpine AS builder

# 2️⃣ Set working directory
WORKDIR /app

# 3️⃣ Copy package files
COPY package.json package-lock.json ./

# 4️⃣ Install dependencies
RUN npm ci

# 5️⃣ Copy source code
COPY . .

# 6️⃣ Build Next.js
RUN npm run build


# =============================
# PRODUCTION IMAGE
# =============================

FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy cần thiết từ builder
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["npm", "run", "start"]
