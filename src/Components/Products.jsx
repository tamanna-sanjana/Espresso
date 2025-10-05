import React from "react";
import { FaEye, FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { NavLink, useLoaderData } from "react-router";
import Swal from "sweetalert2";

const Products = () => {
  const data = useLoaderData();
  console.log(data);

  const handleDelete = (id) => {
    console.log(id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/coffee/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount) {
              Swal.fire(
                "Deleted!",
                "Coffee data has been deleted.",
                "success"
              ).then(() => {
                window.location.reload();
              });
            }
          });
      }
    });
  };

  return (
    <>
      <div className="bg-[url('/images/more/1.png')] bg-white">
        <div className="text-center pt-10 px-4">
          <p className="text-lg">--- Sip & Savor ---</p>
          <h1 className="text-3xl md:text-5xl text-[#331A15]">
            Our Popular Products
          </h1>
          <NavLink
            to="/addcoffee"
            className="btn bg-[#E3B577] text-[#FFFFFF] border-2 border-[#331A15] mt-10 inline-flex items-center gap-2 px-4 py-2 rounded"
          >
            Add Coffee
            <img className="w-5" src="/images/icons/1.png" alt="Add Icon" />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-10 py-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row bg-[#F5F4F1] w-full md:w-[648px] mx-auto gap-6 md:gap-10 rounded-md shadow p-4"
            >
              <div className="flex-shrink-0">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="w-full md:w-40 h-auto"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <li>Name: {item.name}</li>
                <li>Chef: {item.chef}</li>
                <li>Price: {item.price}</li>
              </div>
              <div className="flex flex-row md:flex-col gap-3 justify-center items-center">
                <NavLink
                  to={`/view/${item._id}`}
                  className="bg-[#D2B48C] hover:bg-[#D2B48C] text-white w-8 h-8 flex items-center justify-center rounded"
                >
                  <FaEye />
                </NavLink>
                <NavLink
                  to={`/edit/${item._id}`}
                  className="bg-[#3C393B] hover:bg-[#3C393B] text-white w-8 h-8 flex items-center justify-center rounded"
                >
                  <FaPencil />
                </NavLink>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-[#EA4744] hover:bg-[#EA4744] text-white w-8 h-8 flex items-center justify-center rounded"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
