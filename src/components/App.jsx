import Body from "./Body";
import Navbar from "./Navbar";
import Contact from "./Contact";
import About from "./About";
import Cart from "./Cart";
import Restaurent from "./Restaurent";
import Error from "./Error";
import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import appStore from "../constant/appStore";
import { Provider } from "react-redux";
import Footer from "../components/footer.jsx";
import Payment from "./Payment.jsx";

let Applayout = () => {
  return (
    <Provider store={appStore}>
      <div className="flex flex-col min-h-screen">
        <Navbar />
      <div className="max-w-[1200px] mx-auto px-6 flex-grow">
 
          <Outlet />
        </div>

        <Footer />
      </div>
    </Provider>
  );
};
const router = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/:id",
        element: <Restaurent />,
      },
      {
        path: "/payment",
        element: <Payment />,
      },
    ],
    errorElement: <Error />,
  },
]);

//https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId=737927&catalog_qa=undefined&submitAction=ENTER
//https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId=50314&catalog_qa=undefined&submitAction=ENTER

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
