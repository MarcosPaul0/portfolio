/**
 * Matches a Brazilian phone number, plain or formatted: "35 99999-9999",
 * "(35) 3333-3333", "+55 35 999999999". The real number is never written
 * into the repository; the tests forbid any phone at all (N4, CONTACT-02).
 */
export const phonePattern = /(?:\+?55[\s.-]*)?\(?\d{2}\)?[\s.-]*9?\d{4}[\s.-]?\d{4}/
