import { useState,useEffect,useMemo } from "react"
import { useDispatch,useSelector } from "react-redux"
import { fetchFeed } from "../slices/feedSlice"
import { fetchMyRsvps,updateRsvp } from "../slices/rsvpSlice"
import {format,parseISO,isWithinInterval,startOfDay,endOfDay} from 'date-fns'

export default function AttendeePage(){
    const dispatch = useDispatch()

    const {events: allEvents} = useSelector( (state) => state.feed )
    const {items: myRsvps} = useSelector( (state) => state.rsvps )

    const [searchTerm,setSearchTerm] = useState('')
    const [category,setCategory] = useState('all')
    const [location,setLocation] = useState('')
    const [priceType,setPriceType] = useState('any')
    const [startDate,setStartDate] = useState('')
    const [endDate,setEndDate] = useState('')

    useEffect( () => {
        dispatch(fetchFeed());
        dispatch(fetchMyRsvps());
    } , [dispatch] )

    const handleRsvpChange = (eventId,newStatus) => {
        if(!window.confirm(`update status to ${newStatus}?`)) return;
        dispatch(updateRsvp({eventId,status: newStatus}))
            .unwrap().then( () => dispatch(fetchMyRsvps()) )
            .catch( (err) => alert(err.error) || 'failed' )
    }

    const getMyStatus = (eventId) => {
        const rsvp = myRsvps.find( item => item.event._id === eventId)
        return rsvp? rsvp.status : ''
    }

    const formatDateRange = (start,end) =>{
        if(!start || !end ) return;
        const s = parseISO(start)
        const e = parseISO(end)
        return `${format(s,'MMM d,h:mm a')} - ${format(e,'MMM d,h:mm a')}`
    }

    const filteredFeed = useMemo( () => {
        return allEvents.filter( event => {
            const eventDate = parseISO(event.startDate);
            const eventPrice = event.price || 0

            const matchSearch =event.title.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory = category === 'all' || event.category === category;
            const matchesLocation = location === "" || event.location.toLowerCase().includes(location.toLowerCase())
            let matchesPrice = true;
            if(priceType === 'free'){
                matchesPrice = eventPrice === 0
            }
            if(priceType === 'paid'){
                matchesPrice = eventPrice > 0
            }

            let matchesDate = true;
            if(startDate && endDate){
                matchesDate = isWithinInterval( eventDate, {
                    start: startOfDay(parseISO(startDate)),
                    end: endOfDay(parseISO(endDate))
                } )
            }else if(startDate){
                matchesDate = eventDate >= startOfDay(parseISO(startDate))
            }
            return matchSearch && matchesLocation && matchesCategory && matchesPrice && matchesDate
        } )
    }, [searchTerm,category,location,priceType,startDate,endDate,allEvents] )
    return (
    <div className="max-w-7xl mx-auto p-6 text-gray-800">
            <h3 className="text-3xl font-bold text-grey-900 mb-6">Upcoming events</h3>
        <div className="p-6 rounded-xl shadow-sm mb-8">
            {myRsvps.length === 0 && (
                <p className="text-grey-500"> You havent joined any events</p>
            )}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {myRsvps.map( (item) => (
                    <div key={item._id} className="min-w-[320px] max-w-[320px] bg-white p-5 rounded-lg shadow-sm border border-gray-200 border-l-4 border-l-blue-500 flex flex-col">
                    
                    <div className="flex justify-between items-start mb-3">
                        <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                            {item.event.category}
                        </span>
                        <span className={`text-sm font-bold ${(item.event.price || 0) === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                            {(item.event.price || 0) === 0 ? "FREE" : `₹${item.event.price}`}
                        </span>
                    </div>

                    <h4 className="font-bold text-xl text-gray-900 mb-2 leading-tight">
                        {item.event.title}
                    </h4>

                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                {item.event.description}
                    </p>

                    <div className="text-sm text-gray-600 space-y-2 mb-4 bg-gray-50 p-3 rounded">
                        <div className="flex items-center gap-2">
                                    <span>Time:</span>
                                    <span className="text-xs font-medium">
                                        {formatDateRange(item.event.startDate, item.event.endDate)}
                                    </span>
                                </div>
                        <div className="flex items-center gap-2">
                            <span>Location:</span> 
                            <span className="truncate">{item.event.location}</span>
                        </div>
                    </div>

                    <div className={`mt-auto pt-3 border-t border-gray-100 font-bold text-sm uppercase tracking-wide flex justify-between items-center ${item.status === 'going' ? 'text-green-600' : 'text-orange-500'}`}>
                        <span>Status:</span>
                        <span>{item.status.replace('_', ' ')}</span>
                    </div>
                </div>
                ) )}
            </div>
        </div>
        <hr className="border-gray-200 my-8"/>

        <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Discover Events</h2>
                
                <div className="bg-gray-50 p-6 rounded-xl shadow-sm mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Search Title</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Conference" 
                            value={searchTerm} 
                            onChange={e => setSearchTerm(e.target.value)} 
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Bangalore" 
                            value={location} 
                            onChange={e => setLocation(e.target.value)} 
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select 
                            value={category} 
                            onChange={e => setCategory(e.target.value)} 
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        >
                            <option value="all">All Categories</option>
                            <option value="conference">Conference</option>
                            <option value="workshop">Workshop</option>
                            <option value="meetup">Meetup</option>
                            <option value="party">Party</option>
                            <option value="sports">Sports</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                        <select 
                            value={priceType} 
                            onChange={e => setPriceType(e.target.value)} 
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        >
                            <option value="any">Any Price</option>
                            <option value="free">Free Only</option>
                            <option value="paid">Paid Only</option>
                        </select>
                    </div>

                    <div className="lg:col-span-2 flex gap-2">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                    </div>
                    
                    <div className="lg:col-span-3 flex justify-end">
                        <button 
                            onClick={() => {
                                setSearchTerm(""); setCategory("all"); setLocation(""); 
                                setPriceType("any"); setStartDate(""); setEndDate("");
                            }} 
                            className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
                        >
                            Clear All Filters
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredFeed.map(event => {
                        const currentStatus = getMyStatus(event._id);
                        return (
                            <div key={event._id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 overflow-hidden flex flex-col">
                                <div className="p-5 flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                            {event.category}
                                        </span>
                                        <span className={`text-sm font-bold ${(event.price||0) === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                            {(event.price||0) === 0 ? "FREE" : `₹${event.price}`}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-3">
                                        {event.description}
                                    </p>
                                    
                                    <div className="text-gray-600 text-sm space-y-1">
                                        <p>Time: {formatDateRange(event.startDate, event.endDate)}</p>
                                        <p>Location: {event.location}</p>
                                        <p>Capacity: {event.maxCapacity} spots</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-between">
                                    <label className="text-sm font-medium text-gray-700">RSVP:</label>
                                    <select 
                                        value={currentStatus || 'not_going'} 
                                        onChange={(e) => handleRsvpChange(event._id, e.target.value)}
                                        className={`text-sm p-2 rounded border focus:outline-none focus:ring-2 ${
                                            currentStatus === 'going' 
                                            ? 'bg-green-50 border-green-300 text-green-700 focus:ring-green-500' 
                                            : 'bg-white border-gray-300 text-gray-700 focus:ring-blue-500'
                                        }`}
                                    >
                                        <option value="not_going">Not Going</option>
                                        <option value="going">Going</option>
                                        <option value="maybe">Maybe</option>
                                    </select>
                                </div>
                            </div>
                        );
                    })}
                    
                    {filteredFeed.length === 0 && (
                        <div className="col-span-full text-center py-10 text-gray-500">
                            No events match your search criteria.
                        </div>
                    )}
                </div>
            </div>
    </div>)
}