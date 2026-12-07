FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .

# Railway service variables are available to Docker builds only when declared.
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
RUN test -n "$VITE_SUPABASE_URL" -a -n "$VITE_SUPABASE_ANON_KEY" && npm run build

FROM node:22-alpine

RUN npm install -g serve
COPY --from=build /app/dist /dist
CMD ["sh", "-c", "serve -s /dist -l ${PORT:-3000}"]
