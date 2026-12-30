/** Indonesian mobile numbers (+62 8.., (+62) 8.., 08..). They must never reach the public repository or the website. */
export const phonePattern = /(?:\(\+62\)|\+62|\b62|\b0)[\s-]?8\d{1,3}(?:[\s-]?\d{3,5}){2}\b/;

export const findPhones = (text) => text.split('\n').flatMap((line, i) => (phonePattern.test(line) ? [i + 1] : []));
