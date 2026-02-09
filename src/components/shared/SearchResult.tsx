import { Models } from "appwrite"
import Loader from "./Loader"
// import { searchPosts } from "@/lib/appwrite/api"
import GridPostList from "./GridPostList"

type SearchResultProps = {
  isSearching: boolean
  searchPosts?: Models.DocumentList<Models.Document> | undefined | any  // better type
}
function SearchResult({isSearching,searchPosts}:SearchResultProps) {
  console.log(isSearching,searchPosts);
  if(isSearching) return <Loader/>
  if(searchPosts && searchPosts?.documents?.length>0){
    console.log("this is",searchPosts)
    return (
      <GridPostList posts={searchPosts?.documents}/>
    )
  }
  return (
    <div>
      <p className="text-light-4 mt-10 text-center w-full">No result</p>
    </div>
  )
}

export default SearchResult