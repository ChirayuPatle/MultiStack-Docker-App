FROM node:24-alpine

WORKDIR /server

COPY package*.json .

RUN npm ci

COPY . .

EXPOSE 4000

CMD ["npm", "start"]