import React from "react";

const Hero = () => {
  return (
    <>
      <div
  style={{
    backgroundImage: "url('/images/more/3.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
  className="w-full min-h-screen flex items-center justify-center pl-5 pr-10 md:pr-60 pl-10 pt-32 md:pt-0"
>
  <div className="hero-overlay"></div>
  <div className=" text-neutral-content text-center">
    <div className="">
      <h1 className="mb-5 ml-5 text-2xl font-bold">Would you like a Cup of Delicious Coffee?</h1>
      <p className="mb-5 ml-20">
        It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion of every moment!!! Enjoy the beautiful moments and make them memorable.
      </p>
      <button className="btn bg-[#E3B577]">Learn More</button>
    </div>
  </div>
</div>
    </>
  );
};

export default Hero;
