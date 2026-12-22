// Responsive Cloudinary images (cahier vidéo 6.4, cahier accueil 4.4:
// "largeurs adaptées au mobile"). Cloudinary resizes the image on the fly and
// picks the lightest format the browser supports (f_auto) at a good quality
// (q_auto), so phones no longer download the full desktop image.

const UPLOAD = '/upload/';

/** The same Cloudinary image at a given width. Other URLs are returned as they are. */
export const cld = (url: string, width: number) =>
  url.includes('res.cloudinary.com') && url.includes(UPLOAD)
    ? url.replace(UPLOAD, `${UPLOAD}f_auto,q_auto,c_limit,w_${width}/`)
    : url;

/** srcSet attribute: the browser downloads the smallest width that fits the screen. */
export const cldSrcSet = (url: string, widths: number[] = [480, 800, 1200, 1600]) =>
  url.includes('res.cloudinary.com') ? widths.map((w) => `${cld(url, w)} ${w}w`).join(', ') : undefined;

/**
 * The same Cloudinary video, compressed for the web: automatic quality and
 * 1280 px wide (the source files weigh up to 90 MB, the web version a few MB).
 */
export const cldVideo = (url: string) =>
  url.includes('res.cloudinary.com') && url.includes(UPLOAD) ? url.replace(UPLOAD, `${UPLOAD}q_auto,w_1280/`) : url;

/** A still image taken from a Cloudinary video at `second`, used as its poster. */
export const cldPoster = (url: string, second = 2) =>
  url.replace(UPLOAD, `${UPLOAD}so_${second}/`).replace(/\.mp4$/, '.jpg');
