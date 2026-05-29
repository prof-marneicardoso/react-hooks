export default function ProductCard({ product }) {
  const {
    name,
    description,
    price,
    oldPrice,
    discount,
    tag,
    image,
    sizes,
    colors,
    isNew,
    inStock,
  } = product;

  const sizeList = sizes ? sizes.split(",") : [];
  const colorList = colors ? colors.split(",") : [];

  const formatPrice = (value) =>
    value?.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className={`product-card ${!inStock ? "out-of-stock" : ""}`}>

      {/* Imagem */}
      <div className="card-image-wrap">
        <img src={image} alt={name} loading="lazy" />

        {tag && <span className="badge-tag">{tag}</span>}
        {isNew && <span className="badge-new">Novo</span>}

        {!inStock && (
          <div className="overlay-stock">
            <span>Fora de estoque</span>
          </div>
        )}
      </div>

      {/* Corpo */}
      <div className="card-body">
        <h3 className="card-name">{name}</h3>
        <p className="card-description">{description}</p>

        {/* Tamanhos */}
        {sizeList.length > 0 && (
          <div className="card-sizes">
            {sizeList.map((size) => (
              <span key={size} className="size-chip">{size}</span>
            ))}
          </div>
        )}

        {/* Cores */}
        {colorList.length > 0 && (
          <p className="card-colors">
            {colorList.join(" · ")}
          </p>
        )}

        {/* Rodapé: preço + botão */}
        <div className="card-footer">
          <div className="price-block">
            {oldPrice && (
              <span className="old-price">{formatPrice(oldPrice)}</span>
            )}
            <div className="price-row">
              <span className="price">{formatPrice(price)}</span>
              {discount && (
                <span className="badge-discount">−{discount}%</span>
              )}
            </div>
          </div>

          <button
            className="btn-cart"
            disabled={!inStock}
            aria-label="Adicionar ao carrinho"
          >
            🛍
          </button>
        </div>
      </div>

    </div>
  );
}