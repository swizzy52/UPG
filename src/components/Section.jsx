import React from "react";

const categories = [
  { id: 1, name: "Клавиатуры", img: "https://files.ox-sys.com/cache/original/image/d3/23/48/d32348b36c863e6fbcec18f69f0d2274d898db0eceda1675e89fd0ed08b7db0c.png" },
  { id: 2, name: "Мышки", img: "https://files.ox-sys.com/cache/original/image/d3/dd/68/d3dd6827ae0f9d8999e0573816c14d875a57220be0a7e4d85cc5c6fba3a5c428.png" },
  { id: 3, name: "Микрофоны", img: "https://files.ox-sys.com/cache/original/image/96/07/95/96079505d678680959dc0583173ee6aec88d410293eceeac98f3d586b263bab3.png" },
  { id: 4, name: "Наушники", img: "https://files.ox-sys.com/cache/original/image/ce/7a/d3/ce7ad3f5d18ab3247d08fcb5d54c6f0f4fcf1d2fb358cd58e7645a051f18b527.png" },
  { id: 5, name: "Мониторы", img: "https://files.ox-sys.com/cache/original/image/7e/0a/e5/7e0ae5bd85f152a83a95341d111b6fe0e3b6e2153059db0eefc9e8a30c8871ca.png" },
  { id: 6, name: "Кронштейны", img: "https://files.ox-sys.com/cache/original/image/be/17/38/be1738133cab1f5a7f60d6aedbdb67e08f5315c4c613d83e742fd3b25b9a7553.png" },
  { id: 7, name: "Колонки", img: "https://files.ox-sys.com/cache/original/image/2e/bf/fa/2ebffa53825ced446e5868fc9f51accfb1b41c77b0ebbfb5799ef620b33d741e.png" },
  { id: 8, name: "Коврики", img: "https://files.ox-sys.com/cache/original/image/44/d4/91/44d4917eb0aae08938709e5201034f2cf8046f9b9d3f105c0accc763d8a0dcd6.png" }
];

export default function ConfiguratorSection() {
  return (
    <div className="w-full px-6 py-10">
      {/* CONFIGURATOR */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20">
        <div>
          <h2 className="text-3xl font-bold mb-4">КОНФИГУРАТОР</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Конфигуратор системного блока UPGrade поможет подобрать комплектацию ПК и проверить
            комплектующие на совместимость. Выбирайте, сравнивайте характеристики, заказывайте
            дополнительные опции для создания конфигурации своей мечты!
          </p>

          <button className="px-6 py-3 bg-pink-600 text-white font-semibold rounded-xl hover:bg-pink-700 transition-all flex items-center gap-2">
            Подобрать ПК →
          </button>
        </div>

        <div className="flex justify-center">
          <img
            src="https://files.ox-sys.com/cache/original/image/c0/c7/eb/c0c7eb9642f27583a30c1699c0366c28fb50e748ff93266aac8ae79c7099af04.png"
            alt="PC"
            className="w-[420px] object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* COMPONENTS */}
      <h2 className="text-3xl font-bold mb-6">КОМПЛЕКТУЮЩИЕ</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-6 bg-white shadow-md hover:shadow-lg transition-all flex flex-col items-center gap-4"
          >
            <img src={item.img} alt={item.name} className="w-40 h-34 " />
            <p className="font-medium text-gray-800">{item.name} →</p>
          </div>
        ))}
      </div>
    </div>
  );
}
