import { Link } from "react-router";

const Navbar = () => {
  return (
    <header className="w-full bg-[#0f171e] px-8 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-[#00a8e1] tracking-wide">
        MovieVerse
      </h1>
      {/* Nav Actions */}
      <div className="flex gap-6 items-center">
        <Link
          to="/login"
          className="text-white font-medium hover:text-[#00a8e1] transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="bg-[#00a8e1] text-black font-semibold px-4 py-2 rounded hover:bg-[#1fb6ff] transition"
        >
          Sign Up
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
