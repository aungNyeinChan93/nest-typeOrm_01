/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { IsInt, IsNotEmpty, IsOptional } from "class-validator";



export class CreatePropertyDto {

    @IsNotEmpty({ message: "name field is required" })
    name: string;

    @IsOptional()
    description: string;

    @IsOptional()
    @IsInt()
    price: number;

    @IsOptional()
    isOrder: boolean
}
