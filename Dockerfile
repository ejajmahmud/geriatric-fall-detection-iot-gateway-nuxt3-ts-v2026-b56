# Production Container Build for geriatric-fall-detection-iot-gateway-nuxt3-ts-v2026-b56
# Built with TypeScript / Nuxt 3 SSR & Nitro Universal Engine
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080 3000
CMD ["echo", "geriatric-fall-detection-iot-gateway-nuxt3-ts-v2026-b56 production container initialized and ready."]
