import { useState } from "react";
import seriesData from "./api/seriesData.json";

const Footer = () => {
  const [Filter, setFilter] = useState("all"); // category filter
  const [price, setPrice] = useState("all");   // price filter

  const filteredData=seriesData.filter((item)=>{
    const Filter1=Filter==="all"?true:item.category===Filter
    const Price1=price==="all"?true:item.price<=price
    return Filter1&&Price1
  }
)
  return (
    <>
      {/* Heading */}
      <div
        className="p-6 text-center text-3xl text-white font-extrabold bg-green-500 shadow-md cursor-pointer"
        onClick={() => {
          setFilter("all");
          setPrice("all");
        }}
      >
        Shopping Categories
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-4 px-6 py-6 lg:flex-row lg:justify-center lg:items-center">
        <div
          className="bg-green-400 text-center text-lg font-serif py-3 px-6 w-full lg:w-[20%] rounded-2xl shadow hover:shadow-lg hover:bg-green-500 transition-all cursor-pointer"
          onClick={() => setFilter("men's clothing")}
        >
          Men&apos;s Clothing
        </div>
        <div
          className="bg-green-400 text-center text-lg font-serif py-3 px-6 w-full lg:w-[20%] rounded-2xl shadow hover:shadow-lg hover:bg-green-500 transition-all cursor-pointer"
          onClick={() => setFilter("women's clothing")}
        >
          Women&apos;s Clothing
        </div>
        <div
          className="bg-green-400 text-center text-lg font-serif py-3 px-6 w-full lg:w-[20%] rounded-2xl shadow hover:shadow-lg hover:bg-green-500 transition-all cursor-pointer"
          onClick={() => setFilter("jewelery")}
        >
          Jewelery
        </div>
        <div
          className="bg-green-400 text-center text-lg font-serif py-3 px-6 w-full lg:w-[20%] rounded-2xl shadow hover:shadow-lg hover:bg-green-500 transition-all cursor-pointer"
          onClick={() => setFilter("electronics")}
        >
          Electronics
        </div>
      </div>

      {/* Price Filter */}
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        <button
          onClick={() => setPrice("all")}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 cursor-pointer"
        >
          All Prices
        </button>
        <button
          onClick={() => setPrice(50)}
          className="px-4 py-2 bg-blue-300 rounded-lg hover:bg-blue-400 cursor-pointer"
        >
          Below $50
        </button>
        <button
          onClick={() => setPrice(100)}
          className="px-4 py-2 bg-green-300 rounded-lg hover:bg-green-400 cursor-pointer"
        >
          Below $100
        </button>
        <button
          onClick={() => setPrice(500)}
          className="px-4 py-2 bg-yellow-300 rounded-lg hover:bg-yellow-400 cursor-pointer"
        >
          Below $500
        </button>
      </div>

      {/* Products */}
      <div className="px-6 py-8">
        <ul className="grid gap-6 grid-cols-4 max-sm:grid-cols-1 max-md:grid-cols-3">
          {filteredData.map((currentelement, index) => (
            <li
              key={index}
              className="flex flex-col p-4 bg-white shadow-md rounded-2xl hover:shadow-lg hover:-translate-y-1 hover:scale-101 transition-all"
            >
              <img
                src={currentelement.image}
                alt={currentelement.title}
                className="w-full h-[260px] object-contain rounded-lg mb-4 hover:scale-120"
              />
              <h4 className="text-sm text-gray-500">{currentelement.category}</h4>
              <h1 className="text-lg font-semibold text-gray-800 mt-1">
                {currentelement.title}
              </h1>
              <p className="text-gray-600 text-sm line-clamp-3 my-2">
                {currentelement.description}
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-green-600 font-bold">
                  ${currentelement.price}
                </span>
                <span className="text-yellow-500 text-sm">
                  ⭐ {currentelement.rating.rate} ({currentelement.rating.count})
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Footer;
