// import { betterAuth } from "better-auth"
// import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "@better-auth/drizzle-adapter"
import { db, schema } from "@workspace/db" // your drizzle instance
import { nextCookies } from "better-auth/next-js"

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },
  plugins: [nextCookies()], // make sure this is the last plugin in the array
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: schema, // Better-Auth will just use the Auth schemas
    usePlural: true,
  }),
})
