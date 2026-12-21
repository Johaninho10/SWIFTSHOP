import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import SignUp from "../pages/SignUp";
import SignIn from "../pages/SignIn";
import Home from "../pages/Home";
import VerifyEmail from "../pages/VerifyEmail";
import ProtectedRoutes from "../pages/ProtectedRoutes";
import WishList from "../pages/WishList";
import Cart from "../pages/Cart";
import Details from "../pages/Details";
import Search from "../pages/Search";
import Status from "../pages/Status";
import Orders from "../pages/Orders";
import Profile from "../pages/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/signin",
        element: <SignIn />,
      },
      {
        path: "/verify-email",
        element: <VerifyEmail />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/product/:id",
        element: <Details />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "",
        element: <ProtectedRoutes />,
        children: [
          {
            path: "/wishlist",
            element: <WishList />,
          },
          {
            path: "/status/:reference",
            element: <Status />,
          },
          {
            path: "/orders",
            element: <Orders />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },
]);

export default router;
