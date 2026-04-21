import { useState, useEffect } from "react";
import products from "./products.json";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Блок 1: Заборона прокрутки фону та закриття по Esc
  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedProduct]);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50 p-8 font-sans text-gray-800">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-orange-600 mb-2">
          🧸 Baby Boom Shop
        </h1>
        <p className="text-gray-600">Якісні вживані речі для вашої малечі</p>
      </header>

      {/* СІТКА ТОВАРІВ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => {
              setSelectedProduct(product);
              setCurrentImageIndex(0);
            }}
            className="bg-white rounded-3xl shadow-md overflow-hidden border-2 border-transparent hover:border-orange-300 transition-all cursor-pointer group"
          >
            <div className="h-56 overflow-hidden bg-gray-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold mb-1 truncate">
                {product.name}
              </h3>
              <p className="text-sm text-green-600 font-medium mb-3 uppercase tracking-wider">
                {product.status}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-orange-500">
                  {product.price} грн
                </span>
                <button className="bg-orange-500 text-white px-5 py-2 rounded-2xl font-bold">
                  В кошик
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* МОДАЛЬНЕ ВІКНО */}
      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-3xl font-light text-gray-400 hover:text-gray-600 z-10"
            >
              &times;
            </button>

            <div className="grid md:grid-cols-2 gap-8">
              {/* ГАЛЕРЕЯ */}
              <div className="flex flex-col gap-4">
                <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border">
                  <img
                    src={selectedProduct.images[currentImageIndex]}
                    className="w-full h-full object-contain"
                    alt="product"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {selectedProduct.images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-16 h-16 object-cover rounded-lg cursor-pointer border-2 transition-all 
                        ${currentImageIndex === index ? "border-orange-500" : "border-transparent opacity-60"}`}
                    />
                  ))}
                </div>
              </div>

              {/* ОПИС ТА ЗАМОВЛЕННЯ */}
              <div className="flex flex-col">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
                  {selectedProduct.name}
                </h2>
                <p className="text-green-600 font-bold mb-4">
                  {selectedProduct.status}
                </p>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  {selectedProduct.description}
                </p>
                <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                  <p className="text-3xl font-black text-orange-600 mb-4">
                    {selectedProduct.price} грн
                  </p>
                  <button
                    onClick={() => {
                      const myTelegramNick = "YMykola";

                      const message = encodeURIComponent(
                        `Вітаю! Мене зацікавив товар: ${selectedProduct.name} (Ціна: ${selectedProduct.price} грн)`,
                      );
                      window.open(
                        `https://t.me/${myTelegramNick}?text=${message}`,
                        "_blank",
                      );
                    }}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white text-lg py-4 rounded-xl font-bold shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Написати у Telegram</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
