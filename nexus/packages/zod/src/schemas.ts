import { z, email } from "zod"

export const SignInSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Required"),
})
