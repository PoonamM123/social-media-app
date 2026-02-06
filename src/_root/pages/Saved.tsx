import { useUserContext } from '@/context/AuthContext';
import { useUserSavePosts } from '@/lib/react-query/queryAndMutaion'
import React from 'react'

function Saved() {
  const {user} =useUserContext();
  // console.log(user);
 const {data,isPending}=useUserSavePosts(user.id);
 console.log(data)
 

  return (
    <>
        <div>
            <h1 className='text-center text-4xl p-4 text-grey'>Saves Gallary</h1>
            <div className='w-7/9 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]'>
                {
                    data?.documents.map((post:any) => ( 
                            <div key={post.$id}>
                                <img className='h-120 w-full rounded-xl'  src={post.post.imageUrl} alt="profile" />
                            </div>
                        ))
          }
          </div> 
        </div>
      
    </>
  )
}

export default Saved