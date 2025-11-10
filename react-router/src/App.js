import {
  createBrowserRouter,
  // createRoutesFromElements,
  // Route,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/Home";
import ProductsPage from "./pages/Products";
import RootLayout from "./pages/Root";

// const routeDefinitions = createRoutesFromElements(
//   <Route>
//     <Route path="/" element={<HomePage />} />
//     <Route path="/products" element={<ProductsPage />} />
//   </Route>
// );

// an older way
// const router = createBrowserRouter(routeDefinitions);

const router = createBrowserRouter([
  {
    path: "/", // acts as a parent route/wrapper/layout to its children. You can have path dependent layout wrappers
    element: <RootLayout />,
    children: [
      {
        // path is the part after the domain name
        path: "/",
        // the JSX code that should be loaded when this path is active
        element: <HomePage />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
    ],
  },
  {
    path: "/admin", // acts as a parent route/wrapper/layout to its children
    element: <RootLayout />,
    children: [],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
