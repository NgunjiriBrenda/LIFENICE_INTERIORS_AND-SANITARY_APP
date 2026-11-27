import { Link } from "react-router-dom";
import lifeniceLogo from "../assets/LifeNice.jpeg";

export default function Welcome() {
  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1733306527499-98213ee61a31?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute left-6 top-6 z-10 rounded-lg bg-white/90 p-2">
        <img
          src={lifeniceLogo}
          alt="LifeNice Interiors and Sanitary"
          className="h-16 w-auto object-contain"
        />
      </div>

      <section className="relative z-10 mx-5 max-w-3xl text-center text-white">
        <p className="mb-10  text-5xl font-semibold uppercase tracking-[0.3em] text-amber-200">
          Welcome to LifeNice Interiors and Sanitary
        </p>

        <h1 className="text-sm font-bold leading-tight md:text-7xl">
          Beautiful Spaces.
          <span className="block text-amber-200">Better Living.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-stone-100 md:text-lg">
          Discover thoughtfully selected interior finishes, elegant bathroom
          essentials and beautiful designs that transform ordinary spaces into
          extraordinary living experiences.
        </p>

        <Link
          to="/home"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#701F32] px-9 py-4 font-semibold text-white shadow-xl transition duration-300 hover:bg-[#8A2B42] hover:shadow-2xl"
        >
          Explore LifeNice
          <span>→</span>
        </Link>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-stone-200">
          Premium Quality · Modern Designs · Beautiful Living
        </p>
      </section>
    </main>
  );
}
