import { Navigate, createBrowserRouter } from "react-router-dom";
import DefaultPageOutlet from "./defaultPageOutlet";
import Home from "../pages/home/home";
import Collections from "../pages/collections/collections";

export const appRouter = createBrowserRouter([
    {
        path: "*",
        element: <Navigate to={"/"} />
    },
    {
        path: "/", 
        element: <Home /> 
    },
    {
        path: "/collections",
        element: <DefaultPageOutlet />,
        children: [
            {
                path: "", 
                element: <Collections /> 
            },
        ]
    },
])