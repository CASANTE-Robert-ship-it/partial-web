
"use client";

const products = [
  {
    id: 1,
    name: "Gaming PC RGB",
    category: "Computadoras",
    price: 8500,
    oldPrice: 9200,
    rating: "4.9",
    badge: "MÁS VENDIDO",
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800",
  },
  {
    id: 2,
    name: "Tarjeta gráfica RTX",
    category: "Componentes",
    price: 4200,
    oldPrice: 4600,
    rating: "4.8",
    badge: "OFERTA",
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800",
  },
  {
    id: 3,
    name: "Teclado mecánico RGB",
    category: "Periféricos",
    price: 450,
    oldPrice: 520,
    rating: "4.7",
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
  },
  {
    id: 4,
    name: "Mouse Gaming Pro",
    category: "Periféricos",
    price: 280,
    oldPrice: null,
    rating: "4.6",
    badge: null,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
  },
  {
    id: 5,
    name: "Auriculares Gamer",
    category: "Accesorios",
    price: 390,
    oldPrice: 450,
    rating: "4.8",
    badge: "OFERTA",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=800",
  },
  {
    id: 6,
    name: "Monitor Gaming",
    category: "Componentes",
    price: 1850,
    oldPrice: null,
    rating: "4.9",
    badge: "NUEVO",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800",
  },
];

export default function Products() {
  return (
    <section className="products-section" id="productos">
      <div className="products-container">
        <div className="products-heading">
          <span className="products-eyebrow">
            SELECCIÓN ESPECIAL
          </span>

          <h2>
            PRODUCTOS <span>DESTACADOS</span>
          </h2>

          <p>
            Tecnología y rendimiento para llevar tu experiencia
            al siguiente nivel.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                {product.badge && (
                  <span className="product-badge">
                    {product.badge}
                  </span>
                )}

                <span className="product-category">
                  {product.category}
                </span>
              </div>

              <div className="product-info">
                <div className="product-rating">
                  <span>★</span> {product.rating}
                </div>

                <h3>{product.name}</h3>

                <div className="product-prices">
                  <strong>
                    Bs {product.price.toLocaleString("es-BO")}
                  </strong>

                  {product.oldPrice && (
                    <del>
                      Bs {product.oldPrice.toLocaleString("es-BO")}
                    </del>
                  )}
                </div>

                <button
                  className="product-button"
                  type="button"
                  onClick={() =>
                    alert(`Seleccionaste: ${product.name}`)
                  }
                >
                  Ver producto <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="products-footer">
          <a href="#categorias">
            Explorar todas las categorías →
          </a>
        </div>
      </div>
    </section>
  );
}
