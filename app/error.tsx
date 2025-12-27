"use client";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export default function error() {
  return (
    <>
      <Navbar />
      <div className="flex justify-center py-10">
        <div className="flex flex-col gap-8 justify-center items-center">
          <h1 className="text-red-400 md:text-5xl text-3xl">حدث خطأ ما!</h1>
        </div>
      </div>
      <Footer />
    </>
  );
}
