
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (
          credentials?.username !== process.env.BISHOPRIC_USERNAME ||
          credentials?.password !== process.env.BISHOPRIC_PASSWORD
        ) {
          return null;
        }

        return {
          id: "bishopric-admin",
          name: "Bishopric Admin",
        };
      },
    }),
  ],
});
