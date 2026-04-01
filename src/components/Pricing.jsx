const Pricing = () => {
  return (
    <div className="text-center py-10">
      <h2 className="text-2xl font-bold mb-6">
        Simple, Transparent Pricing
      </h2>

      <div className="flex justify-center gap-6">
        <div className="border p-6 rounded">
          <h3>Starter</h3>
          <p>$0/month</p>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6 rounded">
          <h3>Pro</h3>
          <p>$29/month</p>
        </div>

        <div className="border p-6 rounded">
          <h3>Enterprise</h3>
          <p>$99/month</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;