# Deploy steps:

# Build the project:

yarn quasar build

# Create the dmage:

docker build -f ./deploy/docker-files/Dockerfile -t six-sample/iot-sample-webapp .

docker build -f ./deploy/docker-files/Dockerfile -t swr.cn-east-3.myhuaweicloud.com/six-sample/iot-sample-webapp:1.1.1 .

DOCKER_BUILDKIT=0 docker buildx build --platform linux/amd64 -f ./deploy/docker-files/Dockerfile -t swr.cn-east-3.myhuaweicloud.com/six-sample/iot-sample-webapp:1.1.2 --provenance=false --sbom=false --output type=docker --load .

> [!NOTE]
> change to your own container registry tag.


# Run the Image

docker run -it --rm -d -p 8089:80 --name six-iot-sample six-sample/iot-sample-webapp
