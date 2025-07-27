import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";
import Events from "../Pages/Events/Events";
import CreateEvent from "../Pages/CreateEvent/CreateEvent";
import EventsDetails from "../Pages/Events/EventsDetails";
import MyBookings from "../Pages/Bookings/MyBookings";
import ManageEvents from "../Pages/ManageEvents/ManageEvents";
import UpdateEvent from "../Pages/ManageEvents/UpdateEvent";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'create-event',
        Component: CreateEvent
      },
      {
        path: "events",
        Component: Events
      },
      {
        path: "events/:id",
        Component: EventsDetails
      },
      {
        path:"my-bookings",
        Component: MyBookings
      },
      {
        path:"manage-events",
        Component: ManageEvents
      },
      {
        path:"update-event/:id",
        Component: UpdateEvent
      }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      },
    ]
  }
]);


export default router;