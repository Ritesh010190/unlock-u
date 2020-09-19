# build environment
FROM node:12.2.0-alpine as build

RUN set -x \
    && apk add --no-cache bash git openssh \
    && git --version && bash --version && ssh -V && npm -v && node -v && yarn -v

WORKDIR /app

#ENV PATH /app/node_modules/.bin:$PATH

COPY package.json .
#/app/package.json

RUN npm install

RUN npm run coverage

COPY . /app

RUN npm run build

FROM nginx:1.16.0-alpine

COPY --from=build /app/build /usr/share/nginx/html

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx/nginx.conf /etc/nginx/conf.d

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
