# CHANGE IMAGE HEREAFTER:
FROM 333230080375.dkr.ecr.eu-west-1.amazonaws.com/image_factory/nodejs:nodejs-18-alpine-arm64
# Deprecated
MAINTAINER cma
# create app directory
RUN mkdir -p /app/web
# move to app directory
WORKDIR /app/web
# copy /dist content
COPY ./dist .
# http port
EXPOSE 80
# run
CMD yarn next start --port 80