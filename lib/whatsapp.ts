export const PHONE_DISPLAY = "0322 3693636";
export const PHONE_TEL = "+923223693636";
export const PHONE_WA = "923223693636";

export function waLink(message: string) {
  return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Assalam-o-Alaikum, mujhe Istikhara Center se rehnumai chahiye.";

export const HERO_WA_LINK = waLink(DEFAULT_WA_MESSAGE);
export const TEL_LINK = `tel:${PHONE_TEL}`;

export function posterWaLink(posterTitle: string) {
  return waLink(
    `Assalam-o-Alaikum, mujhe "${posterTitle}" k baare mein poochna hai - ${PHONE_DISPLAY}`
  );
}
