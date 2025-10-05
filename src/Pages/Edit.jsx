import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { NavLink, useLoaderData } from 'react-router'; // ✅ FIXED IMPORT
import Swal from 'sweetalert2';

const Edit = () => {
  const data = useLoaderData();
  console.log(data);

  const updateCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const coffeeForm = Object.fromEntries(formData.entries());

    // Convert price to float (optional if price is used)
    if (coffeeForm.price) {
      coffeeForm.price = parseFloat(coffeeForm.price);
    }

    fetch(`http://localhost:3000/addcoffee/${data._id}`, { // ✅ FIXED ID and URL
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(coffeeForm),
    })
      .then((res) => res.json())
      .then((resData) => {
        console.log(resData);
        if (resData.modifiedCount || resData.acknowledged) {
          Swal.fire({
            title: 'Coffee Updated Successfully!',
            icon: 'success',
            confirmButtonText: 'OK',
          }).then(() => {
            window.location.href = '/';
          });
        } else {
          Swal.fire({
            title: 'Error!',
            text: 'Failed to update coffee.',
            icon: 'error',
          });
        }
      });
  };

  return (
    <>
      <div>
        <div className="md:px-20 py-5 px-10 bg-[#ECEAE3]">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-[#374151] text-lg font-semibold"
            style={{
              textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
            }}
          >
            <FaArrowLeft className="text-sm text-[#331A15]" />
            <span className="font-[cursive]">Back to home</span>
          </NavLink>
        </div>

        <div className="min-h-screen bg-[#ECEAE3] flex flex-col items-center py-10 px-4">
          <h1 className="text-2xl md:text-3xl font-semibold text-center mb-4 text-[#333] drop-shadow">
            Update Existing Coffee Details
          </h1>
          <p className="text-center text-sm md:text-base text-gray-600 max-w-xl mb-8">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.
          </p>

          <form onSubmit={updateCoffee} className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input name="name" type="text" defaultValue={data.name} placeholder="Enter coffee name" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Chef</label>
              <input name="chef" type="text" defaultValue={data.chef} placeholder="Enter coffee chef" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Supplier</label>
              <input name="supplier" type="text" defaultValue={data.supplier} placeholder="Enter coffee supplier" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Taste</label>
              <input name="taste" type="text" defaultValue={data.taste} placeholder="Enter coffee taste" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input name="category" type="text" defaultValue={data.category} placeholder="Enter coffee category" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Details</label>
              <input name="details" type="text" defaultValue={data.details} placeholder="Enter coffee details" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Photo</label>
              <input name="photo" type="text" defaultValue={data.photo} placeholder="Enter photo URL" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" />
            </div>

            <div className="md:col-span-2 flex justify-center">
              <button
                type="submit"
                className="bg-[#D2B48C] text-2xl hover:bg-[#b38a6c] transition-colors px-8 py-2 rounded shadow-inner text-[#331A15] font-medium w-120"
              >
                Update Coffee Details
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Edit;
