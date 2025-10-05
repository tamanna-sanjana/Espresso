import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { NavLink, useLoaderData } from "react-router";

const View = () => {
  const data=useLoaderData()
  return (
    <>
      <div className="bg-[#F5F4F1] min-h-screen py-10 px-4 md:px-40">
        {/* Back Button */}
        <div className="mb-6">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-[#374151] text-lg font-semibold"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            <FaArrowLeft className="text-sm text-[#331A15]" />
            <span className="font-[cursive]">Back to home</span>
          </NavLink>
        </div>

        {/* Coffee Info Card */}
        <div className="flex flex-col md:flex-row bg-white w-full max-w-4xl mx-auto gap-6 md:gap-10 rounded-md shadow-md p-6">
          <div className="flex-shrink-0">
            <img
              src={data.photo}
              alt="Americano"
              className="w-full md:w-40 h-auto rounded"
            />
          </div>
          <div className="flex-1 flex flex-col justify-center space-y-2 text-[#331A15]">
            <h1 className="text-4xl">Niceties</h1>
            <ul>
              <li>
                <strong className="font-semibold">Name:</strong> {data.name}
              </li>
              <li>
                <strong className="font-semibold">Chef:</strong> {data.chef}
              </li>
              <li>
                <strong className="font-semibold">Supplier:</strong> {data.supplier}
              </li>
              <li>
                <strong className="font-semibold">Taste:</strong> {data.taste}
              </li>
              <li>
                <strong className="font-semibold">Category:</strong> {data.category}
              </li>
              <li>
                <strong className="font-semibold">Details:</strong> {data.details}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default View;
