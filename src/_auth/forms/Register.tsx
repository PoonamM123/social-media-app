// import React from 'react'

"use client"
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { singupValidation } from "@/lib/validation"
import Loader from "@/components/shared/Loader"
import { toast } from "sonner"
import { useCreateUserAccount, useSignInAccount } from "@/lib/react-query/queryAndMutaion"
import { useUserContext } from "@/context/AuthContext"
import { useNavigate } from "react-router-dom"

function Register() {
  const navigate=useNavigate();
  const {checkAuthUser} =useUserContext();
  const { mutateAsync: createUserAccount, isPending } = useCreateUserAccount();
  const {mutateAsync:signInAccount}= useSignInAccount();
  const form = useForm<z.infer<typeof singupValidation>>({
    resolver: zodResolver(singupValidation),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: ""
    },
  })


  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof singupValidation>) {
    try {
      const newUser = await createUserAccount(values);
      if(!newUser) return toast.info('User is not created');

      const session=await signInAccount({
        email:values.email,
        password:values.password
      })

      if(!session){
        return toast.info('sign In failed');
      }

      const isLoggedIn=await checkAuthUser();

      if(isLoggedIn){
        form.reset();
        return navigate('/');
         
      }else{
        toast("sign up failed plz try again");
      }

    } catch (err) {
      console.log(err);
    }
  }
  return (
    <>
      <Form {...form}>
        <div className="flex-center flex-col">
          <img src="/assets/images/logo.svg" alt="logo" />
          <h2 className="h3-bold md:h2-bold pt-5 sm:pt-12">Create a New Account</h2>
          <p className="text-light-3 small-medium md:base-regular">
            To use Snapgram enter your detail
          </p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-100 flex-col gap-5 mt-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl className="shad-form_label">
                  <Input className="shad-input mt-1" type="text" placeholder=" Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl className="shad-form_label">
                  <Input className="shad-input mt-1" type="text" placeholder=" UserName" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl className="shad-form_label">
                  <Input className="shad-input mt-1" type="email" placeholder=" Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>password</FormLabel>
                <FormControl className="shad-form_label">
                  <Input className="shad-input mt-2" type="password" placeholder=" Password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="shad-button_primary">
            {
              isPending ? (<><Loader /> Loading...</>) : ("submit")
            }
          </Button>
          <p className="text-small-regular text-light-2 text-center mt-2">
            Already I have an Account <b className="underline cursor-pointer" onClick={()=>navigate('/login')}> Sing In</b>
          </p>
        </form>
      </Form>
    </>
  )
}

export default Register