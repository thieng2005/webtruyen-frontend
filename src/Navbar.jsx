import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>WEBTRUYEN</h1>

      <div>
        <input
          type="text"
          placeholder="Tìm truyện..."
        />
      </div>

      <div>
        <button>Đăng nhập</button>
      </div>
    </nav>
  );
}

export default Navbar;