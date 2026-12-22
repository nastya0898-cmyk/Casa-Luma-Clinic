import { createFileRoute } from "@tanstack/react-router";
import { requestSchema, immediateSafety, replyFor, intentSchema } from "@/lib/luma-safety";
export const Route = createFileRoute("/api/luma")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (!origin || new URL(origin).host !== new URL(request.url).host)
          return new Response("Forbidden", { status: 403 });
        if (Number(request.headers.get("content-length") ?? 0) > 32000)
          return new Response("Too long", { status: 413 });
        const raw = await request.text();
        if (raw.length > 32000) return new Response("Too long", { status: 413 });
        let input;
        try {
          input = requestSchema.parse(JSON.parse(raw));
        } catch {
          return new Response("Invalid message", { status: 400 });
        }
        const last = input.messages.at(-1);
        if (!last) return new Response("Invalid message", { status: 400 });
        const headers = { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" };
        const immediate = immediateSafety(last.content, input.lang);
        if (immediate) return new Response(JSON.stringify(replyFor(immediate)) + "\n", { headers });
        const { classify } = await import("@/lib/luma.server");
        const encoder = new TextEncoder();
        return new Response(
          new ReadableStream({
            async start(controller) {
              controller.enqueue(encoder.encode(JSON.stringify({ status: "thinking" }) + "\n"));
              try {
                const result = intentSchema.parse(await classify(input));
                controller.enqueue(encoder.encode(JSON.stringify(replyFor(result)) + "\n"));
              } catch {
                controller.enqueue(encoder.encode(JSON.stringify({ error: true }) + "\n"));
              } finally {
                controller.close();
              }
            },
          }),
          { headers },
        );
      },
    },
  },
});
