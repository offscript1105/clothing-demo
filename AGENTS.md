<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Contact details and WhatsApp links come only from `src/lib/site.ts`; products and offers only from `src/data/`. Why: the order number and prices appear on every page and must never disagree.
- Scroll animations use the helpers in `src/components/motion/reveal.tsx` and `src/lib/gsap.ts`. Why: they wait for the preloader and page curtain, and respect reduced motion.
- Page transitions: `src/lib/stage.ts` holds the old page (root `beforeLoad`) until the Framer Motion curtain covers it. Keep new route changes going through the router. Why: otherwise the swap shows uncovered.
- The hero scene (`src/components/three/`) is three.js built with the `3d-game` skill. Before any change to the scene, its rendering or its performance, small fixes included, read that skill when it is in your skill list. Why: flicker, freezes and lag in a three.js scene have causes that the obvious fix misses.
- The hoodie model is original, stored compactly as a GLB asset pointer; its meshes need `MODEL_SCALE`. Why: positions are quantized.
- Forms save through server functions in `src/lib/enquiry.functions.ts`; the tables have no visitor access. Why: enquiries are private customer data.
