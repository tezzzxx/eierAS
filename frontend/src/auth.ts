import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    sub: string;
    authTime?: number;
    navn?: string;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    authTime?: number;
    navn?: string;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    {
      id: "idura",
      name: "BankID",
      type: "oidc",
      issuer: `https://${process.env.IDURA_DOMAIN}`,
      clientId: process.env.IDURA_CLIENT_ID,
      clientSecret: process.env.IDURA_CLIENT_SECRET,
      checks: ["pkce", "state", "nonce"],
      authorization: {
        // prompt=login: Idura skal ikke gjenbruke en tidligere økt, så hver innlogging krever ny BankID.
        params: { scope: "openid", acr_values: "urn:grn:authn:no:bankid", prompt: "login" },
      },
      profile: (profile) => ({ id: profile.sub }),
    },
  ],
  session: { strategy: "jwt", maxAge: 60 * 60 },
  // httpOnly + SameSite=Lax er standard i Auth.js; dette legger til Secure (godtas på localhost i Chrome/Edge/Firefox).
  useSecureCookies: true,
  pages: { signIn: "/", error: "/" },
  callbacks: {
    jwt({ token, profile }) {
      // Ved innlogging: bygg tokenet på nytt fra ID-tokenet med bare sub, auth_time og navn (til hilsenen).
      // Fødselsnummer og andre claims blir ikke med. Navnet ligger bare i den krypterte sesjonscookien,
      // aldri i database eller logg.
      if (profile?.sub) {
        return {
          sub: profile.sub,
          authTime: typeof profile.auth_time === "number" ? profile.auth_time : undefined,
          navn: typeof profile.name === "string" ? profile.name : undefined,
        };
      }
      return token;
    },
    session({ session, token }) {
      return { expires: session.expires, sub: token.sub!, authTime: token.authTime, navn: token.navn } as typeof session;
    },
  },
});
