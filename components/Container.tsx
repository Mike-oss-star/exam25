import type { ReactNode } from "react";

type ContainerProps={
    children:ReactNode
}

export default function Container(props:ContainerProps){
    return(
        <div className="flex min-h-screen items-center justify-center bg-[#2C2C2B] font-sans dark:bg-[#2C2C2B] dark:text-white">
            <main className=" min-h-screen flex w-full mx-auto max-w-3xl flex-col items-center  py-32 px-16 bg-[#37373A] dark:bg-[#37373A]  border-amber-400 border-r-1 border-l-1">
                {props.children}
            </main>
        </div>
    )
}