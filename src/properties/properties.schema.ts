/* eslint-disable prettier/prettier */
import z from "zod";


export const PropertiesSchema = z.object({
    name: z.string().min(1, 'name field is required'),
    description: z.string().nullable().default(null),
    price: z.number().nullable().default(0),
    isOrder: z.boolean().nullable().default(true)
});

export type CreatePropertyDto = z.infer<typeof PropertiesSchema>
export type UpdatePropertyDto = Partial<CreatePropertyDto>