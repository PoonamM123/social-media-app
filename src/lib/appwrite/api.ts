import { INewPost, INewUser, IUpdatePost } from "@/types";
import { ID, Permission, Role } from "appwrite";
import { account, appwriteConfig, avatars, databases, storage } from "./config";
import { Query } from "appwrite";
import { ca } from "zod/v4/locales";


export async function createUserAccount(user: INewUser) {

    try {
        const newAccount = await account.create(
            ID.unique(),
            user.email,
            user.password,
            user.name
        )
        if (!newAccount) throw Error;
        const AvatarUrl = avatars.getInitials(user.name).toString();

        const newUser = await saveUserDB({
            accountId: newAccount.$id,
            email: newAccount.email,
            name: newAccount.name,
            imageUrl: AvatarUrl,
            username: user.username
        })
        return newUser;
    } catch (err: any) {
        console.log(err.message);
    }
}

export async function saveUserDB(user: {

    accountId: string,
    email: string,
    name: string,
    imageUrl: string,
    username?: string

}) {
    try {
        const newUser = await databases.createDocument(
            appwriteConfig.databasesId,
            appwriteConfig.userCollectionId,
            ID.unique(),
            user,
        )
        return newUser
    } catch (err: any) {
        console.log(err.message);
    }
}

export async function signInAccount(user: {
    email: string,
    password: string
}) {
    try {
        const session = await account.createEmailPasswordSession(user.email, user.password);
        return session;
    }
    catch (err: any) {
        console.log(err.message)
        throw err.message;
    }
}
export async function getCurrentUser() {
    try {
        const currentAccount = await account.get();
        if (!currentAccount) throw new Error;
        const currentUser = await databases.listDocuments(
            appwriteConfig.databasesId,
            appwriteConfig.userCollectionId,
            [Query.equal('accountId', currentAccount.$id)]
        )
        if (!currentUser) throw Error;
        return currentUser.documents[0];
    } catch (err) {
        console.log(err);
    }
}
export async function signOutAccount() {
    try {
        const session = await account.deleteSession("current");
        return session;
    } catch (err) {
        console.log(err)
    }
}
export async function createPost(post: INewPost) {
    // console.log(post)
    if (!post.file || post.file.length === 0) {
        throw new Error("File is required");
    }

    try {
        const isUpload = await uploadfile(post.file[0]);
        const fileUrl = await getFilePreview(isUpload.$id);
        console.log(fileUrl);
        if (!fileUrl) {
            console.log("there is error")
            await deleteFile(isUpload.$id)
            throw Error;
        }

        const tags = post.tags?.replace(/ /g, '').split(',') || [];
        console.log(tags);

        const newPost = await databases.createDocument(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            ID.unique(),
            {
                creator: post.userId,
                caption: post.caption,
                imageUrl: fileUrl,
                imageId: isUpload.$id,
                location: post.location,
                tags: tags
            }
        )
        if (!newPost) {
            console.log("there is eroro")
            await deleteFile(isUpload.$id);
        } else {
            console.log(newPost);
            return newPost;
        }
    } catch (err) {
        console.log("lodu")
        console.log(err)
    }
}
export async function uploadfile(file: File) {
    try {
        const uploadimg = await storage.createFile({
             bucketId: appwriteConfig.storageId,
    fileId: ID.unique(),
    file,
    permissions: [Permission.read(Role.any())] // optional
        });
        if (!uploadimg) {
            throw new Error
        }
        return uploadimg;
    } catch (err) {
        throw err;
    }
}
export async function getFilePreview(fileId: string) {
    try {
        const fileUrl = storage.getFileView({
            bucketId: appwriteConfig.storageId,
            fileId,
        })
        return fileUrl
    } catch (err) {
        throw Error;
    }
}

export async function deleteFile(fileId: string) {
    try {
        await storage.deleteFile(appwriteConfig.storageId, fileId)
        return { status: "ok" }
    } catch (err) {
        console.log(err);
    }
}

export async function getRecentPost() {
    try {
        const posts = await databases.listDocuments(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            // Query.select(["*", "creator.*"]),
            [Query.orderDesc('$createdAt'), Query.limit(20),
            Query.select(["*", "creator.*"])
            ],
        );
        if (!posts) {
            throw Error
        }
        return posts;
    } catch (err) {
        throw Error
    }
}
export async function likePost(postId:string,likeArray:string[]){
    try{
        const updatePost=await databases.updateDocument(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            postId,
            {
                likes:likeArray
            }
        )
        if(!updatePost) throw Error
        return updatePost;
    }catch(err){
        console.log(err);
    }
}
export async function savePost(postId:string,userId:string){
    try{
        const updatePost=await databases.createDocument(
            appwriteConfig.databasesId,
            appwriteConfig.saveCollectionId,
            ID.unique(),
            {
                user:userId,
                post:postId,
            }
        )
        if(!updatePost) throw Error
        return updatePost;
    }catch (err) {
  console.error("Save post failed:", err);
  throw err;
}

}
export async function CheckedSavePost(postId:string,userId:string){
    try{
        const response = await databases.listDocuments(
          appwriteConfig.databasesId,
          appwriteConfig.saveCollectionId,
          [
            Query.equal("user", userId),
            Query.equal("post", postId),
            Query.limit(1)
          ]
        );
        if(!response) throw Error
        return response.documents[0] ?? null
    }catch(err:any){
        console.log(err.message);
    }
}

export async function deleteSavePost(savedRecordID:string){
    try{
        const statusCode=await databases.deleteDocument(
            appwriteConfig.databasesId,
            appwriteConfig.saveCollectionId,
            savedRecordID
        )
        if (!statusCode) throw Error;
        return {status :"ok"};
    }catch(err){
        console.log("delte saved post failed:", err);
        throw err;
    }
}

export async function getPostById(postId:string) {
    try{
        const post =await databases.getDocument(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            postId,
            [
                Query.select(["*", "creator.*"])
            ],
        )
        if(!post){
            throw Error
        }
        return post;
    }catch(err){
        throw err
    }
}

export async function updatePost(post: IUpdatePost) {

    let hasfileUpdate=post.file.length>0;
    
    try {
        let image={
            imageUrl:post.imageUrl,
            imageId:post.imageId
        }

        if(hasfileUpdate){
            const isUpload = await uploadfile(post.file[0]);
            const fileUrl = await getFilePreview(isUpload.$id);
            console.log(fileUrl);
            if (!fileUrl) {
                console.log("there is error")
                await deleteFile(isUpload.$id)
                throw Error;
            }
            image={...image,imageId:isUpload.$id,imageUrl:fileUrl}
        }   

        const tags = post.tags?.replace(/ /g, '').split(',') || [];
        console.log(tags);

        const UpdatePost = await databases.updateDocument(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            post.postId,
            {
                caption: post.caption,
                imageUrl: image.imageUrl,
                imageId: image.imageId,
                location: post.location,
                tags: tags
            }
        )
        if (!UpdatePost) {
            console.log("there is eroro")
            await deleteFile(post.imageId);
        } else {
            return UpdatePost;
        }
    } catch (err) {
        console.log(err)
    }
}

export async function deletePost(postId?:string, imageId?:string) {
    if(!postId || !imageId) throw Error;
    try{
        await databases.deleteDocument(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            postId
        )
        return {status:"ok"}
    }catch(err){
        throw err
    }
}

export async function getInfintepost({pageParam}:{ pageParam:number}) {
    const queries:any[]=[Query.orderDesc('$updatedAt'),Query.limit(10)]
    if(pageParam){
        queries.push(Query.cursorAfter(pageParam.toString()))
    }
    queries.push(Query.select(["*", "creator.*"]));
    try{
        const posts=await databases.listDocuments(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            queries
        )
        if(!posts){
            throw Error
        }
        return posts;
    }catch(err){
        console.log(err);
    }
}

export async function searchPosts(searchTerm:string) {
    if (!searchTerm.trim()) {
    return null; // safe return for React Query
  }
    try{
        const posts=await databases.listDocuments(
            appwriteConfig.databasesId,
            appwriteConfig.postCollectionId,
            [Query.search('caption',searchTerm)]
        )
        if(!posts){
            throw Error
        }
        return posts;  
    }catch(err){
        console.log(err);
         throw err;
    }
}   

export async function getUserSavePosts(userId:any) {
    try{
        const result = await databases.listDocuments(
            appwriteConfig.databasesId,
            appwriteConfig.saveCollectionId,
            [
                Query.equal("user", userId),
                Query.select(["*", "post.*"])
            ]
        );
        return result;
    }catch(err){
        console.log(err);
    }
}
