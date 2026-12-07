// Configuración de Karma: ejecuta las pruebas unitarias de Jasmine (src/pruebas) en Chrome.
// Webpack + Babel transforman el JSX de React; babel-plugin-istanbul mide la cobertura.
const fs = require("fs");

const rutasNavegador = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];

if (!process.env.CHROME_BIN) {
  const encontrado = rutasNavegador.find((ruta) => fs.existsSync(ruta));
  if (encontrado) process.env.CHROME_BIN = encontrado;
}

module.exports = function (config) {
  config.set({
    frameworks: ["jasmine", "webpack"],
    // Las pruebas corren siempre en el mismo orden, así el informe es fácil de leer y comparar.
    client: { jasmine: { random: false } },
    // configuracion.js va primero: registra los matchers propios y limpia el estado entre pruebas.
    files: [
      { pattern: "src/pruebas/configuracion.js", watched: false },
      { pattern: "src/pruebas/*.spec.jsx", watched: false },
      // Imágenes de public/img (logo, productos), servidas sin incluirlas en el bundle.
      { pattern: "public/img/*", watched: false, included: false, served: true },
    ],
    proxies: { "/img/": "/base/public/img/" },
    preprocessors: {
      "src/pruebas/configuracion.js": ["webpack"],
      "src/pruebas/*.spec.jsx": ["webpack"],
    },
    webpack: {
      mode: "development",
      devtool: "inline-source-map",
      resolve: { extensions: [".js", ".jsx"] },
      module: {
        rules: [
          { test: /\.(js|jsx)$/, resolve: { fullySpecified: false } },
          {
            test: /\.(js|jsx)$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader",
              options: {
                presets: [
                  ["@babel/preset-env", { targets: { chrome: "100" } }],
                  ["@babel/preset-react", { runtime: "automatic" }],
                ],
                plugins: [["istanbul", { exclude: ["src/pruebas/**"] }]],
              },
            },
          },
          { test: /\.css$/, use: ["style-loader", "css-loader"] },
        ],
      },
    },
    webpackMiddleware: { stats: "errors-only" },
    reporters: ["spec", "coverage"],
    coverageReporter: {
      dir: "coverage",
      subdir: ".",
      reporters: [{ type: "html" }, { type: "text-summary" }, { type: "text" }],
    },
    browsers: ["ChromeHeadlessSinSandbox"],
    customLaunchers: {
      ChromeHeadlessSinSandbox: {
        base: "ChromeHeadless",
        flags: ["--no-sandbox", "--disable-gpu"],
      },
    },
    singleRun: true,
    autoWatch: false,
  });
};
