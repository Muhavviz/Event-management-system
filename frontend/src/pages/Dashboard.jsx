import { useEffect } from "react"
import { useDispatch,useSelector } from "react-redux";
import { fetchEvents,deleteEvent } from "../slices/eventsSlice";
import { format,isPast,parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const {items:events} = useSelector( (state) => state.events )

    useEffect( () => {

        dispatch(fetchEvents())
    } , [dispatch] )

    const handleDelete = async(id) => {
        const confirmDelete = window.confirm('are you sure?')
        if(confirmDelete){
            dispatch(deleteEvent(id))
        }
    }

    const formatDateRange = (start, end) => {
        if (!start || !end) return "";
        const s = parseISO(start)
        const e = parseISO(end)
        return `${format(s, 'MMM d, h:mm a')} - ${format(e, 'MMM d,h:mm a')}`
    }

    const upcomingEvents = events.filter( item => !isPast(parseISO(item.event.startDate)) )
    const pastEvents = events.filter( item => isPast(parseISO(item.event.startDate)) )

    const EventCard = ({ item, isPastEvent }) => (
        <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col ${isPastEvent ? 'opacity-75' : ''}`}>
            
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                        {item.event.category}
                    </span>
                    <span className={`text-sm font-bold ${(item.event.price || 0) === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {(item.event.price || 0) === 0 ? "FREE" : `₹${item.event.price}`}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.event.title}</h3>

                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {item.event.description}
                </p>

                <div className="text-gray-600 text-sm space-y-2 bg-gray-50 p-3 rounded">
                    <div className="flex items-center gap-2">
                        <span>Date:</span>
                        <span className="font-medium">{formatDateRange(item.event.startDate, item.event.endDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Location:</span>
                        <span className="truncate">{item.event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Count:</span>
                        <span>{item.goingCount} / {item.event.maxCapacity} Attendees</span>
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 p-4 border-t border-gray-100 flex gap-3">
                <button 
                    onClick={() => navigate(`/event/edit/${item.event._id}`)}
                    className="flex-1 bg-white border border-gray-300 text-gray-700 font-medium py-2 rounded hover:bg-gray-50 transition-colors text-sm shadow-sm"
                >
                    Edit
                </button>
                <button 
                    onClick={() => handleDelete(item.event._id)}
                    className="flex-1 bg-white border border-red-200 text-red-600 font-medium py-2 rounded hover:bg-red-50 transition-colors text-sm shadow-sm"
                >
                    Delete
                </button>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto p-6 text-gray-800">
            
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Organizer Dashboard</h2>
                    <p className="text-gray-500 mt-1">Manage your events and track attendees</p>
                </div>
                <button 
                    onClick={() => navigate('/event/create')} 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition-all flex items-center gap-2"
                >
                    + Create Event
                </button>
            </div>

            <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                    Upcoming Events
                </h3>

                {upcomingEvents.length === 0 ? (
                    <div className="bg-gray-50 rounded-xl p-8 text-center border-2 border-dashed border-gray-200">
                        <p className="text-gray-500">You have no upcoming events.</p>
                        <button onClick={() => navigate('/event/create')} className="text-blue-600 font-medium mt-2 hover:underline">Create one now</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingEvents.map((item) => (
                            <EventCard key={item.event._id} item={item} isPastEvent={false} />
                        ))}
                    </div>
                )}
            </div>

            {pastEvents.length > 0 && (
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="w-2 h-8 bg-gray-400 rounded-full"></span>
                        Past Events
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pastEvents.map((item) => (
                            <EventCard key={item.event._id} item={item} isPastEvent={true} />
                        ))}
                    </div>
                </div>
            )}

        </div>
    )
}