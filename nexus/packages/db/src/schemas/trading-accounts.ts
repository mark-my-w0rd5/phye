import { pgTable } from "drizzle-orm/pg-core"
import { timestamps } from "../db.utils"

export const trading_account = pgTable("trading_accounts", {
  ...timestamps,
})
