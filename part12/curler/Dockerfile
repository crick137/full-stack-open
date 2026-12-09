FROM ubuntu:24.04
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
WORKDIR /usr/app
ADD curler.sh .
RUN chmod +x curler.sh
CMD ["./curler.sh", "https://helsinki.fi"]
