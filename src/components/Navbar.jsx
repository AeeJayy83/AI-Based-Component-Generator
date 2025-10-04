import React from "react";
import { BiCodeAlt } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { HiSun } from "react-icons/hi";
import { RiSettings3Fill } from "react-icons/ri";


const Navbar = () => {
    return (
        <div className="nav flex flex-wrap items-center justify-between px-6 md:px-16 py-4 md:py-5 border-b border-gray-600">
            <div className="relative flex items-center justify-center gap-4 mb-2 mx-auto md:ml-0 md:mb-0">
                <BiCodeAlt className="mt-1 text-blue-500 text-3xl animate-pulse drop-shadow-md" />
                <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-t from-purple-900 to-blue-800 bg-clip-text text-transparent">
                    ComponentAI
                </h3>
                <BiCodeAlt className="mt-1 text-purple-500 text-3xl animate-pulse drop-shadow-md" />
            </div>

            {/* Icon Buttons */}
            <div className="hidden md:flex items-center gap-4 text-white w-full justify-end md:w-auto">
                <button className="icon hover:bg-purple-800 transition-colors p-2 rounded-md">
                    <HiSun />
                </button>
                <button className="icon hover:bg-purple-800 transition-colors p-2 rounded-md">
                    <FaUser />
                </button>
                <button className="icon hover:bg-purple-800 transition-colors p-2 rounded-md">
                    <RiSettings3Fill />
                </button>
            </div>
        </div>
    );
};

export default Navbar;
