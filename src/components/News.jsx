import React from "react";

export default function App() {
  const products = [
    { id: 1, name: "Cena: Brateck LDT69-C022 Black", p: "Цена:", price: 120, img: "https://files.ox-sys.com/cache/500x_/image/1c/8e/12/1c8e126fd68aa284aaca5f8e12409cea6549a208aa1c71ca64543ed832291b8d.png" },
    { id: 2, name: "Dark Project ALU87 Daylight",p: "Цена:", price: 95, img: "https://files.ox-sys.com/cache/500x_/image/87/a1/cb/87a1cb93ee5eea5438ad974985e583c450d0b8ac409177003f026c8e71e61dbd.webp" },
    { id: 3, name: "Dark Project ALU87 Midnight",p: "Цена:", price: 220, img: "https://files.ox-sys.com/cache/500x_/image/d4/e9/01/d4e9013a0ef1171f4cbbd23369406a9d802f1220a578fd05030edff8a698f560.webp" },
    { id: 4, name: "Dark Project KD68 Sunrise",p: "Цена:", price: 150, img: "https://files.ox-sys.com/cache/500x_/image/a2/a5/3a/a2a53a84ee72294f558f6a472b2e00c6645dda9f76614757611e77051c0ee868.webp" },
    { id: 5, name: "GravaStar Mercury M2 Wireless Stealth Black",p: "Цена:", price: 80, img: "https://files.ox-sys.com/cache/500x_/image/5e/d5/b4/5ed5b47030c7673b5be5533e97a98c59992f9e6308917104d7a28a9f769bf736.png" },
    { id: 6, name: "GravaStar Mercury V75 Pro Cyberpunk", p: "Цена:",price: 170, img: "https://files.ox-sys.com/cache/500x_/image/fc/d5/52/fcd55288bc3e10f2f954a31263e2310d929b6f525eeb5ecf604615071173c428.webp" },
  ];

  const product = [
{
id: 3,
name: "GravStar Mercury K1 Lite Transparent Black",
price: "907 500 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/8c/e0/0e/8ce00e6ff73b5f0646cf41eaafb537bd6d1ad6e86dce244cbdb83790e3a8f41b.webp",
tag: "GravStar"
},
{
id: 4,
name: "GravStar Mercury MX Structure Linear Switch Pro",
price: "1 694 000 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/0c/98/c9/0c98c9b7fc2f9c9dad282cc7bd05752f4e18d627c7bb79854a1c909d1465c6a5.png",
tag: "GravStar"
},
{
id: 5,
name: "GravStar Mercury V75 Pro Special Edition Neon Graffiti",
price: "2 420 000 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/30/21/e8/3021e8d0ff3a79129d7c94b39b5b714a09ea2fe99d667a0390e253d2f42b27cd.webp",
tag: "GravStar"
},
{
id: 6,
name: "GravStar Mercury X Pro Magnesium Alloy G5X PRO Black",
price: "1 391 500 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/7e/ae/df/7eaedf6d869d3a20cbfe0c02947482db69bf1bb5be3543930b9580798bdf4921.webp",
tag: "GravStar"
},
{
id: 7,
name: "GravStar Mercury X Pro Magnesium Alloy G5X PRO Gray",
price: "1 391 500 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/38/e5/2e/38e52ed71b450b47dc895007399944d5f0b915f2ff841f60907c22692c4f8d10.webp",
tag: "GravStar"
},
{
id: 8,
name: "Keychron V1 Wired Gateron G Pro Red RGB",
price: "968 000 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/9f/0c/9e/9f0c9eda13762ed97009c20882dcf68c686454518d82f9fe94692f9c625db263.png",
tag: "Keychron"
},
{
id: 9,
name: "MSI MAG 274F 27'' 200Hz Rapid IPS",
price: "2 340 250 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/a7/f4/83/a7f4833f468d6cc909eebffbb08946766bb56743e77b842376aced2b1fd7b901.webp",
tag: "MSI"
},
{
id: 10,
name: "MSI MAG 325CV 24.5'' 300Hz Rapid IPS",
price: "2 500 000 UZS",
img: "https://files.ox-sys.com/cache/500x_/image/1f/7f/c6/1f7fc613b25d1282eee16637dc0fd3f8d4e02ca51cf37aaef39118ee5daa366f.png",
tag: "MSI"
}
];

  return (
    <>
    <div className="">
      <h1 className=" font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-2xl p-4 shadow-md hover:shadow-xl transition"
          >
            <img
              src={p.img}
              alt={p.name}
              className="rounded-xl mb-4"
            />
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <br />
            <h2 className="text-xl font-semibold">{p.p}</h2>
            <p className="text-pink-600 font-bold text-lg">${p.price}</p>
            <button className="mt-3 bg-pink-500 text-white w-full py-2 rounded-xl font-medium hover:bg-pink-600 transition">
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>

    <div className="w-full py-10 px-6">
<h2 className="text-3xl font-bold mb-8">ЛУЧШИЕ ПРЕДЛОЖЕНИЯ</h2>


<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
{product.map((product) => (
<div
key={product.id}
className="border rounded-2xl p-4 shadow-md hover:shadow-lg transition-all bg-white"
>
<div className="w-full h-48 flex items-center justify-center overflow-hidden rounded-xl mb-4 bg-gray-100">
<img src={product.img} alt={product.name} className="object-contain w-full h-full" />
</div>


<h3 className="text-lg font-semibold mb-1">{product.name}</h3>


<span className="inline-block bg-pink-500 text-white text-xs px-3 py-1 rounded-full mb-2">
{product.tag}
</span>


<p className="text-sm text-gray-500 mb-1">Цена:</p>
<p className="text-xl font-bold text-gray-900 mb-4">{product.price}</p>


<button className="w-full py-2 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 transition-all">
В корзину
</button>
</div>
))}
</div>
</div>
</>
  );
}
