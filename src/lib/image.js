const base = import.meta.env.BASE_URL;

export const getPhoto = (id) => `${base}images/champions/${id}/photo.png`;

export const getSignature = (id) =>
  `${base}images/champions/${id}/signature.png`;
