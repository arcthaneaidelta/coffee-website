import React from "react";
import img from "../assets/img/about.jpg";
import Button from "../layouts/Button";

const About = () => {
  return (
    <div className=" min-h-screen flex flex-col items-center justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className=" font-semibold text-center text-4xl lg:mt-14 mt-24 mb-8">About Us</h1>

      <div className=" flex flex-col lg:flex-row items-center gap-5">
        <div className=" w-full lg:w-2/4">
          <img className=" rounded-lg" src={img} alt="img" />
        </div>
        <div className=" w-full lg:w-2/4 p-4 space-y-3">
          <h2 className=" font-semibold text-3xl">
            What Makes Our Coffee Special?
          </h2>

          <p>
            Our coffee is sourced from the finest estates around the world, roasted fresh daily to bring out rich flavors and aromas. We use only the highest quality beans, carefully selected for their unique taste profiles.
          </p>
          <p>
            With over 10 years in the coffee business, we pride ourselves on creating a welcoming atmosphere where customers can enjoy premium brews and delicious pastries made from scratch every morning.
          </p>


          <Button title="Learn More" />
        </div>
      </div>
    </div>
  );
};

export default About;
