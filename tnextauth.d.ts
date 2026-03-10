import "next-auth"

declare module "next-auth" {
  interface User {
    isAdmin?: boolean
  }

  interface Session {
    user?: {
      isAdmin?: boolean
    } & DefaultSession["user"]
  }

  interface JWT {
    isAdmin?: boolean
  }
}