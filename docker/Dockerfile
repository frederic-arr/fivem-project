FROM debian:latest AS downloader

ARG BUILD_VERSION="17000-e0ef7490f76a24505b8bac7065df2b7075e610ba"

WORKDIR /data
RUN apt update -y \
    && apt install -y xz-utils
ADD https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/${BUILD_VERSION}/fx.tar.xz ./fx.tar.xz
RUN tar -xf ./fx.tar.xz

FROM scratch AS base
WORKDIR /opt/cfx-server-data/
COPY --from=downloader /data/alpine/ /
COPY ./docker/entrypoint.sh ./entrypoint.sh
RUN chmod +x entrypoint.sh
ENTRYPOINT ["sh", "./entrypoint.sh"]

FROM base AS local

FROM base AS prod
COPY ./target/resources/ resources/
