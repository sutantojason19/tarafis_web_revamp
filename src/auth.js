
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import pool from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8, // 8 hours
  },

  providers: [
    Credentials({
      name: "Email and Password",

      credentials: {
        email: { type: "email" },
        password: { type: "password" },
      },

      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string"
            ? credentials.email.trim().toLowerCase()
            : "";

        const password =
          typeof credentials?.password === "string"
            ? credentials.password
            : "";

        if (!email || !password) {
          return null;
        }

        let conn;

        try {
          conn = await pool.getConnection();

          const users = await conn.query(
            `SELECT
              id,
              name,
              email,
              role,
              password_hash,
              is_active
             FROM users
             WHERE email = ?
             LIMIT 1`,
            [email]
          );

          if (users.length === 0) {
            return null;
          }

          const user = users[0];

          if (!user.is_active) {
            return null;
          }

          const validPassword = await bcrypt.compare(
            password,
            user.password_hash
          );

          if (!validPassword) {
            return null;
          }

          // Return user information, including database role
          return {
            id: String(user.id),
            name: user.name,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          console.error("Authentication error:", error);
          return null;
        } finally {
          if (conn) conn.release();
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = String(user.id);
        token.role = user.role;
      }

      console.log("JWT token role:", token.role);

      return token;
    },

    async session({ session, token }) {
      console.log("SESSION token role:", token.role);

      if (session.user) {
        session.user.id = token.userId;
        session.user.role = token.role;
      }

      console.log("SESSION user role:", session.user?.role);

      return session;
    },
  },
});
