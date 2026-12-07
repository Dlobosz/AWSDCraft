// Configuración común de las pruebas de Jasmine (se carga antes que los archivos *.spec.jsx).
//  - Registra matchers propios para revisar el DOM (jasmine.addMatchers).
//  - Deja limpio el navegador entre una prueba y otra.
import { cleanup } from "@testing-library/react";

function textoDe(elemento) {
  return (elemento?.textContent || "").replace(/\s+/g, " ").trim();
}

function igual(util, a, b) {
  return util.equals(a, b);
}

const matchersDom = {
  // El elemento existe y está dentro de la página.
  toBeInTheDocument: () => ({
    compare: (elemento) => ({
      pass: Boolean(elemento) && document.body.contains(elemento),
      message: "Se esperaba que el elemento estuviera en la página.",
    }),
  }),
  // El texto visible del elemento contiene (o calza con) el valor esperado.
  toHaveTextContent: () => ({
    compare: (elemento, esperado) => {
      const texto = textoDe(elemento);
      const pass = esperado instanceof RegExp ? esperado.test(texto) : texto.includes(esperado);
      return { pass, message: `Se esperaba el texto "${esperado}" y se encontró "${texto}".` };
    },
  }),
  // Valor actual de un input, select o textarea.
  toHaveValue: (util) => ({
    compare: (elemento, esperado) => {
      const valor = elemento.type === "number" ? (elemento.value === "" ? null : Number(elemento.value)) : elemento.value;
      return { pass: igual(util, valor, esperado), message: `Se esperaba el valor ${esperado} y se encontró ${valor}.` };
    },
  }),
  toHaveClass: () => ({
    compare: (elemento, clase) => ({
      pass: elemento.classList.contains(clase),
      message: `Se esperaba la clase "${clase}".`,
    }),
  }),
  toBeDisabled: () => ({
    compare: (elemento) => ({ pass: elemento.disabled === true, message: "Se esperaba un elemento deshabilitado." }),
  }),
  toHaveLength: () => ({
    compare: (lista, largo) => ({
      pass: lista?.length === largo,
      message: `Se esperaba largo ${largo} y se encontró ${lista?.length}.`,
    }),
  }),
  toHaveProperty: (util) => ({
    compare: (objeto, propiedad, ...valor) => {
      const existe = objeto != null && propiedad in Object(objeto);
      const pass = valor.length > 0 ? existe && igual(util, objeto[propiedad], valor[0]) : existe;
      return { pass, message: `Se esperaba la propiedad "${propiedad}".` };
    },
  }),
  // Equivalentes a los de Jest para espías de Jasmine.
  toHaveBeenNthCalledWith: (util) => ({
    compare: (espia, n, ...argumentos) => ({
      pass: espia.calls.count() >= n && igual(util, espia.calls.argsFor(n - 1), argumentos),
      message: `Se esperaba que la llamada ${n} recibiera ${JSON.stringify(argumentos)}.`,
    }),
  }),
  toHaveBeenLastCalledWith: (util) => ({
    compare: (espia, ...argumentos) => ({
      pass: espia.calls.count() > 0 && igual(util, espia.calls.mostRecent().args, argumentos),
      message: `Se esperaba que la última llamada recibiera ${JSON.stringify(argumentos)}.`,
    }),
  }),
};

beforeEach(() => {
  jasmine.addMatchers(matchersDom);
  localStorage.clear();
  sessionStorage.clear();
  spyOn(window, "scrollTo");
});

afterEach(() => {
  cleanup();
});
