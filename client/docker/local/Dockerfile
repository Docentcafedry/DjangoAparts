FROM node:22-alpine as base

FROM base as node-build-stage

COPY package.json .

RUN npm install



FROM base as node-run-stage

ARG APP_HOME=/app

WORKDIR ${APP_HOME}

COPY --from=node-build-stage ./node_modules ./node_modules

COPY . ${APP_HOME}

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001 -G nodejs

RUN chown -R nextjs:nodejs ${APP_HOME}

USER nextjs

CMD ["npm", "run", "dev"]