import { createBrowserRouter } from "react-router";
import App from "../App";
import Reg from "../../component/Reg";
import Login from "../../component/Login";

export const router = createBrowserRouter([
  {
    path: "/",
   Component:App,
   children:[{
    index:true,
    Component:Reg,
    

   },
{
    path:"/login",
    Component:Login
}]
  },
]);