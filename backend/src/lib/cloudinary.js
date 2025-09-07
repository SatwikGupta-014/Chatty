import { v2 as cloudinary } from "cloudinary";

import { config } from "dotenv";

config();

cloudinary.config({
  cloud_name: 'dib6r2cnj',
  api_key: '844292529499876',
  api_secret: '6xc6XezfcOSZDWG_cV-bmuXJ3Z8',
});

export default cloudinary;
