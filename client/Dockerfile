# --------------- build stage -----------------
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY . .

RUN npm run build

# EXPOSE 4000

# CMD ["npm", "start"] 

# ----------------- production stage ----------------

FROM node:24-alpine 

WORKDIR /app

# create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# serves static sites 
RUN npm i -g serve 

# environment variables

# copy only required files
COPY --from=build /app/package*.json ./package*.json
COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist" , "-l", "3000"]