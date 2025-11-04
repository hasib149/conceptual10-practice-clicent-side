import { createBrowserRouter } from "react-router";
import Mainlayout from "../Layout/Mainlayout";
import Allmodels from "../Components/All-models/Allmodels";
import Home from "../Components/Home/Home";
import AddModels from "../Components/AddModel/AddModels";
import ProductsDetails from "../Components/ProductsDetails/ProductsDetails";
import UpdateData from "../Components/Update/UpdateData";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout></Mainlayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("http://localhost:3000/latestModel"),
      },
      {
        path: "/all-models",
        element: <Allmodels></Allmodels>,
        loader: () => fetch("http://localhost:3000/Models"),
      },
      {
        path: "/add-model",
        element: <AddModels></AddModels>,
      },
      {
        path: "/model-details/:id",
        element: <ProductsDetails></ProductsDetails>,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/Models/${params.id}`),
      },
      {
        path: "/update-model/:id",
        element: <UpdateData></UpdateData>,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/Models/${params.id}`),
      },
    ],
  },
]);
export default router;
