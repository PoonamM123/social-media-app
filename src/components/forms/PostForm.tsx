
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from '@/components/ui/form'
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { createPostValidation } from "@/lib/validation"
import { Textarea } from "../ui/textarea"
import FileUploader from "../shared/FileUploader"
import { Models } from "appwrite"
import { useCreatePost, useUpdatePost } from "@/lib/react-query/queryAndMutaion"
import { toast } from "sonner"
import { useNavigate } from "react-router-dom"
import { useUserContext } from "@/context/AuthContext"
type PostFormProps={
  post?:Models.DefaultDocument;
  action:'create' | 'Update';
}

function PostForm({post,action}:PostFormProps) {
  console.log(post);
  const {user}=useUserContext();
  const navigate=useNavigate();
  const {mutateAsync:createPost, isPending}=useCreatePost();
  const {mutateAsync: updatePost,isPending:loading}=useUpdatePost();
  const form = useForm<z.infer<typeof createPostValidation>>({
    resolver: zodResolver(createPostValidation),
    defaultValues: {
      caption: post ? post?.caption :"",
      file:[],
      location:post ? post?.location : "",
      tags:post? post?.tags.join(','):""
    },
  })
  async function onSubmit(values: z.infer<typeof createPostValidation>) {
    if(post && action==="Update"){
      const updatepost= await updatePost({
        ...values,
        postId:post?.$id,
        imageId:post?.imageId,
        imageUrl:post?.imageUrl
      })
      if(!updatepost){
        toast("plz try again");
      }
      return navigate(`/posts/${post.$id}`)
    }
    const newPost=await createPost({
      ...values,
      userId:user.id
    });
    if(!newPost){
      toast.error("plz try again");
    }else{
      toast.success("Upolad sucessfully");
      navigate('/');
    }
  }
 
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-9 w-full max-w-5xl">
        <FormField
          control={form.control}
          name="caption"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Caption</FormLabel>
              <FormControl>
                <Textarea className="shad-textarea custom-scrollbar" {...field} />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="file"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">Upload File</FormLabel>
              <FormControl>
                <FileUploader
                  fieldChange={field.onChange}
                  mediaUrl={post?.imageUrl}
                />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">location</FormLabel>
              <FormControl>
                <Input placeholder="location" {...field} />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="shad-form_label">tags</FormLabel>
              <FormControl>
                <Input placeholder="html, css, javascript" {...field} />
              </FormControl>
              <FormMessage className="shad-form_message" />
            </FormItem>
          )}
        />
        <div className="flex w-full justify-end gap-5 items-center">
          <Button type="button" className="shad-button_dark_4">cancel</Button>
          <Button type="submit" className="shad-button_primary">{isPending ? "submitting": action==="Update"? "Update" : loading? "Upadatining":"Update" }</Button>
        </div>
      </form>
    </Form>
  )
}

export default PostForm