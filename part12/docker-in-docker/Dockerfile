FROM docker:24-cli
WORKDIR /usr/src/app
COPY build-inside.sh .
RUN chmod +x build-inside.sh
CMD ["./build-inside.sh"]
