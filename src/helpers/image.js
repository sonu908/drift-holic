// Turns an uploaded image into a compressed data URL so it can be saved
// (localStorage in the demo, or sent as JSON to the API).
export const fileToDataUrl = (file, maxSize = 900, quality = 0.82) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onerror = () => reject(new Error('Could not read the image.'));
  reader.onload = () => {
    const img = new Image();
    img.onerror = () => reject(new Error('Unsupported image file.'));
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

export const toImageUrl = async (fileOrUrl) => {
  if (!fileOrUrl) return '';
  return typeof fileOrUrl === 'string' ? fileOrUrl : fileToDataUrl(fileOrUrl);
};
