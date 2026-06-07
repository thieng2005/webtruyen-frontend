import { useEffect, useState } from "react";
import api from "./api";
import ComicCard from "./comicCard";

function Home() {
  const [comics, setComics] = useState([]);

  useEffect(() => {
    loadComics();
  }, []);

  // Lấy danh sách truyện từ backend
  const loadComics = async () => {
    try {
      const response = await api.get("/comics");

      setComics(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h2>Truyện mới cập nhật</h2>

      <div className="comic-grid">
        {comics.map((comic) => (
          <ComicCard
            key={comic.id}
            comic={comic}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;