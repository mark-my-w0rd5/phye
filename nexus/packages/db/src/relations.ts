// relations.ts
import { defineRelations } from "drizzle-orm"
import * as schema from "./schemas/schema"

// All Relations Go here
export const relations = defineRelations(schema, (r) => ({
  // 1. Each User ...
  users: {
    sessions: r.many.sessions(),
    accounts: r.many.accounts(),
  },

  // 2. Each Session ...
  sessions: {
    user: r.one.users({
      from: r.sessions.userId,
      to: r.users.id,
    }),
  },

  //  3. Each Account ...
  accounts: {
    user: r.one.users({
      from: r.accounts.userId,
      to: r.users.id,
    }),
  },
}))
