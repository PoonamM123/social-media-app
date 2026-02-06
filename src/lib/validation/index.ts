import { z } from "zod";
export const singupValidation= z.object({
    name:z.string().min(2,{message:"name is too short"}),
    username: z.string().min(2,{message:"name is too short"}),
    email:z.string().email(),
    password:z.string().min(8,{message:"your password is too short"})
})

export const singInValidation= z.object({
    email:z.string().email(),
    password:z.string().min(8,{message:"your password is too short"})
})

export const createPostValidation=z.object({
    caption:z.string().min(2,{message:"name is too short"}),
    file:z.custom<File[]>(),
    tags:z.string().min(2).max(100),
    location:z.string(),
})