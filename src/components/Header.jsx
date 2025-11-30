import React, { useState } from "react";
import logo from "../components/img/main.png";

function Header() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  // TEST DATA (xohlasang API dan ham qildirib beraman)
  const products = [
    { id: 1, name: "Игровая клавиатура RGB" },
    { id: 2, name: "Игровая мышка Logitech" },
    { id: 3, name: "Наушники HyperX" },
    { id: 4, name: "Монитор Samsung 27\"" },
    { id: 5, name: "Микрофон Blue Yeti" },
    { id: 6, name: "Коврик для мыши XXL" },
  ];

  const filtered = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full border-b bg-white relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LEFT: Logo + Search */}
        <div className="flex items-center gap-6">
          <img src={logo} alt="logo" className="w-40" />

          {/* Search Bar */}
          <div className="relative w-96">
            <div className="flex items-center border border-gray-300 rounded px-4 py-2 bg-white">
              <input
                type="text"
                placeholder="Поиск товаров..."
                value={query}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 200)}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
              />

              {/* Search icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="gray"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.65 4.65a7.5 7.5 0 0011.99 11.99z"
                />
              </svg>
            </div>

            {/* SMART SEARCH DROPDOWN */}
            {query.length > 0 && focused && (
              <div className="absolute mt-1 w-full bg-white border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">

                {filtered.length > 0 ? (
                  filtered.map((item) => (
                    <div
                      key={item.id}
                      className="px-4 py-2 hover:bg-pink-50 cursor-pointer flex items-center justify-between"
                      onClick={() => console.log("Selected:", item.name)}
                    >
                      <span className="text-gray-700">{item.name}</span>
                      <span className="text-pink-500 text-sm">Перейти →</span>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-gray-500">Ничего не найдено</div>
                )}

              </div>
            )}
          </div>
        </div>

        {/* RIGHT MENU SAME AS BEFORE */}
        <div className="flex items-center gap-8 text-sm">
          <div className="flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M12 6v12m-5-7h10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>UZS/USD</span>
          </div>

          <div className="relative flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M4 6h4v12H4zM10 10h4v8h-4zM16 4h4v14h-4z" />
            </svg>

            <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              0
            </span>

            <span>Сравнение</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M12 21s-6-4.5-6-10a6 6 0 1112 0c0 5.5-6 10-6 10z" />
            </svg>
            <span>Избранное</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M3 3h2l3 12h11l3-8H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Корзина</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M4 4h16v12H5l-1 4V4z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Контакты</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
            </svg>
            <span>Тема</span>
          </div>

          <div className="p-2 border rounded cursor-pointer">
            <svg className="w-6 h-6" fill="none" stroke="black" strokeWidth={1.5} viewBox="0 0 24 24">
              <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
              <path d="M4 20c0-4 4-7 8-7s8 3 8 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
