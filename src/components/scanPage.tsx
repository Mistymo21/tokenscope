import React from "react";
import SideBar from "./sideBar";
import Link from "next/link";
import { FaLongArrowAltLeft } from "react-icons/fa";
import { FaCopy } from "react-icons/fa";
import { CiGlobe } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";
import { RiRotateLockFill } from "react-icons/ri";
import { FaRegCircleCheck } from "react-icons/fa6";
import { GiCancel } from "react-icons/gi";
import { LuShieldAlert } from "react-icons/lu";

const Scan = () => {
  return (
    <div className="flex mt-20">
      <SideBar />
      <main className="ml-47 p-4">
        {/* TOP CONTENT */}
        <div className="flex gap-30 ">
          <div>
            <Link
              href="/"
              className="text-blue-500 underline flex items-center mb-4"
            >
              <span>
                <FaLongArrowAltLeft />
              </span>
              Back to home
            </Link>
          </div>
          <div className="flex justify-center relative">
            <div className="border w-150  rounded-4xl backdrop-blur-sm -mt-5 ">
              <input
                type="search"
                placeholder="Search Token or Contract Address....."
                className=" outline-none focus:none w-120 text-white p-3 "
              />
            </div>
            <p className="absolute -top-2 right-8 border px-5 py-1 cursor-pointer rounded-2xl bg-cyan-900 hover:bg-cyan-950">
              SCOPE IT
            </p>
          </div>
        </div>

        {/* MIDDLE CONTENT*/}
        <div className="flex ">
          <div className=" mt-3  border rounded-4xl p-5 backdrop-blur-sm">
            <div className="flex gap-40">
              <div className="">
                <div className="w-75 ml-20">
                  <div className="h-15 w-15 rounded-4xl bg-yellow-300" />
                  {/* Name and Verification <Tick>  </Tick> */}
                  <div className="flex items-center gap-2 mt-2">
                    <h1 className="text-2xl font-bold text-white">PePe</h1>
                    <div className="h-3 w-3 rounded-2xl bg-blue-300" />
                  </div>
                  {/* Chain and Socials */}
                  <div className="flex items-center gap-4">
                    <p className="text-white">PEPE/WETH</p>
                    <div className="flex gap-4 ">
                      <Link href="#" className="text-white">
                        <FaCopy size={15} />
                      </Link>
                      <Link href="#" className="text-white">
                        <CiGlobe size={15} />
                      </Link>
                      <Link href="#" className="text-white">
                        <FaXTwitter size={15} />
                      </Link>
                      <Link href="#" className="text-white">
                        <FaTelegram size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Token Type and Chain */}
                  <div className="flex items-center gap-2 ml-2 mt-1">
                    <span className="flex items-center gap-1">
                      <div className="h-2  w-2 rounded-2xl bg-blue-300" />
                      <p className="text-white text-sm">ERC 20</p>
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="h-2  w-2 rounded-2xl bg-blue-300" />
                      <p className="text-white text-sm">Ethereum</p>
                    </span>
                    <span className="flex items-center gap-1">
                      <Link
                        href="#"
                        className="text-blue-700 text-[10px] underline "
                      >
                        VIEW ON DEX
                      </Link>
                    </span>
                  </div>
                </div>
              </div>
              {/* Price and Change */}
              <div className="">
                <div className="text-white">
                  <h1 className="text-3xl font-bold">$0.000001245</h1>
                  <span className="text-green-500 text-sm">8.35%(24h)</span>
                </div>
              </div>
            </div>
            {/* Token Info */}
            <div className="text-white flex gap-8 text-center text-sm border border-cyan-950 p-2 mt-3 rounded-2xl">
              <div className=" p-1 border-r border-cyan-950 ">
                <p>MARKET CAP</p>
                <span className="text-green-500"> $1,234,567</span>
              </div>
              <div className=" p-1 border-r border-cyan-950 ">
                <p>LIQUIDITY</p>

                <span className="flex items-center gap-2">
                  {" "}
                  <RiRotateLockFill className="text-green-700" /> $42.38
                </span>
              </div>
              <div className=" p-1 border-r border-cyan-950 ">
                <div>
                  <p>24h VOLUME</p>
                  <span>$312.65M</span>
                </div>
              </div>
              <div className=" p-1 border-r border-cyan-950 ">
                <p>HOLDERS</p>
                <span>376.42K</span>
              </div>
              <div className=" p-1 border-r border-cyan-950 ">
                <p>TOTAL SUPPLY</p>
                <span>420.99 PEPE</span>
              </div>
              <div className=" p-1 justify-center ">
                <p>FDV</p>
                <span>$5.21B</span>
              </div>
            </div>
            {/* PRICE AND PRICE CHART */}
            <div className="">
              <div className="text-white mt-3 flex gap-40">
                {/* CHART */}
                <div className="flex gap-20 items-center">
                  <h1>PRICE CHART</h1>
                  <div className="flex gap-4 w-50 mt-2 text-sm border border-cyan-950 p-2 rounded-2xl">
                    <button>1H</button>
                    <button>24H</button>
                    <button>7D</button>
                    <button>30D</button>
                    <button>1Y</button>
                  </div>
                </div>

                {/* TOKEN OVERVIEW */}
                <div className="">
                  <h1>TOKEN OVERVIEW</h1>
                  <div className="text-[13px]">
                    <div className="flex gap-20 text-white mt-2 ">
                      <p>Contract Address</p>
                      <span className="text-blue-500 underline">
                        0x03000c00gf7rrr
                      </span>
                    </div>
                    <div className="flex gap-20 justify-between">
                      <p>Decimal</p>
                      <span>18</span>
                    </div>
                    <div className="flex gap-20 justify-between">
                      <p>Date Created</p>
                      <span>29 seconds ago</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* LIQUIDITY POOL */}
              <div className="text-white">
                <h1 className="mt-1">LIQUIDITY POOL</h1>
                <div className="mt-2 text-sm border border-cyan-950 p-2 rounded-2xl w-100">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <div className="h-6 w-6 rounded-4xl bg-yellow-300" />
                      <div className="h-5 w-5 rounded-4xl bg-yellow-300 -ml-1" />
                    </div>
                    <p>PEPE/WETH</p>
                  </div>
                  <div>
                    <div className="flex gap-20 items-center  mt-2 text-white ">
                      <div className="flex items-center gap-2 ml-1">
                        <div className="h-5 w-5 rounded-4xl bg-yellow-300 -ml-1" />
                        <p className="text-[12px]">Uniswap V3</p>
                      </div>
                      <span className="border border-cyan-950 px-1 bg-green-600 font-bold">Concentrated</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT TRANSACTIONS */}
              <div className="text-white">
                <h1 className="mt-1">RECENT TRANSACTIONS</h1>
                <div>
                  <div />
                  <div />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="ml-1">
            <div className=" border rounded-4xl p-5 backdrop-blur-sm h-50 w-75">
              <div className="">
                <h1 className="text-blue-500 text-sm font-bold">
                  TOKENSCOPE SCORE
                </h1>
                <p className="mt-3 text-green-500 text-3xl">
                  88 <span className="text-white text-sm">/100</span>
                </p>
                <p className="mt-2 text-green-600">GOOD</p>
                <p className="mt-3 text-white text-sm font-bold">
                  This is a safe token. <br />
                  Matches all conditions
                </p>
              </div>
            </div>

            {/* UNDER RIGHT PANEL */}
            <div className=" border rounded-4xl p-5 backdrop-blur-sm h-50 w-75 mt-2">
              <h1 className="text-white text-sm font-bold">
                SECURITY OVERVIEW
              </h1>
              <div>
                <div className="flex justify-between mt-3 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Honeypot
                  </span>
                  <span className="text-green-400">No</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Contract
                    Verified
                  </span>
                  <span className="text-green-400">Yes</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <LuShieldAlert className="text-yellow-400" /> Ownership
                    Renounced
                  </span>
                  <span className="text-green-400">No</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Buy Tax
                  </span>
                  <span className="text-green-400">5%</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Sell Tax
                  </span>
                  <span className="text-green-400">5%</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Transfer Tax
                  </span>
                  <span className="text-green-400">0%</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Blacklist
                  </span>
                  <span className="text-green-400">No</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <GiCancel className="text-red-600" /> Mintable
                  </span>
                  <span className="text-green-400">No</span>
                </div>
                <div className="flex justify-between mt-1 items-center text-sm">
                  <span className="text-white flex items-center gap-2 ">
                    <FaRegCircleCheck className="text-green-400" /> Proxy
                  </span>
                  <span className="text-green-400">No</span>
                </div>
              </div>

              {/* Security Page */}
              <div className="border border-blue-900 mt-3 backdrop-blur bg-linear-to-r from-cyan-950 border-t-indigo-900 text-center text-white underline text-sm p-1 rounded hover:to-blue-500">
                <Link href="#">View Full Security Report</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Scan;
