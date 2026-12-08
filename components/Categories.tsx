
const categories = [
  {
    id: 1,
    name: "Computadoras",
    description: "Equipos para gaming y productividad",
    icon: "🖥️",
  },
  {
    id: 2,
    name: "Componentes",
    description: "Potencia y rendimiento para tu PC",
    icon: "⚙️",
  },
  {
    id: 3,
    name: "Periféricos",
    description: "Teclados, mouse y auriculares",
    icon: "🎮",
  },
  {
    id: 4,
    name: "Accesorios",
    description: "Todo para completar tu setup",
    icon: "💡",
  },
];

export default function Categories() {
  return (
    <section className="categories-section" id="categorias">
      <div className="section-heading">
        <span>EXPLORA NUESTRA TIENDA</span>
        <h2>CATEGORÍAS PRINCIPALES</h2>
        <p>Encuentra la tecnología que necesitas.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <article className="category-card" key={category.id}>
            <div className="category-icon">{category.icon}</div>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
            <a href="#productos">Explorar categoría →</a>
          </article>
        ))}
      </div>
    </section>
  );
}
