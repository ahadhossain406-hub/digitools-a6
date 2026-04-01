const Cart = ({ cart, remove, checkout }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="px-10 py-10">
      <h2 className="text-2xl font-bold text-center mb-5">
        Your Cart
      </h2>

      {cart.length === 0 ? (
        <p className="text-center">Cart is empty</p>
      ) : (
        <div className="max-w-xl mx-auto border p-5 rounded">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.icon} {item.name}</span>
              <button onClick={() => remove(item.id)} className="text-red-500">
                Remove
              </button>
            </div>
          ))}

          <h3 className="mt-4 font-bold">Total: ${total}</h3>

          <button
            onClick={checkout}
            className="w-full bg-purple-600 text-white py-2 mt-3 rounded"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;