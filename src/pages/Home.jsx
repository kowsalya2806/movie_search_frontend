import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-[#0f171e]">
      {/* Background Image */}
      <img
        src="https://i.pinimg.com/1200x/3b/88/8a/3b888ae33caddd009ea0262a6dace304.jpg"
        alt="Movies Background"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* Prime Dark Overlay */}
      <div className="absolute inset-0 bg-[#0f171e]/80"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Welcome to <span className="text-[#00a8e1]">MovieVerse</span>
        </h1>

        <p className="text-gray-300 max-w-xl text-lg mb-10 leading-relaxed">
          Discover movies, explore genres, and enjoy a premium cinematic
          experience inspired by Prime Video.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-[#00a8e1] hover:bg-[#1fb6ff] text-black font-semibold px-10 py-4 rounded text-lg transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Home;
