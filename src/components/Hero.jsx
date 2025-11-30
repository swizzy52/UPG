import { FiGrid, FiSettings, FiCpu } from "react-icons/fi";
import { useRef } from "react";
import ExampleCarouselImage from "../components/img/first.png";
import CarouselImage from "../components/img/m.png";
import Image from "../components/img/k.png";
import "./index.css";

export default function Hero() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: -window.innerWidth,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: window.innerWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="flex items-center gap-8 text-[15px] font-medium px-4 py-3 bg-white z-50 relative">
        <button className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-sm">
          <FiGrid size={18} />
          <span>Каталог</span>
        </button>

        <button className="flex items-center gap-2 text-gray-800 hover:text-pink-500">
          <FiSettings size={18} />
          <span>Конфигуратор</span>
        </button>

        <button className="flex items-center gap-2 text-gray-800 hover:text-pink-500">
          <FiCpu size={18} />
          <span>Купить компьютер</span>
        </button>

        <button className="relative text-gray-800 hover:text-pink-600 group">
          Новинки
          <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-pink-500 transition-all group-hover:w-full"></span>
        </button>

        <button className="relative text-gray-800 hover:text-pink-600 group">
          HyperX
          <span className="absolute left-0 bottom-[-3px] w-full h-[2px] bg-pink-500"></span>
        </button>

        <button className="relative text-gray-800 hover:text-pink-600 group">
          Все бренды
          <span className="absolute left-0 bottom-[-3px] w-full h-[2px] bg-pink-500"></span>
        </button>
      </nav>

      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="w-full h-screen flex overflow-x-scroll snap-x snap-mandatory no-scrollbar"
      >
        {/* Slide 1 */}
        <section className="snap-start w-screen h-screen flex-shrink-0">
          <img
            src={CarouselImage}
            className="w-100 h-100 object-cover"
            alt="slide 1"
          />
        </section>

        {/* Slide 2 */}
        <section className="snap-start w-screen h-screen flex-shrink-0">
          <img
            src={ExampleCarouselImage}
            className="w-100 h-30 object-cover"
            alt="slide 2"
          />
        </section>

        <section className="snap-start w-screen h-screen flex-shrink-0">
          <img
            src={Image}
            className="w-100 h-100 object-cover"
            alt="slide 3"
          />
        </section>
      </div>

      {/* Arrows */}
<div className="float-right -mt-60 bottom-8 right-8 flex gap-4">
  <button
    onClick={scrollLeft}
    className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg border border-gray-200 hover:scale-105"
  >
    <span className="text-gray-700 text-xl font-bold">←</span>
  </button>

  <button
    onClick={scrollRight}
    className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-all shadow-lg hover:scale-105"
  >
    <span className="text-white text-xl font-bold bg-pink-500 z-50 w-12 h-12 rounded-full justify-center flex items-center">→</span>
  </button>
</div>
    </>
  );
}
