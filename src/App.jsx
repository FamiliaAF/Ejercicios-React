import LikeButton from "./components/LikeButton";
import AvisoFugaz from "./components/AvisoFugaz";
import Bombilla from "./components/Bombilla";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6 p-6">
      
      <h1 className="text-3xl font-bold text-blue-600">
        Hola mundo 👋
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-sm flex flex-col gap-4">
        <LikeButton />
      </div>

      <div className="bg-blue-100 text-yellow-800 rounded-xl p-4">
        <AvisoFugaz />
      </div>

      <div className="bg-gray-200 rounded-xl p-6">
        <Bombilla />
      </div>

    </div>
  );
};

export default App;
