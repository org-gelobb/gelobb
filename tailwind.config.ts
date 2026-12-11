import type { Config } from "tailwindcss";

// As cores ficam em variáveis CSS (src/app/globals.css, bloco :root),
// então trocar a paleta do site inteiro é mudar só aquele bloco.
// Os nomes "glacier" foram mantidos para que carrinho, checkout e admin
// herdem o novo visual sem precisar reescrever cada classe.
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cobalto: "rgb(var(--cor-principal) / <alpha-value>)",
        marinho: "rgb(var(--cor-marinho) / <alpha-value>)",
        tinta: "rgb(var(--cor-texto) / <alpha-value>)",
        gelo: "rgb(var(--cor-fundo) / <alpha-value>)",
        geada: "rgb(var(--cor-suave) / <alpha-value>)",
        glacier: {
          950: "rgb(var(--cor-texto) / <alpha-value>)",
          900: "rgb(var(--cor-principal) / <alpha-value>)", // títulos e botões
          700: "rgb(var(--cor-texto) / <alpha-value>)",
          500: "rgb(var(--cor-principal-escura) / <alpha-value>)", // hover
          300: "rgb(var(--cor-clara) / <alpha-value>)",
          100: "rgb(var(--cor-suave) / <alpha-value>)", // bordas e fundos suaves
          50: "rgb(var(--cor-fundo) / <alpha-value>)", // fundo da página
        },
        frost: "rgb(var(--cor-texto) / <alpha-value>)",
        steel: "rgb(var(--cor-apoio) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
export default config;
