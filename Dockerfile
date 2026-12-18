# This is closest to what happens in github workflow. So useful for local checks
# Check LocalDockerTest.ps1 to run and verify

FROM node:24-bullseye AS builder
WORKDIR /dpblog
COPY package*.json ./
COPY yarn.lock ./
COPY patches ./patches
RUN yarn install --frozen-lockfile --non-interactive
COPY . .
RUN yarn build

FROM gatsbyjs/gatsby:latest
COPY --from=builder /dpblog/public/ /pub