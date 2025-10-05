import React from "react";

const Navbar = () => {
  return (
    <>
      <div
        className="h-[90px] flex bg-cover justify-center bg-center text-white"
        style={{ backgroundImage: "url('/images/more/15.jpg')" }}
      >
          <img src="/images/more/logo1.png" className="w-13"  alt="logo1" />
        <h1 className="text-3xl pt-5">Espresso Emporium</h1>
      </div>
    </>
  )
};

export default Navbar;
