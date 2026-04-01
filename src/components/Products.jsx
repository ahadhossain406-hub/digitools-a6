const Products = ({ products, addToCart }) => {
  return (
    <div className="px-10 py-10">
      <h2 className="text-2xl font-bold text-center mb-6">
        Premium Digital Tools
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map(p => (
          <div key={p.id} className="border rounded-xl p-5 shadow">
            <h3 className="font-bold text-lg">{p.icon} {p.name}</h3>
            <p className="text-gray-500">{p.description}</p>

            <p className="mt-2 font-semibold">
              ${p.price} / {p.period}
            </p>

            <ul className="my-3 text-sm">
              {p.features.map((f, i) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>

            <button
              onClick={() => addToCart(p)}
              className="w-full bg-purple-600 text-white py-2 rounded"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;