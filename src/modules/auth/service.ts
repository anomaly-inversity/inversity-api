import { auth } from "@/util/auth";

export class AuthService {
  async socialSignIn(data: any) {
    const res = await auth.api.signInSocial({
      body: data,
      asResponse: true,
    });

    return res;
  }

  async socialCallbackGoogle(data: any) {
    const res = await fetch("https://oauth2.google.com/");
  }
}
