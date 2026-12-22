const elena = { url: "/images/elena-rivera.webp" };
const james = { url: "/images/james-chen.webp" };
const sofia = { url: "/images/sofia-martinez.webp" };
const oliver = { url: "/images/oliver-reed.webp" };
const isabel = { url: "/images/isabel-torres.webp" };
const maya = { url: "/images/maya-patel.webp" };
const consultation = { url: "/images/consultation.webp" };
const conversation = { url: "/images/conversation.webp" };
const hallway = { url: "/images/hallway.webp" };
const materials = { url: "/images/materials.webp" };
const exterior = { url: "/images/exterior.webp" };
export const portraits: Record<string, string> = {
  "elena-rivera": elena.url,
  "james-chen": james.url,
  "sofia-martinez": sofia.url,
  "oliver-reed": oliver.url,
  "isabel-torres": isabel.url,
  "maya-patel": maya.url,
};
export const photos = {
  consultation: consultation.url,
  conversation: conversation.url,
  hallway: hallway.url,
  materials: materials.url,
  exterior: exterior.url,
};

const dermatology = { url: "/images/dermatology.webp" };
const cardiology = { url: "/images/cardiology.webp" };
const womensHealth = { url: "/images/womens-health.webp" };
export const specialtyImages: Record<string, string> = {
  "primary-care": consultation.url,
  dermatology: dermatology.url,
  cardiology: cardiology.url,
  "womens-health": womensHealth.url,
};
