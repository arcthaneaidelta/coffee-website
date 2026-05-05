import React from "react";
import Button from "./Button";
import { Link } from "react-scroll";

const MenuCard = ({ img, title, value, onAddToCart }) => {
  return (
    <div className=" w-full lg:w-1/4 bg-white p-3 rounded-lg">
      <div>
        <img className=" rounded-xl" src={img} alt="img1" />
      </div>
      <div className=" p-2 mt-5">
        <div className=" flex flex-row justify-between">
          <h3 className=" font-semibold text-xl">{title}</h3>
          <h3 className=" font-semibold text-xl">{value}</h3>
        </div>
        <div className=" flex flex-row justify-between mt-3">
          <div className=" flex gap-2">
            <button className="px-3 text-sm border-2 border-[#AB6B2E] bg-[#FFDCAB] hover:text-[#AB6B2E] transition-all rounded-lg">
              Hot
            </button>
            <button className="px-3 text-sm border-2 border-[#AB6B2E] bg-[#FFDCAB] hover:text-[#AB6B2E] transition-all rounded-lg">
              Cold
            </button>
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <Link to="cart" spy={true} smooth={true} duration={500}>
            <Button 
              title="Add to Cart" 
              onClick={() => onAddToCart?.({
                id: title.toLowerCase().replace(/\s+/g, '-'), 
                title, 
                price: value, 
                img 
              })} 
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
