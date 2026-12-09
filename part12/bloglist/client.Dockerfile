FROM node:20-alpine AS build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=build /usr/src/app/dist /usr/share/nginx/html
RUN echo 'server {' > /etc/nginx/conf.d/default.conf; echo '  listen 5173;' >> /etc/nginx/conf.d/default.conf; echo '  root /usr/share/nginx/html;' >> /etc/nginx/conf.d/default.conf; echo '  location / {' >> /etc/nginx/conf.d/default.conf; echo '    try_files $uri /index.html;' >> /etc/nginx/conf.d/default.conf; echo '  }' >> /etc/nginx/conf.d/default.conf; echo '  location /api/ {' >> /etc/nginx/conf.d/default.conf; echo '    proxy_pass http://server:3001/;' >> /etc/nginx/conf.d/default.conf; echo '    proxy_set_header Host $host;' >> /etc/nginx/conf.d/default.conf; echo '  }' >> /etc/nginx/conf.d/default.conf; echo '}' >> /etc/nginx/conf.d/default.conf
RUN mkdir -p /var/cache/nginx /var/log/nginx
RUN chown -R nginx:nginx /run /var/log/nginx /var/cache/nginx /usr/share/nginx/html /etc/nginx/conf.d
USER nginx
EXPOSE 5173
CMD ["nginx", "-g", "daemon off;"]
