const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, PNG and WEBP images are allowed.'));
  }
};

// Always use local disk storage via multer; if Cloudinary is configured we
// upload the buffer to Cloudinary afterwards inside the controller. This
// keeps the project runnable out-of-the-box without any external API keys.
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter
});

// Helper used by controllers to turn a saved multer file into a stored image
// object, uploading to Cloudinary when credentials are available.
const processUploadedFile = async (file, req) => {
  if (isCloudinaryConfigured) {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: 'smartcity-complaints'
    });
    fs.unlink(file.path, () => {});
    return { url: result.secure_url, publicId: result.public_id };
  }

  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return { url: `${baseUrl}/uploads/${file.filename}`, publicId: file.filename };
};

module.exports = { upload, processUploadedFile, isCloudinaryConfigured };
