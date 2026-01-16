import { useContext } from 'react'
// import './App.css'
import { Route,Routes,Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AttendeePage from './pages/AttendeePage'
import Dashboard from './pages/Dashboard'
import UserContext from './context/UserContext'
import Register from './pages/Register'
import EventForm from './pages/EventForm'
import PrivateRoute from './components/PrivateRoute'

function App() {
  const {user,isLoggedIn,handleLogout} = useContext(UserContext)
      
  return (
    <>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            <div className="flex-shrink-0 flex items-center">
              <Link to={isLoggedIn ? (user?.role === 'organizer' ? '/dashboard' : '/attendee') : '/login'} className="text-3xl font-extrabold text-blue-600 tracking-tighter hover:text-blue-700 transition-colors">
                EventEase
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleLogout}
                    className="bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link 
                    to='/login' 
                    className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2 transition-colors"
                  >
                    Login
                  </Link>
                  <Link 
                    to='/register' 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      </nav>

      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>

        <Route element={<PrivateRoute allowedRoles={['organizer']}/>} > 
        <Route path='/event/create' element={<EventForm/>}/>
        <Route path='/event/edit/:id' element={<EventForm/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>

        </Route >

        <Route element={<PrivateRoute allowedRoles={['attendee']}/>}>
        <Route path='/attendee' element={<AttendeePage/>}/>

        </Route>
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
      </div>
    </>
  )
}

export default App
