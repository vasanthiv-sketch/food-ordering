import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

let Footer = () => {
  return (
    <div className="bg-amber-600 text-white mt-[3rem] h-70">
      <div className="flex justify-between px-[8rem] py-[2rem]">
        {/* Brand */}
        <div className="flex flex-col gap-[0.5rem]">
          <div className="text-xl font-bold">Food Ordering</div>
          <div className="text-sm">Delicious food delivered to your door.</div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-[0.4rem]">
          <div className="font-semibold">Quick Links</div>
          <div>Home</div>
          <div>About</div>
          <div>Contact</div>
          <div>Cart</div>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-[0.4rem]">
          <div className="font-semibold">Contact</div>
          <div>+91 1234567890</div>
          <div>foodwebsite@gmail.com</div>
          <div>India</div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col gap-[0.5rem]">
          <div className="font-semibold">Follow Us</div>
          <div className="flex gap-[1rem] text-xl">
            <FaFacebook className="cursor-pointer hover:text-gray-200" />
            <FaInstagram className="cursor-pointer hover:text-gray-200" />
            <FaTwitter className="cursor-pointer hover:text-gray-200" />
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center border-t border-amber-500 py-[1rem] text-sm">
        © 2026 Food Ordering App. All Rights Reserved.
      </div>
    </div>
  );
};
export default Footer;
