import { Link } from "react-router";
import logo from "../assets/logo .jfif";
import { FaHome } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { IoPerson } from "react-icons/io5";
import { FaOpencart } from "react-icons/fa";

function Navbar() {
  return (
    <div className="flex justify-between fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-white-500 to-white-800 shadow-lg items-center px-10 py-4 bg-gradient-to-r from--500 to-[#2b2e32]-500 shadow-lg">
      <Link to="/">
        <img className="w-[57px] rounded-full shadow-md" src={logo} />
      </Link>

      <div className="flex items-center gap-8 text-white text-lg font-medium">
        <Link
          to="/"
          className="flex items-center gap-2 text-orange-500 hover:scale-110 transition"
        >
          <FaHome /> Home
        </Link>

        <Link
          to="/contact"
          className="flex items-center text-orange-500 gap-2 hover:scale-110 transition"
        >
          <IoMdContact /> Contact
        </Link>

        <Link
          to="/about"
          className="flex text-orange-500 items-center gap-2 hover:scale-110 transition"
        >
          <IoPerson /> About
        </Link>

        <Link
          to="/cart"
          className="flex items-center gap-2 bg-white text-orange-500 px-4 py-2 rounded-full hover:bg-black hover:text-white transition"
        >
          <FaOpencart /> Cart
        </Link>
      </div>
    </div>
  );
}
export default Navbar;
