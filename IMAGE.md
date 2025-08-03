## OLD

docker-compose build

## NEW

docker buildx build --platform=linux/amd64 --tag=docker-cronjobs:latest --load .

docker tag docker-cronjobs:latest pjabadesco/docker-cronjobs:0.0.1
docker push pjabadesco/docker-cronjobs:0.0.1

docker tag pjabadesco/docker-cronjobs:0.0.1 pjabadesco/docker-cronjobs:latest
docker push pjabadesco/docker-cronjobs:latest

docker tag pjabadesco/docker-cronjobs:latest ghcr.io/pjabadesco/docker-cronjobs:latest
docker push ghcr.io/pjabadesco/docker-cronjobs:latest
