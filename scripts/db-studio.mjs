import { createHash } from "node:crypto";
import { realpathSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

// Patch only the audited CLI bundle, in memory. Refuse to run a changed bundle
// until the Studio request handler and bind address have been reviewed again.
const cli = pathToFileURL(realpathSync(new URL("../node_modules/drizzle-kit/bin.cjs", import.meta.url))).href;
const bundleHash = "b4165b8d47e66b2279e9c8f835748fdc2e56e0a54d3ee191896af51ce95d77e1";
const studioOrigin = JSON.stringify("https://local.drizzle.studio");

const hooks = registerHooks({
  load(url, context, nextLoad) {
    const result = nextLoad(url, context);
    if (url !== cli) return result;
    hooks.deregister();

    if (!result.source || createHash("sha256").update(result.source).digest("hex") !== bundleHash) {
      throw new Error("The Drizzle Kit bundle changed. Review the Studio guard before running Studio.");
    }

    const source = Buffer.from(result.source).toString("utf8")
      .replace(
        "const params = studioCliParams.parse(options);",
        `const params = studioCliParams.parse(options);
        if (params.host !== "127.0.0.1") {
          throw new Error("This Studio command requires the loopback host 127.0.0.1.");
        }`,
      )
      .replace(
        "app.use(cors());",
        `app.use(async (ctx, next) => {
          if (ctx.req.header("origin") !== ${studioOrigin}) {
            return ctx.text("Forbidden", 403);
          }
          await next();
        });
        app.use(cors({ origin: ${studioOrigin}, allowMethods: ["POST"], allowHeaders: ["Content-Type"] }));`,
      );

    return { ...result, source };
  },
});

process.argv.splice(1, 1, fileURLToPath(cli), "studio");
await import(cli);
