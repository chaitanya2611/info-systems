export async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

export async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append("image", file);
  const response = await fetch("/api/upload/product-image", {
    method: "POST",
    credentials: "include",
    body: formData
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Image upload failed");
  return data;
}

export function deleteUploadedImage(publicId) {
  return api("/api/upload/product-image", {
    method: "DELETE",
    body: JSON.stringify({ publicId })
  });
}

const MAX_IMAGE_BYTES = 2_000_000;

/** Returns an error message for an invalid image file, or "" if it is fine. */
export function validateImageFile(file) {
  if (!file.type.startsWith("image/")) return "Choose an image file.";
  if (file.size > MAX_IMAGE_BYTES) return "Use an image under 2 MB.";
  return "";
}
