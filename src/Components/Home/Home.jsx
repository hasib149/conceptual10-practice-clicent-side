import React from "react";
import { useLoaderData } from "react-router";
import Modelcard from "../Modelcard/Modelcard";

const Home = () => {
  const smodal = useLoaderData();
  console.log(smodal);
  return (
    <div className="">
      <h2 className="text-center text-2xl font-bold py-10">
        This is latest products
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {smodal.map((modals) => {
          return <Modelcard key={modals._id} modal={modals}></Modelcard>;
        })}
      </div>
    </div>
  );
};

export default Home;
