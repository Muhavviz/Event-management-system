import { useState,useContext } from "react";
import { useFormik } from "formik";
import UserContext from "../context/UserContext";
import { Link } from "react-router-dom";

export default function Register(){
    const {handleRegister} = useContext(UserContext);

    const formik = useFormik({
        initialValues:{
            name:'',
            email:'',
            password:'',
            role:'attendee'
        },

        onSubmit: async(values,{resetForm}) => {
            try {
                await handleRegister(values,resetForm);
                resetForm()
            } catch (err) {
                console.log(err);
                alert('Somethig went wrong!!')
            }
        }
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900">Create an Account</h3>
                    <p className="text-gray-500 text-sm mt-2">Join EventEase today</p>
                </div>

                <form onSubmit={formik.handleSubmit}>
                    
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <input 
                            id="name" 
                            name="name" 
                            type="text" 
                            placeholder="John Doe" 
                            value={formik.values.name} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="mb-4">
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

                    <div className="mb-4">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input 
                            id="password" 
                            name="password" 
                            type="password" 
                            placeholder="Create a password" 
                            value={formik.values.password} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">I am an:</label>
                        <div className="flex items-center gap-6">
                            <label className="flex items-center cursor-pointer group">
                                <input 
                                    name="role" 
                                    type="radio" 
                                    value='attendee' 
                                    checked={formik.values.role === 'attendee'} 
                                    onChange={formik.handleChange}
                                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 cursor-pointer"
                                />
                                <span className="ml-2 text-gray-700 group-hover:text-blue-600 transition-colors">Attendee</span>
                            </label>
                            
                            <label className="flex items-center cursor-pointer group">
                                <input 
                                    name="role" 
                                    type="radio" 
                                    value='organizer' 
                                    checked={formik.values.role === 'organizer'} 
                                    onChange={formik.handleChange}
                                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 cursor-pointer"
                                />
                                <span className="ml-2 text-gray-700 group-hover:text-blue-600 transition-colors">Organizer</span>
                            </label>
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={formik.isSubmitting} 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg transition-colors duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                         {formik.isSubmitting ? 'Creating account...' : 'Register'}
                    </button>

                    <div className="mt-6 text-center text-sm text-gray-600">
                        <p>
                            Already have an account?{' '}
                            <Link to='/login' className="text-blue-600 hover:text-blue-800 font-semibold hover:underline">
                                Login
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}