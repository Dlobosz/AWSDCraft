import { Link, useParams } from "react-router-dom";
import MensajeAlerta from "../../componentes/MensajeAlerta";
import { blogs } from "../../datos/blogs";

export default function BlogDetalle() {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <section className="container py-5">
        <MensajeAlerta mensaje="El artículo solicitado no existe." tipo="warning" />
        <Link to="/blogs" className="btn btn-awsd">
          Volver al blog
        </Link>
      </section>
    );
  }

  const parrafos = blog.contenido.split("\n\n");

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <article className="col-12 col-lg-8">
          <Link to="/blogs" className="btn btn-outline-awsd btn-sm mb-4">
            Volver al blog
          </Link>

          <span className="section-kicker">Artículo</span>
          <h1 className="awsd-title mb-3">{blog.titulo}</h1>

          <img
            src={`/img/${blog.imagen}`}
            alt={blog.titulo}
            className="img-fluid rounded-4 border mb-4 w-100"
          />

          {parrafos.map((parrafo, indice) => (
            <p className="text-secondary" key={indice}>
              {parrafo.trim()}
            </p>
          ))}

          {blog.video && (
            <figure className="mt-4">
              {/* ratio-16x9 de Bootstrap mantiene la proporción del video en cualquier pantalla */}
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden border">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${blog.video.id}`}
                  title={blog.video.titulo}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <figcaption className="text-secondary small mt-2">
                Video: {blog.video.titulo} — {blog.video.autor} (YouTube).
              </figcaption>
            </figure>
          )}
        </article>
      </div>
    </section>
  );
}
