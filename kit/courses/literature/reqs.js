// Which AQA requirements each existing lesson teaches: the lesson → requirement links the qualification tracks
// (kit/tracks/) group lessons by. Chosen per specification section from the matcher's proposals (kit/curriculum/maps/)
// and checked against lesson titles on 2026-12-09, AI-checked, not reviewed by a subject expert. This is not coverage:
// kit/curriculum/mapping.js keeps that apart. Edit by hand: add or remove a requirement id ("<framework>:<ref>").
export const REQS = {
  "u02-03": { reqs: ["aqa-gcse-english-literature:3.2.2.a","aqa-gcse-english-literature:3.2.2.b","aqa-gcse-english-literature:3.2.2.c","aqa-gcse-english-literature:3.2.2.d","aqa-gcse-english-literature:3.2.2.e","aqa-gcse-english-literature:3.2.3.a"] },
  "u02-19": { reqs: ["aqa-gcse-english-literature:3.2.2.a","aqa-gcse-english-literature:3.2.2.b","aqa-gcse-english-literature:3.2.2.c","aqa-gcse-english-literature:3.2.2.d","aqa-gcse-english-literature:3.2.2.e","aqa-gcse-english-literature:3.2.3.a"] },
  "u02-20": { reqs: ["aqa-gcse-english-literature:3.2.2.a","aqa-gcse-english-literature:3.2.2.b","aqa-gcse-english-literature:3.2.2.c","aqa-gcse-english-literature:3.2.2.d","aqa-gcse-english-literature:3.2.2.e"] },
  "u03-05": { reqs: ["aqa-gcse-english-literature:3.2.1.a","aqa-gcse-english-literature:3.2.1.b","aqa-gcse-english-literature:3.2.1.c"] },
  "u03-18": { reqs: ["aqa-gcse-english-literature:3.2.1.a","aqa-gcse-english-literature:3.2.1.b","aqa-gcse-english-literature:3.2.1.c"] },
  "u04-04": { reqs: ["aqa-gcse-english-literature:3.2.1.a","aqa-gcse-english-literature:3.2.1.b","aqa-gcse-english-literature:3.2.1.c"] },
  "u04-17": { reqs: ["aqa-gcse-english-literature:3.2.1.a","aqa-gcse-english-literature:3.2.1.b","aqa-gcse-english-literature:3.2.1.c"] },
  "u08-01": { reqs: ["aqa-gcse-english-literature:3.1.1.a","aqa-gcse-english-literature:3.1.1.b","aqa-gcse-english-literature:3.1.1.c","aqa-gcse-english-literature:3.1.1.d","aqa-gcse-english-literature:3.1.1.e","aqa-gcse-english-literature:3.1.1.f","aqa-gcse-english-literature:3.1.1.g","aqa-gcse-english-literature:3.1.1.h"] },
  "u08-02": { reqs: ["aqa-gcse-english-literature:3.1.1.a","aqa-gcse-english-literature:3.1.1.b","aqa-gcse-english-literature:3.1.1.c","aqa-gcse-english-literature:3.1.1.d","aqa-gcse-english-literature:3.1.1.e","aqa-gcse-english-literature:3.1.1.f","aqa-gcse-english-literature:3.1.1.g","aqa-gcse-english-literature:3.1.1.h"] },
  "u08-03": { reqs: ["aqa-gcse-english-literature:3.1.1.a","aqa-gcse-english-literature:3.1.1.b","aqa-gcse-english-literature:3.1.1.c","aqa-gcse-english-literature:3.1.1.d","aqa-gcse-english-literature:3.1.1.e","aqa-gcse-english-literature:3.1.1.f","aqa-gcse-english-literature:3.1.1.g","aqa-gcse-english-literature:3.1.1.h"] },
  "u08-04": { reqs: ["aqa-gcse-english-literature:3.1.1.a","aqa-gcse-english-literature:3.1.1.b","aqa-gcse-english-literature:3.1.1.c","aqa-gcse-english-literature:3.1.1.d","aqa-gcse-english-literature:3.1.1.e","aqa-gcse-english-literature:3.1.1.f","aqa-gcse-english-literature:3.1.1.g","aqa-gcse-english-literature:3.1.1.h"] },
  "u08-06": { reqs: ["aqa-gcse-english-literature:3.1.2.a","aqa-gcse-english-literature:3.1.2.b","aqa-gcse-english-literature:3.1.2.c"] },
  "u08-16": { reqs: ["aqa-gcse-english-literature:3.1.2.a","aqa-gcse-english-literature:3.1.2.b","aqa-gcse-english-literature:3.1.2.c"] },
  "u08-17": { reqs: ["aqa-gcse-english-literature:3.1.2.a","aqa-gcse-english-literature:3.1.2.b","aqa-gcse-english-literature:3.1.2.c"] },
  "u08-18": { reqs: ["aqa-gcse-english-literature:3.1.2.a","aqa-gcse-english-literature:3.1.2.b","aqa-gcse-english-literature:3.1.2.c"] },
  "u09-10": { reqs: ["aqa-gcse-english-literature:3.2.2.a","aqa-gcse-english-literature:3.2.2.b","aqa-gcse-english-literature:3.2.2.c","aqa-gcse-english-literature:3.2.2.d","aqa-gcse-english-literature:3.2.2.e"] },
  "u10-01": { reqs: ["aqa-gcse-english-literature:3.2.3.a"] },
  "u10-04": { reqs: ["aqa-gcse-english-literature:3.2.3.a"] },
  "u10-09": { reqs: ["aqa-gcse-english-literature:3.3.a","aqa-gcse-english-literature:3.3.b","aqa-gcse-english-literature:3.3.c","aqa-gcse-english-literature:3.3.d","aqa-gcse-english-literature:3.3.e","aqa-gcse-english-literature:3.3.f","aqa-gcse-english-literature:3.3.g","aqa-gcse-english-literature:3.3.h"] },
  "u10-10": { reqs: ["aqa-gcse-english-literature:3.3.a","aqa-gcse-english-literature:3.3.b","aqa-gcse-english-literature:3.3.c","aqa-gcse-english-literature:3.3.d","aqa-gcse-english-literature:3.3.e","aqa-gcse-english-literature:3.3.f","aqa-gcse-english-literature:3.3.g","aqa-gcse-english-literature:3.3.h"] },
  "u10-11": { reqs: ["aqa-gcse-english-literature:3.3.a","aqa-gcse-english-literature:3.3.b","aqa-gcse-english-literature:3.3.c","aqa-gcse-english-literature:3.3.d","aqa-gcse-english-literature:3.3.e","aqa-gcse-english-literature:3.3.f","aqa-gcse-english-literature:3.3.g","aqa-gcse-english-literature:3.3.h"] },
  "u10-12": { reqs: ["aqa-gcse-english-literature:3.3.a","aqa-gcse-english-literature:3.3.b","aqa-gcse-english-literature:3.3.c","aqa-gcse-english-literature:3.3.d","aqa-gcse-english-literature:3.3.e","aqa-gcse-english-literature:3.3.f","aqa-gcse-english-literature:3.3.g","aqa-gcse-english-literature:3.3.h"] },
};
