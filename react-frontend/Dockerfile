FROM node:20 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .

RUN npx jest --showConfig=react-frontend/src/tests/jest.config.ts --config=react-frontend/babel.config.js

CMD ["npm", "start"]