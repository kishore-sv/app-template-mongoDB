import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { connectDB } from "@/lib/mongodb";
import UserModel from "@/models/User";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/auth/sign-in",
  },
  session: { strategy: "jwt" },
  callbacks:{
  async signIn({ user, account, profile }) {
    await connectDB();

    const existingUser = await UserModel.findOne({ email: user.email });

    if (!existingUser) {
      await UserModel.create({
        email: user.email,
        name: user.name,
        image: user.image,
        provider: account?.provider,
      });
    }

    return true;
  },
},
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
