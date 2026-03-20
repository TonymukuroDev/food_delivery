import { z } from "@builder.io/qwik-city";

export const AuthSchema = z.object({
    name: z.string(),
    email: z.string(),
    password: z.string()
}).required({
    email: true,
    password: true
})


export type AuthFormType = z.infer<typeof AuthSchema>