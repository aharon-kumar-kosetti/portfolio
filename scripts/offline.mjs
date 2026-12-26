// Generate an independent public-page review copy with the default content.
// Exclude all service configuration and replace the PDF path with a local blob.
import { build } from "vite"
import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const b64 = (file) => readFileSync(file).toString("base64")
const { output } = await build({
  envDir: false,
  define: {
    "import.meta.env.VITE_SUPABASE_URL": "undefined",
    "import.meta.env.VITE_SUPABASE_ANON_KEY": "undefined",
  },
  plugins: [
    {
      name: "public-review",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith("/src/main.tsx")) {
          return code
            .replace(
              "import App from './App.tsx'",
              "import { Portfolio } from './App.tsx'\nimport {DataProvider} from './context/DataContext'",
            )
            .replace("<App />", "<DataProvider><Portfolio /></DataProvider>")
        }
        if (id.endsWith("/src/data.ts")) {
          return code.replace('"/Aharon-Kosetti-Resume.pdf"', "window.reviewResume")
        }
        if (id.endsWith("/src/lib/stats.ts")) {
          return "export async function fetchSocialStats(){return null}"
        }
      },
    },
  ],
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    rolldownOptions: { input: resolve("src/main.tsx"), output: { codeSplitting: false } },
  },
})
const js = output
  .find((item) => item.isEntry)
  .code.replaceAll("/portrait.webp", "data:image/webp;base64," + b64("public/portrait.webp"))
  .replace(/<\/script/gi, "<\\/script")
const css = output.find((item) => item.fileName.endsWith(".css")).source
const licenses = ["@fontsource-variable/dm-sans", "@fontsource/caveat", "@fontsource/noto-sans-telugu"]
  .map((name) => readFileSync("node_modules/" + name + "/LICENSE", "utf8"))
  .join("\n")
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aharon Kosetti — Portfolio preview</title>
<link rel="icon" href="data:image/svg+xml;base64,${b64("public/favicon.svg")}">
<style>${css}</style>
</head><body><div id="root"></div>
<script type="module">
window.reviewResume=URL.createObjectURL(new Blob([Uint8Array.from(atob("${b64("public/Aharon-Kosetti-Resume.pdf")}"),c=>c.charCodeAt(0))],{type:"application/pdf"}))
${js}
</script>
<!-- ${licenses} -->
</body></html>`
if (
  !html.includes("window.reviewResume") ||
  !html.includes("data:image/webp") ||
  !html.includes("data:font/woff2")
)
  throw new Error("Review assets missing")
writeFileSync("Aharon-Portfolio-Final.html", html)
