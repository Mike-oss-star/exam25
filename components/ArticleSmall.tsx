import Link from "next/link";

type ArticleSmallProps={
    title:string,
    href:string,
    time:string,
}

export default function ArticleSmall(props:ArticleSmallProps){
    return(

        <li className="group py-3">
      <Link
        href={props.href}
        className="
          block rounded-lg border p-4
          transition
          hover:bg-gray-50 hover:border-gray-300
          hover:text-black
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
      >
        <h2 className="text-lg font-semibold mb-1 group-hover:underline">
          {props.title}
        </h2>

        <span className="text-sm text-gray-500">
          {props.time}
        </span>
      </Link>
    </li>
    )
}