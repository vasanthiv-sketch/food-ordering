import { Link } from "react-router"
function Error() {
    return (
       <div className="flex flex-col items-center justify-center h-[100vh] bg-gray-100">

      <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>

      <p className="text-xl mb-6">Oops! Page not found</p>

      <Link
        to="/"
        className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition"
      >
        Go Home
      </Link>

    </div>
  );
}


export default Error