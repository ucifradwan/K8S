
FROM nginx:alpine

COPY app/nginx.conf /etc/nginx/conf.d/default.conf

COPY app/index.html /usr/share/nginx/html/index.html
COPY app/styles.css  /usr/share/nginx/html/styles.css
COPY app/app.js      /usr/share/nginx/html/app.js

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
