// فایل‌های Pyodide را از پکیج npm به پوشه‌ی public کپی می‌کند تا از سرور خودت سرو شوند.
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const src = fileURLToPath(new URL("../node_modules/pyodide", import.meta.url));
const dest = fileURLToPath(new URL("../public/pyodide", import.meta.url));

if (!existsSync(src)) {
  console.log("پکیج pyodide نصب نشده است؛ مرحله‌ی کپی رد شد.");
  process.exit(0);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, {
  recursive: true,
  filter: (path) => !path.endsWith("package.json") && !path.endsWith(".d.ts"),
});
console.log(`Pyodide به ${root}public/pyodide کپی شد.`);
