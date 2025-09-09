import { useState } from "react";
import { BiCopyright } from "react-icons/bi";
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

export const Footer = () => {
    const [email, setEmail] = useState("")
    
    return <>
        <div className="flex justify-between bg-black h-48 pt-2">
            <div className="flex flex-col pl-8 text-white">
                <div className="my-2 text-orange-300 font-bold text-2xl">About Us</div>
                <p className="w-60">Delicious meals delivered to your door. Order now! Eat well, effortlessly</p>
                <div className="flex pt-2">
                    <button className="px-2">
                        <a href="https://github.com" target="_blank"><FaGithub size={25}/></a>
                    </button>
                    <button className="px-2">
                        <a href="https://linkedin.com" target="_blank"><FaLinkedin size={25}/></a>
                    </button>
                    <button className="px-2">
                        <a href="https://x.com" target="_blank"><FaXTwitter size={25}/></a>
                    </button>
                </div>
            </div>
            <div className="hidden lg:flex my-18 text-white">
                <Link to={"/"} className="hover:text-orange-500 px-5" >Home</Link>
                <Link to={"/aboutus"} className="hover:text-orange-500 px-5" >About Us</Link>
                <Link to={"/faq"} className="hover:text-orange-500 px-5" >FAQ</Link>
                <Link to={"/cart"} className="hover:text-orange-500 px-5" >Cart</Link>
                <Link to={"/login"} className="hover:text-orange-500 px-5" >Login</Link>
            </div>
            <div className="text-white mt-10 mr-11">
                <div className="mb-3 font-bold">Subscribe to newsletter for deal updates</div>
                <input type="email" name="email" placeholder="Enter your Email" className="bg-zinc-800 p-2 border border-gray-500 " value={email} onChange={e => setEmail(e.target.value)}/>
                <button className="rounded-md bg-white text-black px-6 py-2 ml-2 hover:bg-amber-400 cursor-pointer" onClick={() => setEmail("")}>Submit</button>
            </div>
        </div>
        <div className="hidden bg-zinc-900 text-zinc-500 md:flex justify-center h-9 ">
            <div className="flex">
                <div className="flex mr-60 mt-1 border-b-2 border-b-slate-600 hover:text-white hover:border-b-white">
                    <p>ARE YOU HUNGURY?</p>
                    <BiCopyright className="mx-1 h-6"/>
                    <p>2025</p>
                </div>
                <div className="mt-1 border-b-2 border-b-slate-600 hover:text-white hover:border-b-white font-medium">FoodZap@gmail.com</div>
            </div>    
        </div>
    </>
}