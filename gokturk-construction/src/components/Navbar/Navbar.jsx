import React from "react";
import Logo from "../../assets/logo.png";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope } from "react-icons/fa6";

const NavLinks = [
  {
    id: 1,
    title: "Hakkımızda",
    link: "#",
  },
  {
    id: 2,
    title: "Hizmetlerimiz",
    link: "#",
  },
  {
    id: 3,
    title: "Projelerimiz",
    link: "#",
  },
  {
    id: 4,
    title: "İletişim",
    link: "#",
  },
];
const Navbar = () => {
  return (
    <>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="container py-6 flex justify-between items-center"
      >
        {/* Logo section */}
        <div className="flex items-center gap-3">
          <img src={Logo} alt="logo" className="w-10" />
          <span className="text-2xl font-bold">Göktürk İnşaat</span>
        </div>
        {/* Link section */}
        <div className="hidden md:block !space-x-12">
          {NavLinks.map((link) => {
            return (
              <a
                href={link.link}
                className="inline-block mx-4 text-lg font-semibold"
              >
                {link.title}
              </a>
            );
          })}
        </div>
         {/* Contact section */}
        <div className="hidden md:flex items-center gap-6">
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="tel:+902121234567"
            className="flex items-center gap-2 text-lg font-semibold hover:text-gray-600 transition-colors"
          >
            <FaPhone className="text-lg" />
            <span>+90 212 123 4567</span>
          </motion.a>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            href="mailto:info@gokturkinsat.com"
            className="flex items-center gap-2 text-lg font-semibold hover:text-gray-600 transition-colors"
          >
            <FaEnvelope className="text-lg" />
            <span>info@gokturkinsat.com</span>
          </motion.a>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;
