import GridPostList from '@/components/shared/GridPostList';
import Loader from '@/components/shared/Loader';
import SearchResult from '@/components/shared/SearchResult';
import useDebounce from '@/hooks/useDebounce';
import { useGetPost, useSearchPost } from '@/lib/react-query/queryAndMutaion';
import { useState } from 'react'


function Explore() {
  const {data:posts,fetchNextPage,hasNextPage}=useGetPost();
  
  const [searchValue, setSearchValue]=useState('');
  const debounceSearch =useDebounce(searchValue,500);

  const {data:searchedData,isFetching:fetching}=useSearchPost(debounceSearch.trim());

  if(!posts){
    return <div className='flex-center w-full h-full'>
        <Loader/>
    </div>
  }

  const showSearchResults=searchValue !=='';
  const shouldShowPosts =!showSearchResults && posts?.pages.every((item)=>item?.documents.length===0)

  return (
      <div className="explore-container">
        <div className='explore-inner_container'>
          <h2 className='w-full h3-bold md:h2-bold'>Search Posts</h2>
          <div className='flex gap-1 px-4 w-full rounded-lg bg-dark-4'>
            <img 
                src="/assets/icons/search.svg" 
                alt="Search" 
                width={24}
                height={24}
            />
            <input 
              type="text"
              placeholder='search'
              className='explore-search w-1/2 focus:outline-none'
              value={searchValue} 
              onChange={(e)=>setSearchValue(e.target.value)}
            />
          </div>
        </div>
        <div className='flex-between w-full max-w-5xl mt-16 mb-7'>
          <h3 className='body-bold md:h3-bold'>Popular Today</h3>
          <div className='flex-center gap-3 bg-dark-3 rounded-xl px-4 py-2 cursor-pointer'> 
            <p className='small-medium md:base-medium text-light-2'>All</p>
            <img 
              src="/assets/icons/filter.svg" 
              alt="filter"
              width={20}
              height={20} 
            />
          </div>
        </div>
        <div className='flex flex-wrap gap-9 w-full max-w-5xl'>
          {
            showSearchResults?(
              <SearchResult
                isSearching={fetching}
                searchPosts={searchedData}
              />
            ):shouldShowPosts?(
              <p className='text-light-4 w-full text-center mt-10'>End of Posts</p>
            ):posts?.pages?.map((item,index)=>(
              <GridPostList key={`page-${index}`} posts={item?.documents}/>
            ))
          }
        </div>
      </div>
  )
}

export default Explore