let About = () => {
  return (
    <div className="min-h-screen flex flex-col items-center pt-[100px] justify-center bg-gray-100 px-6 py-12">
      {/* Hero Heading */}
      <h1 className="text-4xl sm:text-5xl font-bold text-amber-600 mb-6 text-center">
        About Jack Food 🍴
      </h1>

      {/* Mission Statement */}
      <p className="text-gray-600 max-w-[700px] text-center text-lg leading-relaxed mb-10">
        Welcome to <span className="font-semibold text-amber-500">Jack Food</span> — 
        your trusted food ordering companion! Our mission is to make dining effortless, 
        delivering delicious meals quickly and reliably. Whether you’re craving comfort food, 
        exploring new cuisines, or planning a family feast, we’re here to bring happiness 
        with every order.
      </p>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1000px]">
        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">🚀 Fast Delivery</h2>
          <p className="text-gray-500 mt-2">
            Meals reach your doorstep quickly, so you never have to wait too long.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">🍕 Best Quality</h2>
          <p className="text-gray-500 mt-2">
            We partner with trusted kitchens to ensure every dish is fresh and delicious.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">⭐ Top Rated</h2>
          <p className="text-gray-500 mt-2">
            Loved by thousands of happy customers for taste, service, and reliability.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">💡 Easy Experience</h2>
          <p className="text-gray-500 mt-2">
            Browse menus, add items to your cart, and check out in just a few clicks.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">🔒 Secure Payments</h2>
          <p className="text-gray-500 mt-2">
            Safe and transparent transactions with multiple payment options.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-amber-500">📱 Mobile Friendly</h2>
          <p className="text-gray-500 mt-2">
            Order on the go with a seamless mobile experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
