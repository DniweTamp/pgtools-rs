import { TextureNodeView } from "../types";

/**
 * Bayonetta 2 (Switch) ships many textures stored bottom row first; the porting pipeline marks them with a
 * "_rev" suffix (e.g. tmpQQQ_pl00c2_face_CO_alpha_rev). The game's UVs read them that way, so the data is
 * correct, but shown as stored they look upside down. The 2D preview flips them for display by default.
 * Display only: decoding, export and import always use the texture as stored.
 */
export function isB2ReversedTexture(tex: TextureNodeView | null | undefined): boolean {
  if (!tex) return false;
  if (!/bayonetta 2/i.test(tex.game_profile || "")) return false;
  const name = (tex.embedded_name || tex.title || "").trim();
  return /_rev\)?$/i.test(name);
}

/** Effective flip: an explicit user choice wins, otherwise the B2 "_rev" default. */
export function previewFlipY(tex: TextureNodeView | null | undefined, override: boolean | null): boolean {
  return override ?? isB2ReversedTexture(tex);
}
