# Docker file

FROM nginx:latest
COPY ./dist/spa/. /usr/share/nginx/html

# Deploy steps:

# Build the project:

quasar build

# Create the dmage:

docker build -f ./deploy/docker-files/Dockerfile -t six-sample/iot-sample-webapp .

docker build -f ./deploy/docker-files/Dockerfile -t swr.cn-east-3.myhuaweicloud.com/six-sample/iot-sample-webapp:1.0.22 .

# Run the Image

docker run -it --rm -d -p 8080:80 --name six-iot-sample six-sample/iot-sample-webapp
