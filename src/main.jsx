
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Components/Home.jsx'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {StrictMode} from "react";
import Films from "./Components/Films.jsx";
import TvShows from "./Components/Tv-shows.jsx";
import Actors from "./Components/Actors.jsx";
import Support from "./Components/Support.jsx";
import FirstPage from "./FirstPage.jsx";
import Login from "./Components/Log-in.jsx";
import SignUp from "./Components/Sign-up.jsx";
import "bootstrap/dist/css/bootstrap.min.css";





const router = createBrowserRouter([
    {
        path: "/",
        element:<FirstPage/>
    },

    {
        path: "/Home",
        element:<Home/>,
    },
    {
        path:"/Films",
        element:<Films/>
    },
    {
        path:"/Tv-shows",
        element:<TvShows/>
    },
    {
        path:"/Actors",
        element:<Actors/>
    },
    {
        path:"/Support",
        element:<Support/>
    },

    {
        path: "/Login",
        element: <Login/>
    },
    {
        path:"/Signup",
        element:<SignUp/>
    }


])

createRoot(document.getElementById('root')).render(
     <StrictMode>
    <RouterProvider router={router}/>
     </StrictMode>
)
