import { Navigate, createBrowserRouter } from "react-router-dom";
import DefaultPageOutlet from "./defaultPageOutlet";
import Home from "../pages/home/home";
import Home2 from "../pages/home2/home2"

export const appRouter = createBrowserRouter([
    {
        path: "*",
        element: <Navigate to={"/"} />
    },
    {
        path: "/",
        element: <DefaultPageOutlet />,
        children: [
            {
                path: "", 
                element: <Home /> 
            },
        ]
    },
    {
        path: "/home2", 
        element: <Home2 /> 
    }
])