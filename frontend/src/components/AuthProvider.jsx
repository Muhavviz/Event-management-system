import { useReducer,useEffect } from "react";
import UserContext from "../context/UserContext";
import axios from "../config/axios";
import { useNavigate } from "react-router-dom";


const userReducer = (state,action) => {
    switch(action.type){
        case 'LOGIN':{
            return {...state,isLoggedIn:true,user:action.payload}
        }
        case 'LOGOUT':{
            return {...state,isLoggedIn:false,user:null}
        }
        default:{
            return {...state}
        }
    }
}

export default function AuthProvider(props){
    const navigate = useNavigate();

    const [userState,userDispatch] = useReducer(userReducer,{
        user:null,
        isLoggedIn:false,
    })

    useEffect( () => {
        if(localStorage.getItem('token')){

            const fetchUser = async() => {
                try {
                    const response = await axios.get('/api/users/account',{headers:{Authorization:localStorage.getItem('token')}});
                    if(response.data){
                        userDispatch({type:'LOGIN',payload:response.data});
                    }else{
                        throw new Error('User not found')
                    }
                } catch (err) {
                    console.log(err.message)
                    localStorage.removeItem('token')
                    userDispatch({type:'LOGOUT'})
                }
            }
            fetchUser();
        }
    }, [] )

    const handleLogin = async(formData,resetForm) => {
        try {
        const response = await axios.post('/api/users/login',formData);
        localStorage.setItem('token', response.data.token);

        resetForm();
        userDispatch({type:'LOGIN',payload:response.data.userWithoutPassword})

        const userRole = response.data.userWithoutPassword.role;

        if(userRole === 'organizer'){
            navigate('/dashboard')
        } else if(userRole ==='attendee'){
            navigate('/attendee')
        }
    
        } catch (err) {
            console.log(err);
            
        }
    }

    const handleRegister = async(formData) => {
        try {
            await axios.post('/api/users/register',formData);
            navigate('/login');
        } catch (err) {
            console.log(err.message);
            alert('something went wrong')
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        userDispatch({type:'LOGOUT'});
        navigate('/login')
    }

    return <UserContext.Provider value={{...userState,handleRegister,handleLogin,handleLogout}}>
        {props.children}
    </UserContext.Provider>
}