# Dockerfile for Containerships (NextJS/React)

# base image is node(linux)14+
FROM node:14.15.5

# node version
RUN node -v

# create source directories
RUN mkdir -p /app/web

# environement variables
ENV NODE_ENV=production

# http on port
EXPOSE 80

# move to working directory
WORKDIR /app/web

# copy source files
COPY package.json /app/web
COPY yarn.lock /app/web

# check yarn version
RUN yarn -v

# install dependencies with frozen flag
RUN yarn install --frozen-lockfile

#Copy project content
COPY . .

# browsers list
RUN npx browserslist@latest --update-db

# typescript
RUN yarn add --dev typescript @types/react @types/node

# build app
RUN yarn next build
RUN yarn next telemetry disable

# run
CMD yarn next start --port 80