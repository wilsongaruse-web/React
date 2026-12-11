import "./style.css";

function Body() {
  return (
    <main>

      <section id="inicio" className="hero">

        <div className="hero-overlay">

          <h1>¡Bienvenido a Empanadas ED!</h1>

          <p>
            Tradición, calidad y sabor colombiano en cada bocado.
          </p>

          <div className="hero-buttons">
            <a href="#productos" className="btn-primary">
                Ver Productos
                </a>

            
          </div>

        </div>

      </section>

  

      <section id="porque-elegirnos" className="porque-elegirnos">

        <h2>¿Por qué elegirnos?</h2>

        <div className="cards">

          <div className="card">
            <span>🥟</span>
            <h3>Sabor Tradicional</h3>
            <p>
              Recetas auténticas con ingredientes frescos.
            </p>
          </div>

          <div className="card">
            <span>🚚</span>
            <h3>Entrega Rápida</h3>
            <p>
              Tus pedidos llegan calientes y a tiempo.
            </p>
          </div>

          <div className="card">
            <span>⭐</span>
            <h3>Calidad Garantizada</h3>
            <p>
              Productos preparados bajo altos estándares.
            </p>
          </div>

          <div className="card">
            <span>❤️</span>
            <h3>Hecho con Pasión</h3>
            <p>
              Cada empanada se prepara con dedicación.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Body;