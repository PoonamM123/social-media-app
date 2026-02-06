import Loader from "@/components/shared/Loader"
import PostCard from "@/components/shared/PostCard"
import {usegetRecentPosts } from "@/lib/react-query/queryAndMutaion"
import { Models } from "appwrite"

function Home() {
  const {data,isPending,isError}=usegetRecentPosts();
  
  return (  
    <div className="flex flex-1">
      <div className="home-container">
        <div className="home-posts">
          <h2 className="h3-bold md:h2-bold text-left w-full">
            Home Feed
          </h2>
          { isError&&<h1>erorr</h1>}
          {
            isPending && !data ? (
              <Loader/>
            ) : (
              <ul className="flex flex-col flex-1 gap-9 w-full">
                {
                  data?.documents.map((post:Models.DefaultDocument)=>(
                    <PostCard key={post.caption} post={post}/>
                  ))
                }
              </ul>
            )
          }
        </div>
      </div>
    </div>
  )
} 
export default Home