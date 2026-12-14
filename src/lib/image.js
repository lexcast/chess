const base = import.meta.env.BASE_URL;

export const getPhoto = (id) => `${base}images/champions/${id}/photo.webp`;

export const getSignature = (id) =>
  `${base}images/champions/${id}/signature.webp`;
