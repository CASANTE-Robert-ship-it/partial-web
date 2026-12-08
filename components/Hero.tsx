
export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="hero-tag">
          ✦ TECNOLOGÍA PARA EL FUTURO
        </span>

        <h1>
          POTENCIA TU
          <span> EXPERIENCIA</span>
          GAMING
        </h1>

        <p>
          Descubre componentes, accesorios y equipos tecnológicos
          diseñados para llevar tu rendimiento al siguiente nivel.
        </p>

        <div className="hero-buttons">
          <a href="#productos" className="btn-primary">
            Explorar productos →
          </a>

          <a href="#categorias" className="btn-secondary">
            Ver categorías
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>+500</strong>
            <small>Productos</small>
          </div>
          <div>
            <strong>100%</strong>
            <small>Calidad</small>
          </div>
          <div>
            <strong>24/7</strong>
            <small>Soporte</small>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>
        <img
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1000"
          alt="Computadora gaming con iluminación RGB"
        />
        <div className="hero-floating-card">
          <span>✦</span>
          <div>
            <strong>GAMING ZONE</strong>
            <small>Desata tu potencial</small>
          </div>
        </div>
      </div>
    </section>
  );
}
