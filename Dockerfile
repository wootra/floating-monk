FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM node:22-alpine

RUN npm install -g serve
COPY --from=build /app/dist /dist
CMD ["sh", "-c", "serve -s /dist -l ${PORT:-3000}"]
