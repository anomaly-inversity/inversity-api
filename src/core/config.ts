export const config = {
  app: {
    name: process.env.APP_NAME || "Inversity",
    env: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT || 8000),
    base_url: process.env.BASE_URL || "http://localhost:8000",
  },
  log: {
    level: (process.env.LOG_LEVEL || "debug").toLowerCase(),
  },
  db: {
    url: `postgresql://${process.env.DB_USER || "root"}:${process.env.DB_PASSWORD || ""}@${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || "5432"}/${process.env.DB_NAME || "inversity"}`,
  },
  redis: {
    url: `redis://${process.env.REDIS_HOST || "localhost"}:${process.env.REDIS_PORT || "6379"}/0`,
  },
  auth: {
    secretKey:
      process.env.AUTH_SECRET_KEY || "thisisverysecretkeyforauthentication",
    algorithm: process.env.AUTH_ALGORITHM || "HS256",
    accessTokenExpireIn: Number(process.env.AUTH_ACCESS_TOKEN_EXPIRE_IN || 900),
    refreshTokenExpireIn: Number(
      process.env.AUTH_REFRESH_TOKEN_EXPIRE_IN || 604800,
    ),
    google: {
      id: process.env.AUTH_GOOGLE_ID || "",
      secret: process.env.AUTH_GOOGLE_SECRET || "",
    },
    trustedOrigins: (process.env.AUTH_TRUSTED_ORIGINS || "")
      .split(",")
      .map((d) => d.trim()),
  },
  disk: {
    s3: {
      endpoint: process.env.S3_ENDPOINT || "http://localhost:9000",
      region: process.env.S3_REGION || "us-east-1",
      accessId: process.env.S3_ACCESS_ID || "",
      secretKey: process.env.S3_SECRET_KEY || "",
      bucketName: process.env.S3_BUCKET || "inversity",
    },
  },
  queue: {
    endpoint: process.env.MQ_ENDPOINT || "http://localhost:5672",
  },
  isDevelopment() {
    return !this.app.env.toLowerCase().includes("prod");
  },
};
