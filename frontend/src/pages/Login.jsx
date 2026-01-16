import { useFormik } from "formik";
import { useContext, useEffect } from "react";
import UserContext from "../context/UserContext";
import { Link,useNavigate } from "react-router-dom";

export default function Login(props){
    const {handleLogin,isLoggedIn,user} = useContext(UserContext);
    const navigate = useNavigate()
    useEffect( () => {
        if(isLoggedIn){
        if(user.role === 'organizer'){
            navigate('/dashboard')
        }else{
            navigate('/attendee')
        }
    }
    } , [isLoggedIn,user,navigate] )
    const formik = useFormik({
        initialValues:{
            email:'',
            password:''
        },
        onSubmit:async(values,{resetForm}) => {
            try {
                await handleLogin(values,resetForm)
            } catch (err) {
                console.log(err);
                alert('something went wrong');
            }
        }
    })
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900">Welcome Back</h3>
                    <p className="text-gray-500 text-sm mt-2">Login to continue to EventEase</p>
                </div>

                <form onSubmit={formik.handleSubmit}>
                    
                    <div className="mb-5">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input 
                            id="email" 
                            name="email" 
                            type="email" 
                            placeholder="you@example.com" 
                            value={formik.values.email} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            required 
                        />
                    </div>

                    <div className="mb-6">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input 
                            id="password" 
                            name="password" 
                            type="password" 
                            placeholder="••••••••" 
                            value={formik.values.password} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={formik.isSubmitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {formik.isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    <p>
                        Don't have an account?{' '}
                        <Link to='/register' className="text-blue-600 hover:text-blue-800 font-semibold hover:underline">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
