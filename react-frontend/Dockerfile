FROM node:20 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .

ARG MY_VAR=default
ENV MY_VAR=$MY_VAR

RUN echo "MY_VAR is set to: $MY_VAR"
RUN printenv

CMD ["npm", "start"]