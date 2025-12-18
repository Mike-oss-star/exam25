import Link from "next/link";
import { type ReactNode } from "react";

type FooterLinkProps={
    href:string
    src:string
    alt:string
}

function FooterLink(props:FooterLinkProps){
    return(
        <li className="px-5 hover:scale-[1.2] transition-all duration-100">
            <Link href={props.href}>
                <img src={props.src} alt={props.alt}/>
            </Link>
        </li>
    )
}

export default function Footer(){
    return(
        <div className="flex mx-auto justify-center bg-[#2C2C2B] items-center">
            <nav className="bg-[#37373F] text-slate-50 shadow-xl px-2 py-4 w-full max-w-3xl border-amber-400 border-t-0 border-1">
                <ul className="flex justify-end">
                    <FooterLink href="/" src="linkedin-logo.svg" alt="linkedin"></FooterLink>
                    <FooterLink href="/" src="instagram-logo.svg" alt="intagram"></FooterLink>
                    <FooterLink href="/" src="x-logo.svg" alt="x-twitter"></FooterLink>
                </ul>

            </nav>
        </div>
    )
}