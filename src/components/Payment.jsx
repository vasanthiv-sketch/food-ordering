import { Link } from "react-router";
let Payment = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-[3rem] rounded-xl shadow-xl text-center flex flex-col gap-[1rem] w-[400px]">
        <div className="text-4xl">🎉</div>

        <div className="text-2xl font-bold text-green-600">
          Order Placed Successfully
        </div>

        <div className="text-gray-600">
          Payment integration is not available yet.
        </div>

        <div className="text-gray-600">
          Your delicious food will arrive soon!
        </div>

        <Link
          to="/"
          className="mt-[1rem] bg-amber-500 text-white py-[0.6rem] rounded-lg hover:bg-amber-600"
        >
          Go To Home
        </Link>
      </div>
    </div>
  );
};

export default Payment;
