import { RestaurentData } from "../assets/RestaurentData.jsx";
import { useState } from "react";
import Card from "./Card";
import bg from '../assets/jack.jpg'

function Body() {
  const [data, setData] = useState(
    RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
  );

  const [Ddata] = useState(
    RestaurentData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
  );

  function handleSearch(e) {
    const searchText = e.target.value;
    const result = Ddata.filter((element) =>
      element.info.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setData(result);
  }

  return (
    <div className="body pt-[100px]  px-4 sm:px-8 bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <div className="relative w-full h-[200px] sm:h-[300px]  bg-[url('https://getwallpapers.com/wallpaper/full/2/9/7/494243.jpg')] bg-cover bg-center rounded-xl shahttps://getwallpapers.com/wallpaper/full/2/9/7/494243.jpgdow-md">
      
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
        
          <h1 className="text-white text-2xl sm:text-4xl font-bold text-center">
            Find Your Favorite <br/>Restaurant
          </h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-6 mb-8 flex flex-col sm:flex-row justify-center gap-4">
        <input
          type="text"
          id="searchInput"
          className="border border-orange-400 px-4 py-2 rounded-full w-full sm:w-[300px] shadow-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          onChange={handleSearch}
          placeholder="Search Restaurants..."
        />

        <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition w-full sm:w-auto">
          Search
        </button>
      </div>

      {/* Restaurant Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((x) => (
          <Card key={x.info.id} val={x} />
        ))}
      </div>
    </div>
  );
}

export default Body;
