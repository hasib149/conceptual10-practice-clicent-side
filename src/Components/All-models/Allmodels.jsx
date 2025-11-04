import React from "react";
import { useLoaderData } from "react-router";
import Modelcard from "../Modelcard/Modelcard";

const Allmodels = () => {
  const data = useLoaderData();
  console.log(data);
  return (
    <div>
      <div className="text-2xl text-center font-bold"> All Models</div>
      <p className=" text-center mb-10 ">Explore 3d models.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {data.map((modal) => (
          <Modelcard key={modal._id} modal={modal}></Modelcard>
        ))}
      </div>
    </div>
  );
};

export default Allmodels;
