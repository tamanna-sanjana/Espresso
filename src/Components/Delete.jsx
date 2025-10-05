import React from 'react';
import Swal from 'sweetalert2';

const Delete = () => {
  const showAlert = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Are you sure that you want to delete it?",
      icon: "warning",
      confirmButtonText: "OK",
      confirmButtonColor: "#d33"
    });
  };

  return (
    <button
      onClick={showAlert}
      className="px-4 py-2 bg-red-600 text-white rounded"
    >
      Delete
    </button>
  );
};

export default Delete;
