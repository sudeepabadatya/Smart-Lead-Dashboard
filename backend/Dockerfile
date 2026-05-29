FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

ENV NODE_OPTIONS=--max_old_space_size=512

RUN npm install --legacy-peer-deps

COPY . .

EXPOSE 5000

CMD ["npm", "run", "dev"]