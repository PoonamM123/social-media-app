function ProfileDetails({userdetail}:any){
  return (
    <div className='flex w-7/9 gap-20 h-fit m-auto my-20 items-center'>
        
        <img src={userdetail?.imageUrl} alt="" className='h-40 w-40 rounded-full' />
      
        <div className='flex flex-col gap-5'>
            <p className='text-4xl font-extrabold'>{userdetail?.name || userdetail?.username}</p>
            <div className='flex gap-5'>
                <p className='text-xl'><b className='text-2xl'>123 </b> posts</p>
                <p className='text-xl'><b className='text-2xl'>60K </b> follwers</p>
                <p className='text-xl'><b className='text-2xl'>4 </b> following</p>
            </div>
            <div className='w-2/3 flex flex-col gap-2'>
                <p className='text-lg'>About : <b>i am the best person int he world</b></p>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusamus blanditiis ipsa ducimus doloremque sit earum commodi, ex veritatis saepe quisquam debitis aperiam amet reiciendis dicta.</p>
            </div>
        </div>
    </div>
  )
}

export default ProfileDetails