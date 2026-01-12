import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg font-semibold">
        Likes: <span className="text-blue-600">{likes}</span>
      </p>

      <div className="flex gap-3">
        <button
         onClick={() => setLikes(likes + 1)}
         className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
         Me gusta 👍
        </button>

        <button
         onClick={() => likes > 0 && setLikes(likes - 1)}
         className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
         No me gusta 👎
        </button>
      </div>
    </div>
  );
}

export default LikeButton;
