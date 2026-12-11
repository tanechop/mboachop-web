import { createServer, type Server } from "node:http";
import type { VendorMenu } from "../lib/menu.ts";
import { renderMenuPage } from "../menu/render-html.ts";

export function menuServer(menu: VendorMenu): Server {
  return createServer((request, response) => {
    if (request.method === "GET" && request.url === "/menu") {
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(renderMenuPage(menu));
      return;
    }
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ detail: "Not Found" }));
  });
}
