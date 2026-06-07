import React from 'react'

const App = () => {
  const products = [
  {
    id: 1,
    name: "Nike Air Force 1 '07 (white/black)",
    price: "$89.99",
    desc: "I lost left shoe, don't need this one anymore. Please buy it.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    card: "#60a5fa",
    btn: "#facc15",
  },
  {
    id: 2,
    name: "Adidas Stan Smith (white/green)",
    price: "$74.99",
    desc: "Classic tennis shoe, barely worn. Great condition, no scuffs.",
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
    card: "#c084fc",
    btn: "#34d399",
  },
  {
    id: 3,
    name: "Puma Suede Classic (navy/white)",
    price: "$64.99",
    desc: "Vintage style suede sneaker. Perfect for casual everyday wear.",
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&q=80",
    card: "#f472b6",
    btn: "#facc15",
  },
  {
    id: 4,
    name: "New Balance 574 (grey/navy)",
    price: "$99.99",
    desc: "Heritage runner with premium suede and mesh upper. Size 42.",
    img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80",
    card: "#4ade80",
    btn: "#60a5fa",
  },
  {
    id: 5,
    name: "Converse Chuck 70 (black/white)",
    price: "$79.99",
    desc: "High-top canvas sneaker. Worn twice, selling because too big.",
    img: "https://www.converse.com/dw/image/v2/BCZC_PRD/on/demandware.static/-/Sites-cnv-master-catalog/default/dwf8aa7b7b/images/d_08/162058C_D_08X1.jpg?sw=406&strip=false",
    card: "#fb923c",
    btn: "#34d399",
  },
  {
    id: 6,
    name: "Vans Old Skool (black/white)",
    price: "$59.99",
    desc: "Iconic skate shoe with signature side stripe. Excellent condition.",
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80",
    card: "#a3e635",
    btn: "#f472b6",
  },
];
  return (
    <>
<div className="min-h-screen p-6" style={{ background: "linear-gradient(154.48deg, #2A5AF7 4.61%, #AB229B 78.86%)" }}>
  <h1 className="text-white text-4xl font-bold mb-6">Products</h1>
  <div className="grid grid-cols-3 gap-6">
    {products.map((p) => (
      <div
        key={p.id}
        className="flex flex-col gap-3 p-4 rounded-2xl border-t-2 border-l-2 border-r-2 border-b-[8px] border-black"
        style={{
          width: "400px",
          height: "560px",
          background: p.card,
          boxShadow: "16px 16px 16px 0px #00000040",
        }}
      >
        <div className="bg-white rounded-xl p-3 relative">
          <button className="absolute top-2 right-2 bg-transparent border-none cursor-pointer text-2xl">♡</button>
          <img src={p.img} alt={p.name} className="w-full h-48 object-contain" />
        </div>
        <p className="font-bold text-sm m-0">{p.name}</p>
        <p className="font-bold text-base m-0">{p.price}</p>
        <p className="text-xs m-0">{p.desc}</p>
        <button
          className="rounded-full py-3 font-bold text-base cursor-pointer flex items-center justify-center gap-2 mt-auto border-t-2 border-l-2 border-r-2 border-b-[8px] border-black"
          style={{ background: p.btn }}
        >
          🛒 Add to cart
        </button>
      </div>
    ))}
  </div>
</div>
    </>
  )
}

export default App