function ComicCard({ comic }) {
  return (
    <div className="comic-card">
      <img
        src={comic.cover_image}
        alt={comic.title}
      />

      <h3>{comic.title}</h3>

      <p>{comic.description}</p>
    </div>
  );
}

export default ComicCard;