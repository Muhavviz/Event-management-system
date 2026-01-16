import { useFormik } from "formik";
import { useNavigate,useParams } from "react-router-dom";
import { useEffect,useState } from "react";
import axios from "../config/axios";
import {format} from 'date-fns'

export default function EventForm(){
    const navigate = useNavigate();
    const {id} = useParams()
    const [initialData,setInitialData] = useState(null)

    useEffect( () => {
        if(!id)return

        const fetchEvent = async() => {
            try {
            const response = await axios.get(`/api/event/${id}`,{headers:{Authorization:localStorage.getItem('token')}})
            const event = response.data;
    
            setInitialData({
                title:event.title || '',
                description:event.description || '',
                startDate: event.startDate? format(new Date(event.startDate), "yyyy-MM-dd'T'HH:mm") : '' ,
                endDate: event.endDate? format(new Date(event.endDate), "yyyy-MM-dd'T'HH:mm") : '',
                location: event.location,
                category:event.category,
                maxCapacity:event.maxCapacity,
                price:event.price || '',
            })

            } catch (err) {
                console.log(err);
                alert('failed to load events')
            }
        }

        fetchEvent()

    } , [id] )

    const formik = useFormik({
        enableReinitialize:true,
        initialValues: initialData || {
            title:'',
            description:'',
            startDate:'',
            endDate:'',
            location:'',
            category:'',
            maxCapacity:'',
            price:'',
        },
        onSubmit: async(values) =>{
            const payload = {...values,maxCapacity:Number(values.maxCapacity),
                startDate: new Date(values.startDate).toISOString(), 
                endDate: new Date(values.endDate).toISOString(),
                price: values.price ? Number(values.price) : 0
            }
            try {
                if(id){
                    await axios.put(`/api/event/${id}`,payload,{headers:{Authorization:localStorage.getItem('token')}})
                    navigate('/dashboard')
                }
                else{
                    await axios.post('/api/event',payload,{headers:{Authorization:localStorage.getItem('token')}})
                    navigate('/dashboard')
                }
            } catch (err) {
                console.log(err);
                alert('failed to create an event')
            }
        }
    })
    return (
        <div className="max-w-4xl mx-auto p-6">
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                
                <div className="mb-8 border-b border-gray-100 pb-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                        {id ? 'Edit Event' : 'Create New Event'}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">Fill in the details below to publish your event.</p>
                </div>

                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                        <input 
                            name="title" 
                            type="text"
                            placeholder="e.g. Bilal's birthday party" 
                            value={formik.values.title} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea 
                            name="description" 
                            rows="4"
                            placeholder="Describe what your event is about..." 
                            value={formik.values.description} 
                            onChange={formik.handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date & Time</label>
                            <input 
                                type="datetime-local" 
                                name="startDate" 
                                min={!id ? format(new Date(), "yyyy-MM-dd'T'HH:mm") : undefined}
                                value={formik.values.startDate} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date & Time</label>
                            <input 
                                type="datetime-local" 
                                name="endDate" 
                                min={formik.values.startDate}
                                value={formik.values.endDate} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input 
                                type="text" 
                                name="location" 
                                placeholder="e.g. New York Convention Center" 
                                value={formik.values.location} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select 
                                name="category" 
                                value={formik.values.category} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                required
                            >
                                <option value='' disabled>Select category</option> 
                                <option value='conference'>Conference</option> 
                                <option value='workshop'>Workshop</option> 
                                <option value='meetup'>Meetup</option> 
                                <option value='party'>Party</option> 
                                <option value='sports'>Sports</option> 
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Max Capacity</label>
                            <input 
                                name="maxCapacity" 
                                type="number" 
                                placeholder="e.g. 100" 
                                value={formik.values.maxCapacity} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                            <input 
                                name="price" 
                                type="number" 
                                placeholder="0 for Free" 
                                value={formik.values.price} 
                                onChange={formik.handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                        <button 
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-sm transition-colors disabled:opacity-50"
                        >
                            {formik.isSubmitting ? 'Saving...' : (id ? 'Update Event' : 'Create Event')}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}