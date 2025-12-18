import Logo from "@/components/Logo"
import { createReservation } from "@/lib/article"

export default function Home() {
  return (
    <>
    <Logo/>
    <div className="min-h-screen flex items-center justify-center">
      
      <form
        action={createReservation}
        className="w-full max-w-2xl rounded-xl shadow-md p-8 space-y-6 bg-[#2C2C2B]">
        <h1 className="text-2xl font-bold text-center">
          Réserver une table
        </h1>

        {/* Nom */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nom
          </label>
          <input
            name="name"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Téléphone */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Téléphone
          </label>
          <input
            name="phone"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* nombre de personnes */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Nombre de personnes
          </label>
          <input
            name="number"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Heure */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Heure
          </label>
          <input
            name="time"
            required
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        

        {/* Bouton */}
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
          Réserver 
        </button>
      </form>
    </div>
    </>
    
  )
}
