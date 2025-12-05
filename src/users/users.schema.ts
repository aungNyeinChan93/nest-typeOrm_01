/* eslint-disable prettier/prettier */

import z from "zod";

export const UserSchema = z.object({
    name: z.string().min(1, 'name field is required'),
    email: z.string().email(),
    password: z.string().min(6, { message: 'min length must be 6' })
});

export type CreateUser = z.infer<typeof UserSchema>
export type UpdateUser = Partial<CreateUser>