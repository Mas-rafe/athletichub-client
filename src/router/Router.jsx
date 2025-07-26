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