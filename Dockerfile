FROM node:22-slim AS build

WORKDIR /app

ARG NPM_TOKEN
ARG AGENT_SDK_PROJECT_ID

COPY package*.json ./

RUN echo "@agents-ai:registry=https://gitlab.com/api/v4/projects/${AGENT_SDK_PROJECT_ID}/packages/npm/" > .npmrc \
    && echo "//gitlab.com/api/v4/projects/${AGENT_SDK_PROJECT_ID}/packages/npm/:_authToken=${NPM_TOKEN}" >> .npmrc \
    && npm ci \
    && rm .npmrc

COPY . .

RUN npm run build

FROM node:22-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production

COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package*.json ./

EXPOSE 3000

CMD ["node", "dist/agent.js"]
