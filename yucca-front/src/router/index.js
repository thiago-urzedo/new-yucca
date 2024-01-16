import { Navigate, createBrowserRouter } from "react-router-dom";
import DefaultPageOutlet from "./defaultPageOutlet";
import Home from "../pages/home/home";

export const appRouter = createBrowserRouter([
    {
        path: "*",
        element: <Navigate to={"/"} />
    },
    // old page style with top menu
    // {
    //     path: "/",
    //     element: <DefaultPageOutlet />,
    //     children: [
    //         {
    //             path: "", 
    //             element: <Home /> 
    //         },
    //     ]
    // },
    {
        path: "/", 
        element: <Home /> 
    }
])