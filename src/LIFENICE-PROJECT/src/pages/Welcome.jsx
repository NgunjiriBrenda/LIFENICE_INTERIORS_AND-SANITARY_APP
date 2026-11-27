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

      <div className="absolute left-1 top-1 z-10 ">
        <img
          src={lifeniceLogo}
          alt="LifeNice Interiors and Sanitary"
          className="h-24 w-auto object-contain md:h-28"
        />
      </div>

      
<section className="relative z-10 mx-6 max-w-3xl text-center text-white">

  
<div className="mb-10 text-center">
  <p className="mb-4 text-lg font-semibold uppercase tracking-[0.5em] text-white md:text-2xl">
    Welcome to
  </p>

  <h1 className="font-serif font-bold uppercase">
    <span className="block text-7xl leading-none tracking-wide text-[#FACC15] md:text-9xl">
      LifeNice
    </span>

    <span className="mt-4 block text-2xl tracking-[0.15em] text-[#FACC15] md:text-4xl">
      Interiors and Sanitary
    </span>
  </h1>
</div>


  <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
    Beautiful Spaces.
    <span className="block text-[#174A8B]">
      Better Living.
    </span>
  </h2>


  <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-stone-100 md:text-lg">
    Discover thoughtfully selected interior finishes,
    elegant bathroom essentials and beautiful designs
    that transform ordinary spaces into extraordinary
    living experiences.
  </p>


  <Link
    to="/home"
    className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#701F32] px-9 py-4 font-semibold hover:-translate-y-1 hover:bg-[#872363]hover:shadow-xl text-white shadow-xl transition duration-300 hover:bg-[#8A2B42] hover:shadow-2xl">
  
    Explore LifeNice
    <span></span>
  </Link>

</section>

    </main>
  );
}
