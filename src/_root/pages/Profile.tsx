// import React from 'react'

import GallareyGrid from "@/components/shared/GallareyGrid"
import Loader from "@/components/shared/Loader";
import ProfileDetails from "@/components/shared/ProfileDetails"
import { useGetCurrentUser, usegetRecentPosts } from "@/lib/react-query/queryAndMutaion";

function Profile() {
  const {data,isPending}=usegetRecentPosts();
  const {data:user}=useGetCurrentUser();
  
  return (
    isPending ? <Loader/>:
    <div className="overflow-auto">
      <ProfileDetails userdetail={user} />
      <GallareyGrid posts={data}/>
    </div>
  )
}

export default Profile