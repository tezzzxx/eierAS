import NextAuth from "next-auth";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    {
      id: "idura",
      name: "BankID",
      type: "oidc",
      issuer: "https://" + process.env.IDURA_DOMAIN,
      clientId: process.env.IDURA_CLIENT_ID,
      clientSecret: process.env.IDURA_CLIENT_SECRET,
      checks: ["pkce", "state", "nonce"],
      authorization: {
        params: { scope: "openid", acr_values: "urn:grn:authn:no:bankid", prompt: "login" },
      },
      profile(profile) {
        return { id: profile.sub, name: profile.name };
      },
    },
  ],
  session: { maxAge: 60 * 60 },
  useSecureCookies: true,
  pages: { signIn: "/", error: "/" },
});
