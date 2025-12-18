import type { ReactNode } from "react";

type ArticleBigProps={
    date: string,
    title:string,
    content:ReactNode,
    author:string
}

export default function ArticleBig(props:ArticleBigProps){
    return(
        <article className="max-w-3xl mx-auto px-6 py-8 shadow-md">
            {/* Titre */}
            <h1 className="text-3xl font-bold leading-tight mb-6">
                {props.title}
            </h1>

            {/* Contenu */}
            <div className="prose prose-lg mb-10">
                {props.content}
            </div>

            {/* Footer */}
            <footer className="flex justify-between items-center border-t pt-4 text-sm text-gray-400">
                <span>
                {props.author}
                </span>
                <time dateTime={props.date}>
                {props.date}
                </time>
            </footer>
        </article>
    )
}