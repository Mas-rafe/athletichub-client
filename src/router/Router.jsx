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
import PrivateRoute from "../Routes/PrivateRoutes";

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
        element: <PrivateRoute>
          <CreateEvent></CreateEvent>
        </PrivateRoute>
      },
      {
        path: "events",
        Component: Events
      },
      {
        path: "events/:id",
        element:<PrivateRoute>
          <EventsDetails></EventsDetails>
        </PrivateRoute>
      },
      {
        path:"my-bookings",
        element:<PrivateRoute>
          <MyBookings></MyBookings>
        </PrivateRoute>
      },
      {
        path:"manage-events",
         element:<PrivateRoute>
          <ManageEvents></ManageEvents>
        </PrivateRoute>
      },
      {
        path:"update-event/:id",
        element:<PrivateRoute>
          <UpdateEvent></UpdateEvent>
        </PrivateRoute>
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