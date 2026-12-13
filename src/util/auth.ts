import { config } from "@/core/config";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  baseURL: config.app.base_url,
  trustedOrigins: () => {
    return ["http://localhost:5173"];
  },
  secret: config.auth.secretKey,
  socialProviders: {
    google: {
      clientId: config.auth.google.id,
      clientSecret: config.auth.google.secret,
    },
  },
});
