import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout";
import { About, Contacts, Home, Uslug, Dostavka ,Pay , Katalog,Policy,Notfound} from "./Components/Router/Router";
import { Suspense } from "react";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Home />
            </Suspense>
          ),
        },
        {
          path: "/about",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <About />
            </Suspense>
          ),
        },
        {
          path: "/contacts",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Contacts />
            </Suspense>
          ),
        },
        {
          path: "/uslug",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Uslug />
            </Suspense>
          ),
        },
        {
          path: "/Dostavka", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Dostavka />
            </Suspense>
          ),
        },
        {
          path: "/pay", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Pay />
            </Suspense>
          ),
        },
         {
          path: "/katalog", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Katalog />
            </Suspense>
          ),
        },
         {
          path: "/policy", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Policy />
            </Suspense>
          ),
        },
        {
          path: "*", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Notfound />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}