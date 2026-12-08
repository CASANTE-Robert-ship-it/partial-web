
const features = [
  {
    icon: "🚀",
    title: "Envíos rápidos",
    description: "Recibe tus productos de forma segura y puntual.",
  },
  {
    icon: "🛡️",
    title: "Compra segura",
    description: "Protegemos tus compras y tus datos personales.",
  },
  {
    icon: "🎧",
    title: "Soporte técnico",
    description: "Te ayudamos a elegir los mejores componentes.",
  },
  {
    icon: "💎",
    title: "Calidad garantizada",
    description: "Productos seleccionados para ofrecer rendimiento.",
  },
];

export default function Features() {
  return (
    <section className="features-section" id="nosotros">
      <div className="section-heading">
        <span>¿POR QUÉ ELEGIRNOS?</span>
        <h2>TECNOLOGÍA CONFIABLE</h2>
        <p>Todo lo que necesitas para potenciar tu experiencia.</p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
