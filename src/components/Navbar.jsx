const Navbar = ({ cartCount }) => {
  return (
    <div className="flex justify-between items-center px-10 py-4 shadow">
      <h1 className="text-2xl font-bold text-purple-600">DigiTools</h1>

      <ul className="flex gap-6 text-gray-600">
        <li>Products</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Testimonials</li>
      </ul>

      <div className="flex gap-4 items-center">
        <span>Cart ({cartCount})</span>
        <button className="bg-purple-600 text-white px-4 py-1 rounded">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Navbar;