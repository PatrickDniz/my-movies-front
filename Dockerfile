FROM node:22.15-alpine AS base


FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json ./
RUN yarn install --frozen-lockfile && yarn cache clean


FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN yarn build


FROM base AS runner
WORKDIR /app

RUN mkdir .next
RUN  chown node:node .next

COPY --from=builder  --chown=node:node /app/.next/standalone/ ./
COPY --from=builder  --chown=node:node /app/.next/static ./.next/static
COPY --from=builder  --chown=node:node /app/public ./public

USER node
EXPOSE 3000
CMD [ "node", "server.js" ]
