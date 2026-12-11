import { useEffect, useState } from "react";
import "./style.css";

export default function Consumir({ buscar }) {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchItems = async () => {

      try {

        const res = await fetch(
          "http://127.0.0.1:8001/catalogo/api/catalogo/"
        );

        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }

        const data = await res.json();

        setItems(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    };

    fetchItems();

  }, []);

  const productosFiltrados = items.filter((producto) =>
    producto.nombre
      .toLowerCase()
      .includes(buscar.toLowerCase())
  );

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section
      id="productos"
      className="contenedor"
    >

      <div className="titulo-seccion">

        <h2>Nuestros Productos</h2>

        <p>
          Disfruta del auténtico sabor de nuestras
          empanadas y productos de calidad.
        </p>

      </div>

      {
        productosFiltrados.length === 0 && (
          <p className="mensaje">
            No se encontraron productos.
          </p>
        )
      }

      <div className="productos-grid">

        {productosFiltrados.map((producto) => (

          <div
            className="producto-card"
            key={producto.id}
          >

            <div className="imagen-container">

              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="producto-imagen"
              />

            </div>

            <div className="producto-info">

              <span className="categoria">
                {producto.categoria}
              </span>

              <h3>{producto.nombre}</h3>

              <p className="precio">
                $
                {Number(
                  producto.precio
                ).toLocaleString()}
              </p>

              <button className="btn-comprar">
                Agregar al carrito
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}