import { FaArrowLeft } from 'react-icons/fa';
import { NavLink } from 'react-router';
import Swal from 'sweetalert2';

const AddCoffee = () => {

  const handleAddCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const coffeeForm = Object.fromEntries(formData.entries());
    console.log("Sending data:", coffeeForm);

    fetch("http://localhost:3000/addcoffee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(coffeeForm),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Server Response:", data);
        if (data.insertedId || data.acknowledged) {
          Swal.fire({
            title: "Coffee Added Successfully!",
            icon: "success",
            confirmButtonText: "OK",
          }).then(() => {
            // Optionally redirect here
            // window.location.href = "/allcoffee";
          });
          form.reset();
        } else {
          Swal.fire({
            title: "Error!",
            text: "Failed to add coffee.",
            icon: "error",
          });
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        Swal.fire({
          title: "Error!",
          text: "Something went wrong. Try again.",
          icon: "error",
        });
      });
  };

  return (
    <>
      <div className="md:px-20 py-5 px-10 bg-[#ECEAE3]">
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

      <div className="min-h-screen bg-[#ECEAE3] flex flex-col items-center py-10 px-4">
        <h1 className="text-2xl md:text-3xl font-semibold text-center mb-4 text-[#333] drop-shadow">
          Add New Coffee
        </h1>
        <p className="text-center text-sm md:text-base text-gray-600 max-w-xl mb-8">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...
        </p>

        <form onSubmit={handleAddCoffee} className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name='name' placeholder="Enter coffee name" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Chef</label>
            <input type="text" name='chef' placeholder="Enter coffee chef" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Supplier</label>
            <input type="text" name='supplier' placeholder="Enter coffee supplier" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Taste</label>
            <input type="text" name='taste' placeholder="Enter coffee taste" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input type="text" name='category' placeholder="Enter coffee category" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Details</label>
            <input type="text" name='details' placeholder="Enter coffee details" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">price</label>
            <input type="text" name='price' placeholder="Enter Price" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Photo</label>
            <input type="text" name='photo' placeholder="Enter photo URL" className="mt-1 w-full border border-gray-300 rounded px-3 py-2" required />
          </div>

          <div className="md:col-span-2 flex justify-center">
            <button
              type="submit"
              className="bg-[#D2B48C] text-2xl hover:bg-[#b38a6c] transition-colors px-8 py-2 rounded shadow-inner text-[#331A15] font-medium"
            >
              Add Coffee
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddCoffee;
