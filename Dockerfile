FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . . 

RUN npm run build

# Server: using Nginx

FROM nginx:alpine

#Copy Build to nginx

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

#Starting Nginx

CMD ["nginx","-g","daemon off;"]
