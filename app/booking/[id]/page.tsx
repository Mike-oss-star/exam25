import { editReservation, deleteReservation, getReservation } from "@/lib/article";
import { notFound } from "next/navigation";
import Link from "next/link";

type BlogEditPageProps = {
  params: Promise<{ id: String }>
}

export default async function BlogEditPost(props: BlogEditPageProps){
    const id = Number((await props.params).id)
    if (Number.isNaN(id)) {
         notFound()
    }

    const article = await getReservation(id)

    if (!article) {
        return(
            <div>
                <p className="text-2xl py-30"> Réservation Supprimer </p>
                <Link href="../">
                <button
                        className="
                            w-full
                            bg-amber-400 text-white
                            font-semibold
                            py-2 rounded-md
                            hover:bg-amber-600
                            transition
                            text-lg
                        "
                        >
                            Revenir à l'accueil
                        </button>
                        </Link>
                
            </div>
        )
    }

    return(
        <div className="min-h-screen flex items-center justify-center">
            <div>
                <form action={editReservation} className="w-full max-w-2xl rounded-xl shadow-md p-8 space-y-6 bg-[#2C2C2B]">
                    <h1 className="text-2xl font-bold text-center">
                        Modifier une réservation
                    </h1>
                    <input type="hidden" name="id" value={article.id} />

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Nom
                        </label>
                        <input
                            name="name"
                            required
                            defaultValue={article.name}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Téléphone
                        </label>
                        <input
                            name="phone"
                            required
                            defaultValue={article.phone}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Nombre de personnes
                        </label>
                        <input
                            name="number"
                            required
                            defaultValue={article.number}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Heure
                        </label>
                        <input
                            name="time"
                            required
                            defaultValue={article.time}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
                        />
                    </div>

                    <button
                        type="submit"
                        className="
                            w-full
                            bg-amber-400 text-white
                            font-semibold
                            py-2 rounded-md
                            hover:bg-amber-600
                            transition
                        "
                        >
                        Modifier la réservation
                        </button>
                </form>

                <form
                    action={deleteReservation}
                    className="flex justify-center py-4"
                    >
                    <input type="hidden" name="id" value={article.id} />

                    <button
                        type="submit"
                        className="
                        text-red-600
                        border border-red-600
                        px-4 py-2
                        rounded-md
                        hover:bg-red-600 hover:text-white
                        transition
                        "
                    >
                        Supprimer la réservation
                    </button>
                </form>
            </div>
            

        
        </div>
    )
}