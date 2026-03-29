import { Link } from "react-router";
//Probs - pass value from one component to another
let img_link =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

function Card(i) {
  return (
    <Link
  to={i.val.info.id}
  className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
>
  <img
    className="w-full h-[160px] object-cover"
    src={img_link + i.val.info.cloudinaryImageId}
  />

  <div className="p-3 text-left">

    <div className="font-semibold text-lg">
      {i.val.info.name}
    </div>

    <div className="text-gray-500 text-sm">
      {i.val.info.areaName}
    </div>

    <div className="flex justify-between mt-2 text-sm">

      <span className="bg-green-500 text-white px-2 py-1 rounded">
        ⭐ {i.val.info.avgRating}
      </span>

      <span className="text-gray-600">
        {i.val.info.costForTwo}
      </span>

    </div>

  </div>
</Link>
  );
}

export default Card;
