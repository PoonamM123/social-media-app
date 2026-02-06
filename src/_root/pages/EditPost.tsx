
import PostForm from "@/components/forms/PostForm"
import { useGetPostById } from "@/lib/react-query/queryAndMutaion";
import { useParams } from "react-router-dom"

function EditPost() {
  const {id}=useParams();
  const {data:post}=useGetPostById(id || '');

  if (!post) return <div>Loading...</div>;
  return (
    <div className="flex flex-1">
      <div className="common-container">
        <div className="max-w-5xl flex-start gap-3 w-full justify-start">
          <img 
            src="/assets/icons/add-post.svg" 
            width={36}
            height={36}
            alt="add-Post" />
            <h2 className="h3-bold md:h2-bold text-left w-full">create post</h2>
        </div>
        <PostForm action="Update" post={post}/>
      </div>
    </div>
  )
}

export default EditPost