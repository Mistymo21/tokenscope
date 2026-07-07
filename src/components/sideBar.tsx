"use client";
import React from "react";
import { AiOutlineSafety } from "react-icons/ai";
import { GrOverview } from "react-icons/gr";
import { LuChartNoAxesCombined } from "react-icons/lu";
import { BiLineChartDown } from "react-icons/bi";
import { RiContractLine } from "react-icons/ri";
import { IoWaterOutline } from "react-icons/io5";
import { FaUserFriends } from "react-icons/fa";
import { GrTransaction } from "react-icons/gr";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SideBar = () => {
  const pathname = usePathname();
  const sideMenu = [
    {
      name: "TOKEN ANALYSIS",
      items: [
        { id: 1, name: "Overview", icon: <GrOverview />, href: "/scan" },
        { id: 2, name: "Security Score", icon: <AiOutlineSafety />, href: "#" },
        {
          id: 3,
          name: "Market Data",
          icon: <LuChartNoAxesCombined />,
          href: "#",
        },
        { id: 4, name: "Price Chart", icon: <BiLineChartDown />, href: "#" },
      ],
    },
    {
      name: "ON-CHAIN DATA",
      items: [
        {
          id: 5,
          name: "Contract Details",
          icon: <RiContractLine />,
          href: "#",
        },
        { id: 6, name: "Liquidity Pools", icon: <IoWaterOutline />, href: "#" },
        { id: 7, name: "Top Holders", icon: <FaUserFriends />, href: "#" },
        { id: 8, name: "Transactions", icon: <GrTransaction />, href: "#" },
      ],
    },
    {
      name: "DISCOVERY",
      items: [
        { id: 9, name: "Trending Tokens", icon: <GrOverview />, href: "#" },
        { id: 10, name: "New Listings", icon: <AiOutlineSafety />, href: "#" },
        {
          id: 11,
          name: "Top Gainers",
          icon: <LuChartNoAxesCombined />,
          href: "#",
        },
        { id: 12, name: "Top Losers", icon: <BiLineChartDown />, href: "#" },
      ],
    },
  ];

  return (
    <div>
      {/* SIDEBAR */}
      <div className=" w-50 backdrop-blur-md text-white fixed mt-2">
        <div className="">
          {sideMenu.map((section, index) => (
            <div key={index} className="ml-4 ">
              <h3>{section.name}</h3>
              <ul>
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.id} className="">
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2 p-2 rounded ${
                          isActive
                            ? "bg-linear-to-r mask-r-from-cyan-800 to-cyan-500 text-gray-300 "
                            : "hover:bg-linear-to-r mask-r-from-cyan-600 to-cyan-950 text-gray-300"
                        }`}
                      >
                        {item.icon} {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default SideBar;
