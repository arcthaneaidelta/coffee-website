import React from "react";
import img1 from "../assets/img/menu1.jpg";
import img2 from "../assets/img/menu2.jpg";
import img3 from "../assets/img/menu3.jpg";
import img4 from "../assets/img/menu4.jpg";
import img5 from "../assets/img/menu5.jpg";
import img6 from "../assets/img/menu6.jpg";
import MenuCard from "../layouts/MenuCard";
import { useCart } from "../contexts/CartContext";

const Menu = () => {
  const { addToCart } = useCart();
  return (
    <div className=" min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className=" font-semibold text-center text-4xl mt-24 mb-8">
        Our Menu
      </h1>

      <div className=" flex flex-wrap pb-8 gap-8 justify-center">
        <MenuCard img={img1} title="Espresso" value="$3.99" onAddToCart={addToCart} />
        <MenuCard img={img2} title="Cappuccino" value="$4.99" onAddToCart={addToCart} />
        <MenuCard img={img3} title="Latte" value="$4.49" onAddToCart={addToCart} />
        <MenuCard img={img4} title="Americano" value="$3.49" onAddToCart={addToCart} />
        <MenuCard img={img5} title="Macchiato" value="$4.79" onAddToCart={addToCart} />
        <MenuCard img={img6} title="Doppio" value="$4.29" onAddToCart={addToCart} />
        <MenuCard img="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?cs=srgb&dl=art-artistic-beverage-312418.jpg&fm=jpg&w=300&h=300&fit=crop" title="Mocha" value="$5.29" onAddToCart={addToCart} />
        <MenuCard img="https://images.pexels.com/photos/414630/pexels-photo-414630.jpeg?cs=srgb&dl=caffeine-coffee-cup-414630.jpg&fm=jpg&w=300&h=300&fit=crop" title="Flat White" value="$4.69" onAddToCart={addToCart} />
        <MenuCard img="https://static.vecteezy.com/system/resources/previews/030/636/575/large_2x/coffee-image-hd-free-photo.jpg?w=300&h=300&fit=crop" title="Affogato" value="$5.49" onAddToCart={addToCart} />
        <MenuCard img="https://imgeng.jagran.com/images/2023/mar/benefits-of-black-coffee1678781587577.jpg?w=300&h=300&fit=crop" title="Irish Coffee" value="$6.99" onAddToCart={addToCart} />
      </div>
    </div>
  );
};

export default Menu;

