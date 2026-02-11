//João Victor de Jesus Augusto PD015
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  return (
    <>
      {/* Banner com a animação de entrada */}
      <div className="top-banner fade-in">
        <img src="/src/assets/loja-react.png" alt="Banner da loja" />
      </div>

      <header>
        <div className="container">
          <h1>Loja Desenvolve</h1>
        {/* Todos os ícones foram colocados como emojis na frente das palavras */}
          <nav style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link to="/" className="btn btn-primary">
              🏠 Home
            </Link>

            <Link to="/cart" className="btn btn-primary">
              🛒 Carrinho
            </Link>

            <button
              className="btn btn-primary"
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀️​ Light Mode" : "🌕 Dark Mode"}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
