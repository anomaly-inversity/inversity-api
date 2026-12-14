import { config } from "@/core/config";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  baseURL: config.app.base_url,
  trustedOrigins: () => {
    return config.auth.trustedOrigins;
  },
  secret: config.auth.secretKey,
  socialProviders: {
    google: {
      clientId: config.auth.google.id,
      clientSecret: config.auth.google.secret,
    },
  },
  advanced: {
    defaultCookieAttributes: {
      sameSite: "none",
    },
  },
});
