FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# install dependencies
COPY package*.json ./
RUN npm ci --silent

# copy sources and build
COPY tsconfig*.json ./
COPY src ./src
COPY nest-cli.json ./
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /usr/src/app

# copy production files
COPY package*.json ./
RUN npm ci --production --silent
COPY --from=builder /usr/src/app/dist ./dist

ENV NODE_ENV=production
ENV PORT=5001

EXPOSE 5001

CMD ["node", "dist/main"]
