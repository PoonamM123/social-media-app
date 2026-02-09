import { getCurrentUser } from "@/lib/appwrite/api";
import { IUser } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const INITIAL_USER = {
    id: '',
    name: '',
    username: '',
    email: '',
    imageUrl: '',
    bio: ''
}
export const INITIAL_STATE = {
    user: INITIAL_USER,
    isLoading: false,
    isAuthenticate: false,
    setUser: () => { },
    setIsAuthenticate: () => { },
    checkAuthUser: async () => false as boolean,
}
const AuthContext = createContext(INITIAL_STATE);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState<IUser>(INITIAL_USER);
    const [isLoading, setLoding] = useState(false);
    const [isAuthenticate, setIsAuthenticate] = useState(false);

    const checkAuthUser = async () => {
        setLoding(true);
        try {
            const currentUser = await getCurrentUser();
            if (!currentUser) return false;
        
                setUser({
                    id: currentUser.$id,
                    name: currentUser.name,
                    username: currentUser.username,
                    email: currentUser.email,
                    imageUrl: currentUser.imageUrl,
                    bio: currentUser.bio,
                })
                setIsAuthenticate(true);
                return true;
        } catch (err) {
            // throw Error
            setIsAuthenticate(false);
            return false;
        } finally {
            setLoding(false);
        }
    }
    useEffect(() => {
        const checkUser = async () => {
            const isAuth = await checkAuthUser();
            if (!isAuth) navigate('/login');
        };

        checkUser();
    }, []);

    const value:any = {
        user,
        setUser,
        isLoading,
        isAuthenticate,
        setIsAuthenticate, 
        checkAuthUser
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;

export const useUserContext = () => useContext(AuthContext);