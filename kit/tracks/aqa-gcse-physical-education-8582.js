// AQA GCSE Physical Education (8582): the learning track a student enrols in (docs/architecture/QUALIFICATION-TRACKS.md).
// The topics are the specification's own (kit/curriculum/specs/aqa-gcse-physical-education.json). Lessons come from the requirement links
// of the course's existing lessons (kit/courses/sport/reqs.js), never copied into the track.
export default {
  id: "aqa-gcse-physical-education-8582",
  course: "sport",
  framework: "aqa-gcse-physical-education",
  spec: "aqa-gcse-physical-education-8582",
  group: "gcse", board: "AQA", code: "8582", level: "GCSE",
  title: "AQA GCSE Physical Education (8582)",
  short: "AQA GCSE Physical Education",
  sub: "GCSE Physical Education as AQA examines it, built from the course's lessons.",
  topics: [
    { ref: "3.1", title: "The human body and movement in physical activity and" },
    { ref: "3.2", title: "Socio-cultural influences and wellbeing in physical" },
  ],
};
