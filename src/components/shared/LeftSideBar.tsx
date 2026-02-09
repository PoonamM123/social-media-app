import { Link, NavLink, useNavigate, useLocation } from "react-router-dom"
import { usesignOutAccount } from "@/lib/react-query/queryAndMutaion"
import { useEffect } from "react";
import { useUserContext } from "@/context/AuthContext";
import { sidebarLinks } from "@/constants";
import { INavLink } from "@/types";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";



// 
function LeftSideBar() {
  const { mutate: singOutAccount, isSuccess, isPending:pending } = usesignOutAccount();
  const { pathname } = useLocation();
  const { user } = useUserContext();
  const navigate = useNavigate();
  useEffect(() => {
    if (isSuccess) navigate(0);
  }, [isSuccess]);
  return (
    <nav className="leftsidebar">
      <div className="flex flex-col gap-11">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/images/logo.svg"
            alt=""
            width={170}
            height={36}
          />
        </Link>
        <Link
          to={`/profile/${user.id}`}
          className="flex items-center gap-3"
        >
          <img src={user.imageUrl || "/assets/icons/profile-placeholder.svg"} className=" rounded-full h-14 w-14" alt="" />
          <div className="flex flex-col">
            <p className="body-bold">{user.name}</p>
            <p className="small-regular text-light-3">@{user.username}</p>
          </div>
        </Link>

        <ul>
          {sidebarLinks.map((link: INavLink) => {
            const isActive=pathname===link.route;
            return(
              <li key={link.label}
                className={`leftsidebar-link group ${isActive && 'bg-primary-500'}`}
              >
                <NavLink
                  to={link.route=='/create-post'?`/create-post/${user.id}`:link.route}
                  className={`flex gap-4 items-center p-4`}
                >
                  <img src={link.imgURL}
                    alt="navimg"
                    className={`group-hover:invert group-hover:brightness-0 ${isActive && 'invert brightness-0'}`}
                  />
                  {link.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>
      <Button
        variant={"ghost"}
        className="shad-button_ghost"
        onClick={()=>singOutAccount()}>
          {
           pending?<Loader/>:<img src="/assets/icons/logout.svg" alt="logout" />
          }
          <p className="small-medium lg:base-medium">
            Logout
          </p>
      </Button>
    </nav>
  )
}

export default LeftSideBar