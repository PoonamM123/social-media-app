import { useUserContext } from '@/context/AuthContext';
import { Models } from 'appwrite'
// import React from 'react'

function GallareyGrid({ posts }: Models.DefaultDocument) {
    console.log(posts)
    const { user } = useUserContext();
    return (
        <div className='w-7/9 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px]'>
            {
                posts.documents
                    .filter((post:any) => user.id === post.creator.$id)
                    .map((post:any) => (
                        <div key={post.$id}>
                            <img className='h-120 w-full rounded-xl'  src={post.imageUrl} alt="profile" />
                        </div>
                    ))
       }
        </div> 
    )
}

export default GallareyGrid