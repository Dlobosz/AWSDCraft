import { Link } from "react-router-dom";

/** Pie de página informativo: quiénes somos, navegación, atención al cliente y derechos. */
export default function PiePagina() {
  return (
    <footer className="awsd-footer pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4">
          <section className="col-12 col-md-5">
            <h2 className="h5 fw-bold">AWSDCraft.cl</h2>
            <p className="mb-0">
              Tienda online de teclados mecánicos personalizados: kits, teclados armados, keycaps,
              switches y accesorios. Despachos a todo Chile.
            </p>
          </section>

          <nav className="col-6 col-md-3" aria-label="Enlaces del pie de página">
            <h2 className="h6 fw-bold">Tienda</h2>
            <ul className="list-unstyled mb-0">
              <li><Link to="/productos">Productos</Link></li>
              <li><Link to="/ofertas">Ofertas</Link></li>
              <li><Link to="/categorias">Categorías</Link></li>
              <li><Link to="/blogs">Blogs</Link></li>
              <li><Link to="/nosotros">Nosotros</Link></li>
            </ul>
          </nav>

          <address className="col-6 col-md-4 mb-0">
            <h2 className="h6 fw-bold">Atención al cliente</h2>
            <p className="mb-1"><i className="bi bi-envelope me-2"></i>contacto@awsdcraft.cl</p>
            <p className="mb-1"><i className="bi bi-telephone me-2"></i>+56 9 1234 5678</p>
            <p className="mb-1"><i className="bi bi-geo-alt me-2"></i>Santiago, Región Metropolitana</p>
            <p className="mb-0"><Link to="/contacto">Escríbenos</Link></p>
          </address>
        </div>

        <hr className="my-4 opacity-50" />
        <p className="mb-0 small text-center">&copy; 2026 AWSDCraft.cl. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
