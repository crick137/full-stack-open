FROM golang:1.23-alpine AS build
WORKDIR /usr/src/app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /server .
FROM scratch
COPY --from=build /server /server
USER 10001
EXPOSE 8080
CMD ["/server"]
