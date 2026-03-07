import { ClockArrowDown, CookingPot, Menu, X } from "lucide-react";
import React, { useState } from "react";
import Container from "./Container/Container";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const handleToggle = () => {
    setMenu(!menu);
  };
  return (
    <nav className="border-b border-gray-600">
      <Container>
        <div className="flex justify-between items-center mx-3 md:mx-0">
          <div className="flex items-center py-3 gap-2">
            <CookingPot className="text-[#F59E0B]" md:size={35} />
            <h1 className="text-xl bebas-neue-regular md:text-2xl font-bold">
              Taxi <span className="text-green-600">Kitchen</span>
            </h1>
          </div>
          {/* Navlinks */}
          <ul className="hidden md:flex items-center gap-6">
            <li className="navlink">
              <a href="/order">Orders</a>
            </li>
            <li className="navlink">
              <a href="/foods">Foods</a>
            </li>
            <li className="navlink">
              <a href="/tables">Tables</a>
            </li>
            <li className="navlink">
              <a href="/kitchen">Kitchen</a>
            </li>
          </ul>

          {/* Button */}
          <div className="flex items-center gap-2">
            <button className="bg-green-900/80 p-1 text-sm rounded-2xl px-3 text-[14px]">
              <div className="inline-grid mr-2 *:[grid-area:1/1]">
                <div className="status w-3 h-3 bg-green-700 animate-ping"></div>
                <div className="status w-3 h-3 bg-green-700"></div>
              </div>
              Kitchen Live
            </button>
            {/* Hamberger Menu */}
            <div className="md:hidden">
              {menu ? (
                <X onClick={handleToggle} />
              ) : (
                <Menu onClick={handleToggle} />
              )}
            </div>
            {/* Mobile */}
            <ul
              className={`${menu ? "translate-x-0" : "translate-x-100"} absolute top-16 left-0 w-full bg-green-100 flex flex-col h-fit items-center gap-4 py-6 md:hidden transition-transform text-black duration-300 z-50`}
            >
              <li className="navlink">
                <a href="/order">Orders</a>
              </li>
              <li className="navlink">
                <a href="/foods">Foods</a>
              </li>
              <li className="navlink">
                <a href="/tables">Tables</a>
              </li>
              <li className="navlink">
                <a href="/kitchen">Kitchen</a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;
