import z from "zod";

export const authCheck = z.object({
  name: z.string().min(3, { message: "invalid name" }),
  email: z.string().email({ message: "invalid email" }),
  userName: z.string().min(1, { message: "invalid username" })
});
