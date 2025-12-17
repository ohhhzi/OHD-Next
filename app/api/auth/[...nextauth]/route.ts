// app/api/auth/[...nextauth]/route.ts
import prisma from "@/prisma/client";
import NextAuth, { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github"; // 用内置GitHubProvider，不要自定义OAuth
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from 'bcrypt'

export const authOptions:NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  
  providers: [
    CredentialsProvider({
    name:"Credentials",
     credentials: {
      email: { label: "Email", type: "email", placeholder: "Email" },
      password: { label: "Password", type: "password" }
      },
     async authorize(credentials, req) {
  if (!credentials?.email || !credentials.password) return null;

  const user = await prisma.user.findUnique({
    where: { email: credentials.email }
  });
  if (!user) return null;

  // 验证密码
  const passwordsMatch = await bcrypt.compare(credentials.password, user.hashedPassword!);
  // 密码匹配则返回用户对象，否则返回null
  return passwordsMatch ? user : null;
      }

  }),
    GitHubProvider({
      // 这里的变量名必须和.env.local中的GITHUB_CLIENT_ID/SECRET一致
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  
  session: {
    strategy:'jwt'
  },
  // 可选：开启调试模式，方便排查错误

}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };