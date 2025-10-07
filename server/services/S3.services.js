// const {
//   S3Client,
//   PutObjectCommand,
//   DeleteObjectCommand,
// } = require("@aws-sdk/client-s3");
// const { v4: uuidv4 } = require("uuid");
// const mime = require("mime-types");
// require("dotenv").config();

// // Constants
// const BUCKET_NAME = process.env.AWS_BUCKET_NAME || "visys-aiweb.ai4bazaar.com";
// const BASE_PATH = "ai4bazaar/INDIA/HYDERABAD/ivana_designers";

// const s3Client = new S3Client({
//   region: process.env.AWS_REGION,
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   },
// });

// // Supported media types
// const supportedMediaTypes = {
//   "image/jpeg": "jpg",
//   "image/png": "png",
//   "image/gif": "gif",
//   "image/webp": "webp",
//   "image/bmp": "bmp",
//   "video/mp4": "mp4",
//   "video/webm": "webm",
//   "video/ogg": "ogg",
// };

// class S3Service {
//   static validateMediaType(mimetype) {
//     if (!mimetype || !supportedMediaTypes[mimetype]) {
//       throw new Error(`Unsupported media type: ${mimetype}`);
//     }
//   }

//   static getExtensionFromMime(mimetype) {
//     return supportedMediaTypes[mimetype] || "bin";
//   }

//   static async uploadFile(file, folder) {
//     try {
//       // Determine MIME type if missing
//       let finalMimetype =
//         file.mimetype ||
//         mime.lookup(file.originalname) ||
//         "application/octet-stream";
//       if (!file.mimetype) {
//         console.warn(
//           `MIME type not provided for ${file.originalname}. Guessed: ${finalMimetype}`
//         );
//       }

//       // Validate MIME type
//       this.validateMediaType(finalMimetype);

//       // Generate unique file name
//       const extension = this.getExtensionFromMime(finalMimetype);
//       const fileName = `${uuidv4().substring(0, 8)}.${extension}`;

//     const validFolders = [
//   'product_images',
//   'variant_main',
//   'variant_sub',
//   'customer_profiles'
// ];

// let targetFolder = 'other';

// switch (folder) {
//   case 'product_images':
//     targetFolder = 'product_images';
//     break;
//   case 'variant_main':
//     targetFolder = 'variant_main';
//     break;
//   case 'variant_sub':
//     targetFolder = 'variant_sub';
//     break;
//   case 'customer_profiles':
//     targetFolder = 'customer_profiles';
//     break;
//   default:
//     targetFolder = validFolders.includes(folder) ? folder : 'other';
//     break;
// }


//       // Construct S3 key
//       const key = `${BASE_PATH}/${targetFolder}/${fileName}`;

//       // S3 Upload params
//       const params = {
//         Bucket: BUCKET_NAME,
//         Key: key,
//         Body: file.buffer,
//         ContentType: finalMimetype,
//         Metadata: {
//           "original-filename": encodeURIComponent(file.originalname),
//           "uploaded-at": new Date().toISOString(),
//         },
//       };

//       await s3Client.send(new PutObjectCommand(params));

//       // Return URLs
//       return {
//         key,
//         s3Url: `s3://${BUCKET_NAME}/${key}`,
//         publicUrl: `http://${BUCKET_NAME}/${key.replace(/\s+/g, "+")}`,
//       };
//     } catch (error) {
//       console.error("S3 upload error:", error);
//       throw new Error(`Failed to upload file: ${error.message}`);
//     }
//   }

//   static async deleteFile(key) {
//     try {
//       const params = {
//         Bucket: BUCKET_NAME,
//         Key: key,
//       };
//       await s3Client.send(new DeleteObjectCommand(params));
//       return { success: true, key };
//     } catch (error) {
//       console.error("S3 delete error:", error);
//       throw new Error(`Failed to delete file: ${error.message}`);
//     }
//   }
// }

// module.exports = S3Service;
