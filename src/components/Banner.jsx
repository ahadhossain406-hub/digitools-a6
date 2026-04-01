const Banner = () => {
  return (
    <div className="flex items-center justify-between px-10 py-16">
      <div>
        <p className="text-purple-500 mb-2">🔥 #1 Digital Tools Platform</p>
        <h1 className="text-4xl font-bold mb-4">
          Supercharge Your <br /> Digital Workflow
        </h1>
        <p className="text-gray-500 mb-5">
          Access premium AI tools, design assets and more
        </p>

        <div className="flex gap-3">
          <button className="bg-purple-600 text-white px-5 py-2 rounded">
            Explore Products
          </button>
          <button className="border px-5 py-2 rounded">
            View Pricing
          </button>
        </div>
      </div>

      <img src="/hero.png" className="w-80" />
    </div>
  );
};

export default Banner;