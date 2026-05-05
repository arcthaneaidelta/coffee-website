import React from "react";
import Button from "./Button";
import { BsStarHalf } from "react-icons/bs";
import { BsStarFill } from "react-icons/bs";
import { useCart } from "../contexts/CartContext.jsx";
import { Link } from "react-scroll";

const ProductCard = (props) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: props.title.toLowerCase().replace(/\s+/g, "-"),
      title: props.title,
      price: "$15.99",
      img: props.img,
    });
  };

  return (
    <div className=" w-full lg:w-1/4 bg-white p-3 rounded-lg">
      <img className=" rounded-lg" src={props.img} alt="img" />
      <div className=" flex flex-col items-center mt-5 gap-3">
        <h2 className=" font-semibold text-xl">{props.title}</h2>
        <div className=" flex">
          <BsStarFill className=" text-brightColor" />
          <BsStarFill className=" text-brightColor" />
          <BsStarFill className=" text-brightColor" />
          <BsStarFill className=" text-brightColor" />
          <BsStarHalf className=" text-brightColor" />
        </div>
        <h3 className=" font-semibold text-lg">$15.99</h3>
        <Link to="cart" spy={true} smooth={true} duration={500}>
          <Button title="Add To Cart" onClick={handleAddToCart} />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
