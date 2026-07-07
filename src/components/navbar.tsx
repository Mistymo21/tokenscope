"use client";
import React, { useState } from "react";
import logo from "@/assets/icons/logo.png";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
// import { IoWalletOutline } from "react-icons/io5";

const navMenu = [
  { id: 1, name: "Home", href: "/" },
  { id: 2, name: "Scan", href: "/scan" },
  { id: 3, name: "Explore", href: "/#" },
  { id: 4, name: "Wallet Tracker", href: "/#" },
  { id: 5, name: "Home", href: "/#" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed top-0 z-50 w-full h-20 backdrop-blur-sm px-4">
      <div className="flex items-center justify-between h-full">
        {/* Logo */}
        <Image
          src={logo}
          alt="logo"
          width={180}
          height={180}
          className="w-32 md:w-44"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {navMenu.map((li) => {
            const isActive = pathname === li.href;

            return (
              <li key={li.id}>
                <Link
                  href={li.href}
                  className={
                    isActive
                      ? "text-cyan-700 border-b-2 rounded-2xl p-1"
                      : "text-white hover:text-cyan-300"
                  }
                >
                  {li.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-white"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute text-white top-20 left-0 w-full bg-slate-900 md:hidden">
          {navMenu.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="block p-4 border-b border-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
