import { Route, Routes } from 'react-router-dom';
import Login from './_auth/forms/Login';
import Register from './_auth/forms/Register';
import AuthLayout from './_auth/AuthLayout';
import { Home,Explore,Saved,AllUser,CreatePost,PostDetail,Profile,UpdateProfile} from './_root/pages';
import RootLayout from './_root/RootLayout';
import { Toaster } from './components/ui/sonner';
import EditPost from './_root/pages/EditPost';
import { SpeedInsights } from '@vercel/speed-insights/react';


const App=()=>{
    return <>
        <main className='flex h-screen'>
            <Routes>
            {/* public route */}
                <Route element={<AuthLayout/>}>
                    <Route path='/login' element={<Login/>}/>
                    <Route path='/register' element={<Register/>}/>
                </Route>
            {/* private route */}
                <Route element={<RootLayout/>}>
                    <Route index element={<Home/>}/>
                    <Route path='/explore' element={<Explore/>}/>
                    <Route path='/saved' element={<Saved/>}/>
                    <Route path='/all-users' element={<AllUser/>}/>
                    <Route path='/create-post/:id' element={<CreatePost/>}/>
                    <Route path="/update-post/:id" element={<EditPost />} />
                    <Route path='/posts/:id' element={<PostDetail/>}/>
                    <Route path='/profile/:id/*' element={<Profile/>}/>
                    <Route path='/update-profile/:id' element={<UpdateProfile/>}/>
                </Route>
            </Routes>
            <Toaster position='top-center'/>
            <SpeedInsights />
        </main>

    </>
}
export default App;