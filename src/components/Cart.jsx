import { useDispatch, useSelector } from "react-redux";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { removeItem } from "../constant/cartSlice";
import { Link } from "react-router";

let img_link =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

let Cart = () => {
  let dispatch = useDispatch();
  let a = useSelector((store) => store.cart.cartList);

  let handleClick = (i) => {
    dispatch(removeItem(i));
  };

  let totalPrice = 0;
  a.map((x) => {
    totalPrice = totalPrice + x.card.info.price / 100;
  });

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen p-10">
      <div className="w-[800px]">
        <h1 className="text-3xl font-bold text-amber-600 mb-6">Your Cart</h1>

        <div className="flex flex-col gap-6">
          {a.map((x) => (
            <div
              key={x.card.info.id}
              className="flex justify-between items-center bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex gap-5">
                <img
                  className="w-[120px] h-[90px] rounded-lg object-cover"
                  src={img_link + x.card.info.imageId}
                />

                <div>
                  <div className="font-semibold text-lg">
                    {x.card.info.name}
                  </div>

                  <div className="flex items-center text-gray-600">
                    <LiaRupeeSignSolid />
                    {x.card.info.price / 100}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleClick(x)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
          <div className="text-xl font-semibold mb-2">Total Amount</div>

          <div className="text-2xl font-bold text-amber-600">
            ₹ {totalPrice}
          </div>

          <Link to="/payment">
            <button className="bg-amber-500 text-white p-[1rem] rounded-lg hover:bg-amber-600">
              Place Order
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
