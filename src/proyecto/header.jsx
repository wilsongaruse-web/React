import "./style.css";

export default function Header({ buscar, setBuscar }) {

  return (
    <header className="header">

      <div className="logo-container">
        <img
          src="src\assets\ed.jpeg"
          alt="Empanadas ED"
          className="logo"
        />
        <h1 className="company-name">
          Empanadas ED
        </h1>
      </div>

      <nav className="nav-menu">
        <a href="#inicio">Inicio</a>
        <a href="#productos">Productos</a>
        <a href="#porque-elegirnos">¿Por qué elegirnos?</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <div className="header-actions">

        <input
  type="text"
  placeholder="Buscar productos..."
  className="search-box"
  value={buscar}
  onChange={(e) => {
    console.log(e.target.value);
    setBuscar(e.target.value);
  }}
/>

      </div>

    </header>
  );
}