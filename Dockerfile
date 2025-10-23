# Etapa 1: Build do frontend
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Etapa 2: PHP + Nginx
FROM php:8.3-fpm-alpine

# Instala dependências e extensões do PHP
RUN apk add --no-cache nginx supervisor bash git curl libpng-dev libjpeg-turbo-dev libzip-dev zip unzip \
    && docker-php-ext-install pdo pdo_mysql gd zip

# Copia os arquivos do Laravel
WORKDIR /var/www/html
COPY . .

# Copia build do frontend
COPY --from=build /app/public /var/www/html/public

# Configurações do Nginx e Supervisor
COPY ./docker/nginx/default.conf /etc/nginx/http.d/default.conf
COPY ./docker/supervisord.conf /etc/supervisord.conf

RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

EXPOSE 8080

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
