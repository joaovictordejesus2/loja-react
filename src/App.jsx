//João Victor de Jesus Augusto PD015
// Importa os componentes do React Router 
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importa o Provider do contexto do carrinho para compartilhar o estado global do carrinho
import { CartProvider } from "./context/CartContext";

// Importa as páginas principais da aplicação
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

// Importa o componente de cabeçalho que aparece em todas as páginas
import Header from "./components/Header";

// Componente principal da aplicação
function App() {
  return (
    // CartProvider envolve toda a aplicação para que qualquer componente
    // possa acessar o estado do carrinho (adicionar, remover, etc)
    <CartProvider>
      {/* BrowserRouter habilita o sistema de rotas no React */}
      <BrowserRouter>

        {/* Header aparece em todas as páginas */}
        <Header />

        {/* Routes contém todas as rotas da aplicação */}
        <Routes>
          {/* Página inicial com a listagem de produtos */}
          <Route path="/" element={<Home />} />

          {/* Página de detalhes do produto */}
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Página do carrinho de compras */}
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

// Exporta o componente App para ser usado no main e no index
export default App;
