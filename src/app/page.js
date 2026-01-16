import { FaArrowDown, FaCalendarAlt } from "react-icons/fa";
import Bulle from "@/component/bulle";

export default function Hero() {
  return (
    <div className="bg-black text-white py-16 px-6 md:px-12 lg:px-24 flex items-center justify-center min-h-screen">
      <div className="max-w-3xl text-center relative">
        <Bulle />
        <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Votre <span className="text-[#71DDAE]">site</span> doit <span className="text-[#71DDAE]">donner envie</span>{" "}
          de rester, pas de{" "}
          <span className="line-through text-black">
            <span className="text-[#71DDAE]">revenir</span> <span className="text-white">en</span>{" "}
            <span className="text-[#71DDAE]">arrière</span>
          </span>
          .
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Design moderne, SEO solide, Suivi complet :<br />
          on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-20 md:gap-4 relative items-center">
          <div className="relative">
            <img
              src="/3_Un_Ptit_Click.png"
              alt="Un p'tit clic"
              className="absolute -left-16 top-1/2 transform translate-y-2"
            />
            <button className="flex flex-row items-center bg-linear-to-r from-[#71DDAE] to-[#2D9F7B] hover:from-[#5EC8A6] hover:to-[#268A6F] text-black font-bold py-3 px-6 rounded-lg transition shadow-lg">
              <FaCalendarAlt className="mr-2" /> Prendre RDV
            </button>
          </div>
          <button className="flex items-center justify-center bg-black hover:bg-gray-700 text-[#71DDAE] font-semibold py-3 px-6 rounded-lg transition shadow-lg border">
            Découvrir nos projets <FaArrowDown className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
}
