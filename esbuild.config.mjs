import esbuild from "esbuild";
import fs from "fs";
import path from "path";

const isDev = process.argv.includes("--dev");

const publicDir = "public";
const outDir = "dist";

/* Copy public/index.html to dist */
const copyPlugin = {
  name: "copy-public",
  setup(build) {
    build.onEnd(() => {
      fs.cpSync(publicDir, outDir, { recursive: true });
      console.log("public assets copied to dist");
    });
  },
};

const buildOptions = {
  entryPoints: ["src/index.css"],
  outdir: "dist",
  bundle: true,
  sourcemap: isDev,
  minify: !isDev,

  plugins: [copyPlugin],
};

if (isDev) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  await ctx.serve({
    servedir: outDir,
    port: 8088,
  });

  console.log("dev server running at http://localhost:8088");

} else {
  await esbuild.build(buildOptions);
  console.log("BUILD mode: src only");
}