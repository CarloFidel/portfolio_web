import { loadEnv, type Plugin } from "vite";

export const contactFormPlugin = (): Plugin => ({
  name: "local-contact-form",
  apply: "serve",
  configResolved(config) {
    const env = loadEnv(config.mode, config.envDir, ["BREVO_", "CONTACT_"]);
    for (const key of ["BREVO_API_KEY", "BREVO_SENDER_EMAIL", "CONTACT_EMAIL"]) {
      if (process.env[key] === undefined && env[key] !== undefined) {
        process.env[key] = env[key];
      }
    }
  },
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (req.url?.split("?")[0] !== "/api/contact") {
        next();
        return;
      }

      const response = {
        status(code: number) {
          res.statusCode = code;
          return this;
        },
        json(body: unknown) {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(body));
        },
      };

      try {
        let body: unknown;
        if (req.method === "POST") {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          try {
            body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          } catch {
            response.status(400).json({ error: "El cuerpo de la petición no es válido." });
            return;
          }
        }

        const { default: handler } = await server.ssrLoadModule("/api/contact.ts");
        await handler({ method: req.method, body }, response);
      } catch {
        if (!res.writableEnded) {
          response.status(500).json({ error: "Ha ocurrido un error inesperado." });
        }
      }
    });
  },
});
