import { useCheckedSavePost, useDeleteSavePost,uselikePost, useSavePost } from "@/lib/react-query/queryAndMutaion";
import { checkedIsLiked } from "@/lib/utils";
import { Models } from "appwrite"
import {useState } from "react";
import Loader from "./Loader";

type PostStatsProps = {
    post?: Models.DefaultDocument;
    userId: string;
}
function PostStats({ post, userId }: PostStatsProps) {
    const likedList: string[] = post?.likes ?? []
    const [likes, setLikes] = useState(likedList);
    const { mutate: likePost } = uselikePost();
    const { mutate: savePostMutate,isPending:saving } = useSavePost();
    const { data: savedRecord,isPending:checking } = useCheckedSavePost(post?.$id || '', userId);
    
    const { mutate: delteSavePost,isPending:isDelete } = useDeleteSavePost();
    
    const handleLikePost = (e: React.MouseEvent) => {
        e.stopPropagation();
        let newLikes = [...likes];
        const hasLiked = newLikes.includes(userId);
        if (hasLiked) {
            newLikes = newLikes.filter((id) => id !== userId);
        } else {
            newLikes.push(userId);
        }
        setLikes(newLikes);
        likePost({ postId: post?.$id || '', likeArray: newLikes })
    }
    const handleSavePost = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (savedRecord) {
            console.log("REMOVE");
            delteSavePost(savedRecord.$id);

        }else {
            console.log("add");
            savePostMutate({
                postId: post?.$id || '',
                userId,
            });

        }
    }
    return (
        <div className="flex justify-between items-center z-20">
            <div className="flex gap-2 mr-5">
                <img
                    src={`${checkedIsLiked(likes, userId) ? "/assets/icons/liked.svg" : "/assets/icons/like.svg"}`}
                    alt="like"
                    width={20}
                    height={20}
                    onClick={handleLikePost}
                    className="cursor-pointer"
                />
                <p className="small-medium lg:base-medium">{likes.length}</p>
            </div>
            <div className="flex gap-2">
                { isDelete || checking || saving ?  <Loader/> : <img
                    src={`${savedRecord ? "/assets/icons/saved.svg" : "/assets/icons/save.svg"}`}
                    alt="save"
                    width={20}
                    height={20}
                    onClick={handleSavePost}
                    className="cursor-pointer"
                />}
            </div>
        </div>
    )
}

export default PostStats