// What can be uploaded, in one place so the screens, the file pickers and the
// server all say and allow the same thing. Photos are for the paid version of
// the app: off unless NEXT_PUBLIC_PHOTO_UPLOADS=1.

export const PHOTOS_ENABLED = process.env.NEXT_PUBLIC_PHOTO_UPLOADS === "1";

/** What a file picker accepts. */
export const ACCEPTED_FILES = PHOTOS_ENABLED ? ".pdf,.eml,message/rfc822,image/*" : ".pdf,.eml,message/rfc822";

/** "A PDF or an email saved as .eml", as the screens say it. */
export const UPLOAD_TYPES = PHOTOS_ENABLED ? "A PDF, a photo, or an email saved as .eml" : "A PDF or an email saved as .eml";

/** The one-liner shown wherever uploading is offered, when photos are off. */
export const PHOTOS_NOTE = PHOTOS_ENABLED ? null : "Photos (JPEG, PNG) are available with the paid version of the app only.";

/** Whether a file may be uploaded, by its name. */
export const uploadAllowed = (fileName: string) =>
  PHOTOS_ENABLED ? /\.(pdf|eml|jpe?g|png|webp|heic|heif)$/i.test(fileName) : /\.(pdf|eml)$/i.test(fileName);

/** Whether a stored file's type may be imported. */
export const mimeAllowed = (mime: string) =>
  mime === "application/pdf" || mime === "message/rfc822" || (PHOTOS_ENABLED && mime.startsWith("image/"));
