import Link from "next/link";
import { type ReactNode } from "react";

type NavLinkProps={
    href:string
    children:ReactNode
}

function NavLink(props:NavLinkProps){
    return(
        <li className="text-[#818283] hover:text-amber-400 hover:scale-[1.2] py-4 px-2 transition-all duration-100 ">
            <Link href={props.href}>{props.children}</Link>
        </li>
    )
}

export default function Navbar(){
    return(
        <div className="flex mx-auto justify-center bg-[#2C2C2B] items-center ">
            <nav className="bg-[#37373A] text-slate-50 shadow-xl w-full max-w-3xl border-amber-400 border-b-0 border-1">
                <ul className="container mx-auto flex justify-center gap-4">
                    <NavLink href={"/"}>Réservations</NavLink>
                    <NavLink href={"/booking"}>Editer</NavLink>
                </ul>
            </nav>
        </div>
        
    )
}