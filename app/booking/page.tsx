import ArticleSmall from "@/components/ArticleSmall"
import { getReservations } from "@/lib/article"


export default async function ReservationPage(){
    const articles = await getReservations()
    return (
      <div>
        <h1 className="mb-10 text-4xl font-extrabold leading-tight text-white">
          Réservations
        </h1>
        <ul>
          {articles.map(article => (
            <ArticleSmall key={article.id} title={article.name} href={`/booking/${article.id}/`} time={article.time}/>
          ))}
        </ul>
      </div>
    )
}