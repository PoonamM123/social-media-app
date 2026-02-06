import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { usesignOutAccount } from "@/lib/react-query/queryAndMutaion"
import { useEffect } from "react";
import { useUserContext } from "@/context/AuthContext";

// 
function Topbar() {
  const {mutate:singOutAccount, isSuccess}=usesignOutAccount();
  const {user}=useUserContext();
  const navigate=useNavigate();
  useEffect(()=>{
    if(isSuccess) navigate(0);
  },[isSuccess]);
  return (
    <section className="test-code">
      <div className="flex-between py-4 px-5">
        <Link to="/" className="flex gap-3 items-center">
          <img 
            src="/assets/images/logo.svg" 
            alt="logo"
            width={130}
            height={325} 
          />
        </Link>
        <div className="flex gap-4">
          <Button onClick={()=>singOutAccount()}>
            <img 
              src="/assets/icons/logout.svg" 
              alt="logout" 
            />
          </Button>
          <Link to={`/profile/${user.id}`} className="flex-center">
            <img 
              src={user.imageUrl || "/assets/icons/profile-placeholder.svg"} 
              alt="proflie" 
              className="h-8 w-8 rounded-full"  
            />
          </Link>
        </div>
      </div>

    </section>
  )
}

export default Topbar