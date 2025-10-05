import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import AddCoffee from "../Pages/AddCoffee";
import View from "../Pages/View";
import Edit from "../Pages/Edit";
import Delete from "../Components/Delete";

export const router = createBrowserRouter([
  {
    path: "/",
     Component: Root,
     
     children:[
        
        {path: "/",loader:()=>fetch("http://localhost:3000/addcoffee"), Component: Home},
        {path: "/addcoffee", Component: AddCoffee},
        {path: "/view/:id",loader:({params})=>fetch(`http://localhost:3000/coffee/${params.id}`), Component: View},
        {path: "/edit/:id",loader:({params})=>fetch(`http://localhost:3000/coffee/${params.id}`), Component: Edit},
        {path: "/delete", Component: Delete},

     ]
  },

]);

