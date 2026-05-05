import React from "react";

const Button = ({ title, onClick }) => {
  return (
    <div>
      <button 
        className="px-6 py-1 border-2 border-white bg-[#FFDCAB] hover:text-[#AB6B2E] transition-all rounded-full"
        onClick={onClick}
      >
        {title}
      </button>
    </div>
  );
};

export default Button;
