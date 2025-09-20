"use client";

import NavBar from "@/components/navBar";

export default function Home() {
  return (
    <>
      <NavBar />
      <div className="mt-16 flex justify-center items-center  mx-auto max-w-2xl">
        <h1 className="text-center text-5xl mt-20 font-bold text-foreground">
          Landing page
        </h1>
      </div>
    </>
  );
}

// https://www.youtube.com/watch?v=Jcn44FZYMUQ
