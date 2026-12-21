// AQA GCSE Computer Science (8525), mapped onto Gradify's Computing lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-computer-science.json (version 1.5): eight topics and 35 points. Sections the index does
// not list (3.2.7 and 3.4.1 have no statements in it) are not here. 3.5 Fundamentals of computer networks and 3.8 Ethical, legal
// and environmental impacts have no sub-sections, so each is a point, and their topic ids ("networks", "impacts") are Gradify's own
// because a topic id may not equal a point id. Under 3.6.2 the two numbered sub-sections are points of the same group.
// The index cuts two headings short (3.2.10 and 3.8), so those points carry Gradify's own titles until someone checks the
// headings against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
import { LINKS } from "./aqa-gcse-computer-science-8525.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-computer-science-8525",
  framework: "aqa-gcse-computer-science",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Computer Science", code: "8525",
  title: "AQA GCSE Computer Science (8525)",
  course: "computing",
  url: "https://www.aqa.org.uk/subjects/computer-science/gcse/computer-science-8525/specification",
  version: "Version 1.5",
  wording: "paraphrased",
  verified: null,
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Fundamentals of algorithms", groups: [
      { id: "3.1.1", title: "Representing algorithms", points: [
        P("3.1.1", "Representing algorithms", "Show how an algorithm works using decomposition, abstraction, flowcharts, pseudocode and trace tables."),
      ] },
      { id: "3.1.2", title: "Efficiency of algorithms", points: [
        P("3.1.2", "Efficiency of algorithms", "Compare algorithms by how much time and memory they need, and why efficiency matters."),
      ] },
      { id: "3.1.3", title: "Searching algorithms", points: [
        P("3.1.3", "Searching algorithms", "How linear and binary search work, when each can be used and how they compare."),
      ] },
      { id: "3.1.4", title: "Sorting algorithms", points: [
        P("3.1.4", "Sorting algorithms", "How bubble sort and merge sort work and how they compare."),
      ] },
    ] },
    { id: "3.2", title: "Programming", groups: [
      { id: "3.2.1", title: "Data types", points: [
        P("3.2.1", "Data types", "The basic data types, such as integer, real, Boolean, character and string, and when to use each."),
      ] },
      { id: "3.2.2", title: "Programming concepts", points: [
        P("3.2.2", "Programming concepts", "Core programming ideas: variables and constants, assignment, sequence, selection and iteration."),
      ] },
      { id: "3.2.3", title: "Arithmetic operations in a programming language", points: [
        P("3.2.3", "Arithmetic operations in a programming language", "Use arithmetic operators in a program, including integer division and remainder."),
      ] },
      { id: "3.2.4", title: "Relational operations in a programming language", points: [
        P("3.2.4", "Relational operations in a programming language", "Use comparison operators to test values in a program."),
      ] },
      { id: "3.2.5", title: "Boolean operations in a programming language", points: [
        P("3.2.5", "Boolean operations in a programming language", "Use AND, OR and NOT in programs to combine conditions."),
      ] },
      { id: "3.2.6", title: "Data structures", points: [
        P("3.2.6", "Data structures", "Store and use data in arrays and records, including one- and two-dimensional arrays."),
      ] },
      { id: "3.2.8", title: "String handling operations in a programming language", points: [
        P("3.2.8", "String handling operations in a programming language", "Handle strings in a program: length, position, substrings, joining and converting."),
      ] },
      { id: "3.2.9", title: "Random number generation in a programming language", points: [
        P("3.2.9", "Random number generation in a programming language", "Generate random numbers in a program and use them."),
      ] },
      { id: "3.2.10", title: "Structured programming and subroutines", points: [
        P("3.2.10", "Structured programming and subroutines", "Break programs into subroutines with parameters and return values, and use local and global variables."),
      ] },
      { id: "3.2.11", title: "Robust and secure programming", points: [
        P("3.2.11", "Robust and secure programming", "Write programs that cope with bad input and misuse, using validation, authentication and testing."),
      ] },
    ] },
    { id: "3.3", title: "Fundamentals of data representation", groups: [
      { id: "3.3.1", title: "Number bases", points: [
        P("3.3.1", "Number bases", "Number bases used in computing: decimal, binary and hexadecimal."),
      ] },
      { id: "3.3.2", title: "Converting between number bases", points: [
        P("3.3.2", "Converting between number bases", "Convert between decimal, binary and hexadecimal."),
      ] },
      { id: "3.3.3", title: "Units of information", points: [
        P("3.3.3", "Units of information", "Units of information, from bits and bytes up to terabytes, and how to compare them."),
      ] },
      { id: "3.3.4", title: "Binary arithmetic", points: [
        P("3.3.4", "Binary arithmetic", "Add binary numbers, shift them and understand overflow."),
      ] },
      { id: "3.3.5", title: "Character encoding", points: [
        P("3.3.5", "Character encoding", "How characters are stored in binary using character sets such as ASCII and Unicode."),
      ] },
      { id: "3.3.6", title: "Representing images", points: [
        P("3.3.6", "Representing images", "How images are stored as pixels, with resolution and colour depth, and how file size follows from them."),
      ] },
      { id: "3.3.7", title: "Representing sound", points: [
        P("3.3.7", "Representing sound", "How sound is stored by sampling, and how sample rate and bit depth affect quality and size."),
      ] },
      { id: "3.3.8", title: "Data compression", points: [
        P("3.3.8", "Data compression", "Why and how data is compressed, including lossy and lossless methods."),
      ] },
    ] },
    { id: "3.4", title: "Computer systems", groups: [
      { id: "3.4.2", title: "Boolean logic", points: [
        P("3.4.2", "Boolean logic", "Logic gates, truth tables and simple logic circuits and expressions."),
      ] },
      { id: "3.4.3", title: "Software classification", points: [
        P("3.4.3", "Software classification", "The kinds of software, such as system and application software, and what each does."),
      ] },
      { id: "3.4.4", title: "Classification of programming languages and translators", points: [
        P("3.4.4", "Classification of programming languages and translators", "Low-level and high-level languages, and how compilers, interpreters and assemblers translate them."),
      ] },
      { id: "3.4.5", title: "Systems architecture", points: [
        P("3.4.5", "Systems architecture", "How a computer is built and works: CPU components, the fetch-decode-execute cycle, memory and storage."),
      ] },
    ] },
    { id: "networks", title: "Fundamentals of computer networks", groups: [
      { id: "3.5", title: "Fundamentals of computer networks", points: [
        P("3.5", "Fundamentals of computer networks", "How computers are connected: network types and topologies, protocols, layers and how data is sent and kept secure."),
      ] },
    ] },
    { id: "3.6", title: "Cyber security", groups: [
      { id: "3.6.1", title: "Fundamentals of cyber security", points: [
        P("3.6.1", "Fundamentals of cyber security", "What cyber security is and why networks and data need protecting."),
      ] },
      { id: "3.6.2", title: "Cyber security threats", points: [
        P("3.6.2", "Cyber security threats", "The main threats to computer systems and data, and how they work."),
        P("3.6.2.1", "Social engineering", "Social engineering: tricking people into giving away access or data, such as by phishing."),
        P("3.6.2.2", "Malicious code (malware)", "Malicious code such as viruses, worms and ransomware, and what each does."),
      ] },
      { id: "3.6.3", title: "Methods to detect and prevent cyber security threats", points: [
        P("3.6.3", "Methods to detect and prevent cyber security threats", "Ways to detect and prevent threats, such as penetration testing, firewalls, encryption and passwords."),
      ] },
    ] },
    { id: "3.7", title: "Relational databases and structured query language", groups: [
      { id: "3.7.1", title: "Relational databases", points: [
        P("3.7.1", "Relational databases", "What a relational database is: tables, records, fields and keys, and how tables link."),
      ] },
      { id: "3.7.2", title: "Structured query language (SQL)", points: [
        P("3.7.2", "Structured query language (SQL)", "Use SQL to retrieve, insert, update and delete data."),
      ] },
    ] },
    { id: "impacts", title: "Ethical, legal and environmental impacts", groups: [
      { id: "3.8", title: "Ethical, legal and environmental impacts", points: [
        P("3.8", "Ethical, legal and environmental impacts", "The ethical, legal and environmental effects of digital technology on individuals, organisations and society."),
      ] },
    ] },
  ],
};
