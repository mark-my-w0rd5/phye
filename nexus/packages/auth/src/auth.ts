// import { betterAuth } from "better-auth"
// import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "@better-auth/drizzle-adapter"
import { db, schema } from "@workspace/db" // your drizzle instance

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: schema, // Better-Auth will just use the Auth schemas
    usePlural: true,
  }),
})
