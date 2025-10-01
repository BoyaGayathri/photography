



// const { S3Client } = require('@aws-sdk/client-s3');
// require('dotenv').config();

// // Initialize S3 Client
// const s3Client = new S3Client({
//   region: process.env.AWS_REGION,
//   credentials: {
//     accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//     secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   },
// });

// // S3 Constants
// const BUCKET_NAME = 'visys-aiweb.ai4bazaar.com';
// const BASE_PATH = 'ai4bazaar/INDIA/HYDERABAD/ivana_designers';


// const FOLDERS = {
//   PRODUCT: {
//     MAIN: 'product_images',
//     VARIANT_MAIN: 'variant_main',
//     VARIANT_SUB: 'variant_sub'
//   },
//   CUSTOMER: {
//     PROFILE: 'customer_profiles'
//   }
// };



// // Generate S3 object key
// const generateS3Key = ({ type, mediaType, fileName }) => {
//   if (!FOLDERS[type] || !FOLDERS[type][mediaType]) {
//     throw new Error('Invalid type or mediaType');
//   }
//   return `${BASE_PATH}/${FOLDERS[type][mediaType]}/${fileName}`;
// };

// // Generate S3 and public URLs
// const generateUrls = (key) => ({
//   s3Url: `s3://${BUCKET_NAME}/${key}`,
//   publicUrl: `http://${BUCKET_NAME}/${key}`, // Forced HTTP
// });

// // Export everything
// module.exports = {
//   s3Client,
//   BUCKET_NAME,
//   BASE_PATH,
//   FOLDERS,
//   generateS3Key,
//   generateUrls,
// };
