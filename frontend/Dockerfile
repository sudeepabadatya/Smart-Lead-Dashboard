FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

ENV NODE_OPTIONS=--max_old_space_size=512

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

EXPOSE 5173

CMD ["npm", "run", "preview", "--", "--host"]