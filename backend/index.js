const express = require('express');
const cors = require('cors');
require('dotenv').config();
const configureDB = require('./config/db')
const usersCtrl = require('./app/controller/users-ctrl');
const authenticateUsers = require('./app/middlewares/authenticate-users');
const authorizeUsers = require('./app/middlewares/authorize-users');
const eventCtrl = require('./app/controller/event-ctrl');
const rsvpCtrl = require('./app/controller/rsvp-ctrl')

const port = process.env.PORT;

const app = express();

configureDB();

app.use(cors());
app.use(express.json())

app.post('/api/users/register',usersCtrl.register)
app.post('/api/users/login',usersCtrl.login)
app.get('/api/users/account',authenticateUsers,usersCtrl.account)

app.get('/api/events/feed',authenticateUsers,eventCtrl.allEvents);
app.post('/api/event',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.create);
app.get('/api/event',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.list);
app.get('/api/event/dashboard',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.dashboard);
app.get('/api/event/:id',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.show);
app.put('/api/event/:id',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.modify);
app.delete('/api/event/:id',authenticateUsers,authorizeUsers(['organizer']),eventCtrl.remove);

app.post('/api/rsvp',authenticateUsers,authorizeUsers(['attendee']),rsvpCtrl.create);
app.get('/api/rsvp',authenticateUsers,authorizeUsers(['attendee']),rsvpCtrl.myEvents);

app.listen(port,() => {
    console.log('server running successfully on port ',port);
})

