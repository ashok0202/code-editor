import { PrismaAdapter } from "@next-auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";

import { getServerSession, type NextAuthOptions } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";
import bcryptjs from "bcryptjs";

// Session duration configuration (24 hours)
const SESSION_MAX_AGE = 24 * 60 * 60; // 24 hours in seconds

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "coderecall_super_secret_jwt_key_987654321_secure",
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt" as const,
    maxAge: SESSION_MAX_AGE,
    updateAge: 60 * 60, // Refresh session token age every hour
  },
  pages: {
    signIn: "/sign-in",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        emailOrUsername: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.emailOrUsername || !credentials?.password) {
          throw new Error("Please enter your email/username and password");
        }

        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { email: credentials.emailOrUsername },
              { username: credentials.emailOrUsername },
            ],
          },
        });

        if (!user || !user.passwordHash) {
          throw new Error("No user found with those credentials");
        }

        const isPasswordCorrect = await bcryptjs.compare(
          credentials.password,
          user.passwordHash
        );

        if (!isPasswordCorrect) {
          throw new Error("Incorrect password");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          username: user.username,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.username = (user as any).username || user.name;
        token.image = user.image;
        token.role = (user as any).role || "user";
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = (token.id || token.sub) as string;
        session.user.name = token.name || session.user.name;
        session.user.email = token.email || session.user.email;
        session.user.username = (token.username || token.name) as string;
        session.user.image = (token.image || session.user.image) as string | null;
        session.user.role = (token.role || "user") as string;
      }
      return session;
    },
    redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
};

export const getAuthsession = () => getServerSession(authOptions);

/**
 * Checks if a session object is expired.
 */
export const isSessionExpired = (session: { expires?: string } | null | undefined): boolean => {
  if (!session || !session.expires) return true;
  return new Date(session.expires) < new Date();
};

/**
 * Gets the current server session.
 * If session is not present or session time has expired, automatically redirects to the sign-in/login page.
 */
export const getAuthSession = () =>
  getServerSession(authOptions);

export const requireAuthSession = async () => {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/sign-in");
  }

  return session;
};

