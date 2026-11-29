// No backend — convert image file to base64 and store locally
const uploadImage = (imageFile) => {
  return new Promise((resolve, reject) => {
    if (!imageFile) {
      reject(new Error("No file provided"));
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve({ imageUrl: reader.result }); // base64 data URL
    };
    reader.onerror = reject;
    reader.readAsDataURL(imageFile);
  });
};

export default uploadImage;
