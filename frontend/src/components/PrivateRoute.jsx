import { useContext } from "react"
import UserContext from "../context/UserContext"
import { Navigate,Outlet } from "react-router-dom"

export default function PrivateRoute({allowedRoles}){
    const {isLoggedIn,user} = useContext(UserContext);
    const token = localStorage.getItem('token')
    if(token && !user){
        return <div>Loading account...</div>
    }

    if(!token && !isLoggedIn){
        return <Navigate to='/login' replace/>
    }

    if(allowedRoles && !allowedRoles.includes(user.role)){
        return <Navigate to={user.role === 'organizer'?'/dashboard':'/attendee'} replace/>
    }

    return <Outlet/>
}