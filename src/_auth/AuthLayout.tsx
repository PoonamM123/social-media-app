
import { Navigate, Outlet } from 'react-router-dom'

function AuthLayout() {
const isAuthenticate=false;
  return (
    <>
        {
            isAuthenticate?(
                <Navigate to="/"/> 
            ):(
                <>
                    <section className="flex flex-1 justify-center items-center flex-col py-10">
                        <Outlet/>
                    </section>
                    <img 
                        src='https://i.pinimg.com/736x/1d/40/63/1d4063acdb81f5756291d9fb5fbdb7c6.jpg'
                        alt='logo'
                        className='hidden xl:block h-screen object-cover bg-no-repeat w-1/2'
                    />
                </>
            )
        }
    </>
  )
}

export default AuthLayout