import { useEffect, useState } from "react";
import ProductCard from "./Components/ProductCard";

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  const link = "https://696b7b27624d7ddccaa15948.mockapi.io/api/products";

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(link);
      const dados = await response.json();
      setProdutos(dados);
      setLoading(false);
    }

    fetchData();
  }, []);

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <main>
      <h2>Lista de Produtos</h2>

      <div className="products-grid">
        {produtos.map((produto) => (
          <ProductCard key={produto.id} product={produto} />
        ))}
      </div>
    </main>
  );
}



/*
export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  // const link = "https://jsonplaceholder.typicode.com/users";
  const link = "https://696b7b27624d7ddccaa15948.mockapi.io/api/products";

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(link);
      const dados = await response.json();
      setUsuarios(dados);
      setLoading(false);
    }

    fetchData();
  }, []); // Executa apenas uma vez, após o primeiro render

  if (loading) {
    return <h1>Carregando...</h1>;
  }

  return (
    <div>
      <h2>Lista de Produtos</h2>

      <ul>
        {usuarios.map(user => (
          // <li key={user.id}>{user.name}</li>
          <li key={user.id}>
            <b>Produto</b>: {user.name}<br />
            <b>Descrição</b>: {user.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
*/


// import { useState } from "react";

// export default function App() {
//   const [isVisivel, setIsVisivel] = useState(false);

//   const toogleVisibilidade = () => {
//     setIsVisivel(!isVisivel);
//   };

//   return(
//     <div>
//       <button onClick={toogleVisibilidade}>
//         {isVisivel ? "Esconder" : "Mostrar"} mensagem
//       </button>
//       {isVisivel && <p>Esta é a mensagem</p>}
//     </div>
//   );
// }
