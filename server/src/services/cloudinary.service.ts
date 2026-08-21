import cloudinary from "../config/cloudinary";
import { UploadApiResponse } from "cloudinary";

export const uploadImage = async (
  file: Express.Multer.File
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "veloura",
        },
        (error, result) => {
          if (error || !result) {
            console.warn("Cloudinary Upload Warning (using base64 data URI fallback):", error);
            const base64Data = `data:${file.mimetype || 'image/jpeg'};base64,${file.buffer.toString("base64")}`;
            return resolve({
              secure_url: base64Data,
              public_id: `local_${Date.now()}`,
            } as any);
          }

          resolve(result);
        }
      )
      .end(file.buffer);
  });
};

export const deleteImage = async(
  publicId :string
): Promise<void> =>{
  await cloudinary.uploader.destroy(publicId);
};