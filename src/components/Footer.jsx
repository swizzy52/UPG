import React from "react";

export default function CompanySection() {
  return (
    <>
    <div className="w-full bg-white text-black">
      {/* --- COMPANY SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-xl font-bold mb-6">О КОМПАНИИ</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* IMAGE */}
          <img
            src="https://files.ox-sys.com/cache/original/image/36/94/94/3694947a86fda51618fea2564bd2a93232511cd2b749880349a06870cdf80e87.jpg"
            alt="Company Team"
            className="rounded-lg shadow-lg"
          />

          {/* TEXT */}
          <div>
            <p className="text-sm leading-relaxed mb-4">
              С 2009 года мы продаем компьютерную технику в Узбекистане. Мы —
              официальный партнёр крупнейших мировых производителей. Наша цель —
              предоставить клиентам лучшие технологии по выгодной цене.
            </p>

            <button className="mt-4 px-6 py-2 bg-pink-600 text-white rounded hover:bg-pink-700 transition">
              Узнать больше
            </button>
          </div>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 mt-12 gap-4 text-center">
          {[
            "Лидер на игровом рынке",
            "Более 500 сохраненных клиентов",
            "Продано 30+ игровых брендов",
            "Тысячи товаров на выбор",
            "Обслуживание 60+ крупных клубов",
            "10+ лет опыта работы"
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              <p className="text-sm">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SUPPORT SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-xl font-bold mb-6">ПОДДЕРЖКА</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Способ оплаты", subtitle: "Все об оплате покупок" },
            { title: "FAQ", subtitle: "Часто задаваемые вопросы" },
            { title: "Доставка", subtitle: "Информация о доставке" }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 bg-gray-100 rounded-lg hover:bg-gray-200 transition cursor-pointer"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- REVIEWS SECTION --- */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-xl font-bold mb-6">ОТЗЫВЫ КЛИЕНТОВ</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-gray-100 rounded-lg text-center">
            <p className="text-4xl font-bold">95%</p>
            <p className="text-sm mt-2">Общий рейтинг</p>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg text-center">
            <p className="font-semibold">Yandex.uz</p>
            <a href="#" className="text-pink-600 text-sm">
              Оставить отзыв →
            </a>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg text-center">
            <p className="text-pink-600 text-xl">★★★★★</p>
            <p className="text-sm">95% покупателей купили бы здесь снова</p>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg text-center">
            <p className="text-2xl font-bold">500+</p>
            <p className="text-sm">Положительных отзывов за весь период работы</p>
          </div>
        </div>
      </section>
    </div>

    <footer className="w-full bg-white border-t border-pink-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-5 gap-10">

        {/* LOGO */}
        <div>
          <img
            src="https://files.ox-sys.com/cache/original/image/36/84/a9/3684a9ad652f32fe908029134f13453dc3cf25b2de6381db2142fb463e0858ac.png"
            alt="Upgrade Logo"
            className="w-40 mb-4"
          />
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="font-semibold mb-3">Компания</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li><a href="#">Контакты</a></li>
            <li><a href="#">О нас</a></li>
            <li><a href="#">Почему мы?</a></li>
            <li><a href="#">Публичная оферта</a></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="font-semibold mb-3">Услуги</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li><a href="#">Апгрейд</a></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="font-semibold mb-3">Поддержка</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li><a href="#">Доставка</a></li>
            <li><a href="#">Способ оплаты</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>

        {/* CONTACTS */}
        <div className="text-sm text-gray-700">
          <h3 className="font-semibold mb-3">📞 Телефоны</h3>
          <p>+998 (99) 124-24-24</p>
          <p className="mb-3">+998 (97) 124-24-24</p>

          <h3 className="font-semibold mb-3">📍 Адреса</h3>
          <p>г. Ташкент, ул. Навои 37</p>
          <p className="mb-3">г. Ташкент, ТРЦ Малика, Магазин 24</p>

          <h3 className="font-semibold mb-2">🕒 Режим работы</h3>
          <p>Ежедневно с 10:00 до 20:00</p>
        </div>
      </div>

      {/* SOCIAL BAR */}
      <div className="w-full border-t border-pink-300 mt-6">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-5 gap-6 text-sm">

          {/* Instagram */}
          <div className="flex items-center gap-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" className="w-6" />
            <div>
              <p className="font-semibold">Instagram</p>
              <p className="text-gray-600">187 тыс. подписчиков</p>
            </div>
          </div>

          {/* YouTube */}
          <div className="flex items-center gap-2">
            <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" className="w-6" />
            <div>
              <p className="font-semibold">Youtube</p>
              <p className="text-gray-600">121 тыс. подписчиков</p>
            </div>
          </div>

          {/* Telegram */}
          <div className="flex items-center gap-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111646.png" className="w-6" />
            <div>
              <p className="font-semibold">Telegram</p>
              <p className="text-gray-600">23.4 тыс. подписчиков</p>
            </div>
          </div>

          {/* TikTok */}
          <div className="flex items-center gap-2">
            <img src="https://cdn-icons-png.flaticon.com/512/3046/3046123.png" className="w-6" />
            <div>
              <p className="font-semibold">TikTok</p>
              <p className="text-gray-600">30 тыс. подписчиков</p>
            </div>
          </div>

        </div>
      </div>
    </footer>
    </>
  );
}
