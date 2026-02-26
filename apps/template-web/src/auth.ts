import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
// import Google from "next-auth/providers/google";

import type { NextAuthConfig } from "next-auth";

const config: NextAuthConfig = {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "you@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // TODO: Replace with real user lookup and password verification.
        // This is a placeholder implementation for development only.
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;

        if (!email || !password) {
          return null;
        }

        // ---- Replace the block below with your own logic ----
        // Example: query Payload CMS users collection, verify bcrypt hash, etc.
        if (email === "admin@example.com" && password === "password") {
          return { id: "1", name: "Admin", email: "admin@example.com" };
        }

        return null;
      },
    }),

    // --- Google provider (uncomment and configure when ready) ---
    // Google({
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    // }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/auth/signin",
  },

  callbacks: {
    async jwt({ token, user }) {
      // Persist additional user fields in the JWT on first sign-in.
      if (user) {
        token.id = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      // Expose the user id on the client-side session object.
      if (token?.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(config);
