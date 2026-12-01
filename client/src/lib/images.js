/** True when an image value is a usable URL or server path (not a placeholder). */
export function isImageUrl(image) {
  return Boolean(image?.startsWith("http://") || image?.startsWith("https://") || image?.startsWith("/"));
}

/** Value shown in the "Image path" text field: only real URLs/paths, never placeholders. */
export function editableImagePath(image) {
  return image?.startsWith("http") || image?.startsWith("/") ? image : "";
}
