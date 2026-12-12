// Gradify Life: the twelve areas of a life, and what each one can hold (docs/product/LIFEOS.md).
//
// Every area feeds the one engine (kit/life/model.js): an area is a label, an icon and a list of record types it
// offers, never its own mini-app with its own tasks or reminders. A bill (Finances), a chore (Home) and a revision
// block (Education) are all "actionable" records, so Today, the radar, the briefing and search treat them alike.
//
// Colour means one thing everywhere (STATUS): teal is on track or progress, amber caution, red critical, blue
// information, grey neutral. An area's own `hue` is only an identity tint on its card in the deck, never a status.
// Pure: no DOM, no storage (tests/life.test.mjs).

/** status colours: the meaning is fixed, the CSS tokens are in kit/app/life.css (--life-ok, --life-warn, …) */
export const STATUS = Object.freeze({
  ok: { label: "On track", token: "--life-ok" },
  caution: { label: "Needs a look", token: "--life-warn" },
  critical: { label: "Urgent", token: "--life-bad" },
  info: { label: "For information", token: "--life-info" },
  neutral: { label: "Quiet", token: "--life-mute" },
});

// record types: kind is one of the five primitives (kit/life/model.js), fields are what the add form asks for
const T = (type, label, kind, fields = [], extra = {}) => ({ type, label, kind, fields, ...extra });
export const TYPES = Object.freeze({
  task: T("task", "Task", "actionable", ["due", "mins", "priority", "load"]),
  errand: T("errand", "Errand", "actionable", ["due", "mins", "place"]),
  bill: T("bill", "Bill", "actionable", ["due", "amount", "recur"], { sensitive: true }),
  subscription: T("subscription", "Subscription", "entity", ["amount", "recur", "renews"], { sensitive: true }),
  account: T("account", "Account", "entity", ["amount"], { sensitive: true }),
  transaction: T("transaction", "Spending", "metric", ["amount", "when"], { sensitive: true }),
  budget: T("budget", "Budget", "container", ["amount", "recur"], { sensitive: true }),
  habit: T("habit", "Habit", "actionable", ["recur", "mins", "minimum"]),
  routine: T("routine", "Routine", "container", ["recur", "mins"]),
  event: T("event", "Event", "temporal", ["start", "mins", "place", "travel"]),
  appointment: T("appointment", "Appointment", "temporal", ["start", "mins", "place", "travel"]),
  workout: T("workout", "Workout", "temporal", ["start", "mins"]),
  sleep: T("sleep", "Sleep", "metric", ["value", "when"], { unit: "h", sensitive: true }),
  mood: T("mood", "Mood or energy", "metric", ["value", "when"], { unit: "/5", sensitive: true }),
  weight: T("weight", "Weight", "metric", ["value", "when"], { unit: "kg", sensitive: true }),
  medication: T("medication", "Medication", "actionable", ["recur", "due"], { sensitive: true }),
  goal: T("goal", "Goal", "container", ["due", "target", "why"]),
  project: T("project", "Project", "container", ["due", "amount"]),
  milestone: T("milestone", "Milestone", "actionable", ["due"]),
  trip: T("trip", "Trip", "container", ["start", "end", "amount", "place"]),
  booking: T("booking", "Booking", "temporal", ["start", "ref", "place"]),
  person: T("person", "Person", "entity", ["birthday", "every"], { sensitive: true }),
  document: T("document", "Document", "entity", ["expires", "ref"]),
  item: T("item", "Household item", "entity", ["stock", "warranty", "room", "amount"]),
  shopping: T("shopping", "Shopping", "actionable", ["amount"]),
  wardrobe: T("wardrobe", "Wardrobe item", "entity", ["amount", "wears"]),
  meal: T("meal", "Meal", "temporal", ["start"]),
  recipe: T("recipe", "Recipe", "entity", ["mins"]),
  application: T("application", "Application", "actionable", ["due", "ref"]),
  skill: T("skill", "Skill", "container", ["target"]),
  reading: T("reading", "Reading", "actionable", ["mins"]),
  note: T("note", "Note", "entity", []),
  journal: T("journal", "Journal entry", "metric", ["value"], { unit: "/5", sensitive: true }),
  decision: T("decision", "Decision", "entity", ["why"]),
  memory: T("memory", "Milestone or memory", "temporal", ["start"]),
  season: T("season", "Life season", "container", ["start", "end"]),
  vision: T("vision", "Future self", "container", ["why"]),
  // health depth
  heartrate: T("heartrate", "Resting heart rate", "metric", ["value", "when"], { unit: "bpm", sensitive: true }),
  steps: T("steps", "Steps", "metric", ["value", "when"], { unit: "steps", sensitive: true }),
  symptom: T("symptom", "Symptom", "metric", ["value", "when"], { unit: "/5 severity", sensitive: true }),
  allergy: T("allergy", "Allergy or condition", "entity", [], { sensitive: true }),
  water: T("water", "Water", "metric", ["value", "when"], { unit: "glasses", sensitive: true }),
  caffeine: T("caffeine", "Caffeine", "metric", ["value", "when"], { unit: "drinks", sensitive: true }),
  // money depth
  debt: T("debt", "Debt or loan", "entity", ["amount", "rate", "payment"], { sensitive: true }),
  asset: T("asset", "Savings or asset", "entity", ["amount"], { sensitive: true }),
  // home and lifestyle depth
  meter: T("meter", "Meter reading", "metric", ["value", "when", "utility"], { unit: "" }),
  order: T("order", "Order or delivery", "actionable", ["due", "amount", "carrier", "tracking", "returnBy"]),
  product: T("product", "Beauty or care product", "entity", ["opened", "pao", "stock"]),
  wish: T("wish", "Wishlist", "entity", ["amount", "place"]),
});

// the twelve areas, in the order the onboarding offers them
const D = (id, label, icon, hue, types, extra = {}) => ({ id, label, icon, hue, types, ...extra });
export const DOMAINS = Object.freeze([
  D("time", "Time & productivity", "clock", "4641ff", ["task", "event", "project", "note"], { blurb: "Your calendar, tasks and focus time" }),
  D("health", "Health & fitness", "heartbeat", "40d4b1", ["workout", "sleep", "mood", "weight", "appointment", "medication", "heartrate", "steps", "symptom", "allergy", "water", "caffeine"], { sensitive: true, blurb: "Sleep, training, appointments, how you feel" }),
  D("finance", "Finances", "coins", "ffc002", ["bill", "subscription", "budget", "transaction", "account", "debt", "asset"], { sensitive: true, blurb: "Bills, budgets, spending and renewals" }),
  D("career", "Career", "briefcase", "8c27ca", ["application", "task", "skill", "project"], { blurb: "Applications, skills and work projects" }),
  D("education", "Education", "cap", "f055dd", ["task", "reading", "milestone", "skill"], { blurb: "Courses, revision and deadlines in Gradify" }),
  D("relationships", "Relationships", "people", "e52153", ["person", "event", "task"], { sensitive: true, blurb: "People who matter, birthdays, plans" }),
  D("home", "Home", "home", "ff5600", ["item", "errand", "task", "shopping", "meter", "order"], { blurb: "Chores, supplies, repairs and warranties" }),
  D("lifestyle", "Lifestyle", "palette", "f055dd", ["meal", "recipe", "wardrobe", "shopping", "event", "product", "wish", "order"], { blurb: "Meals, wardrobe, hobbies and experiences" }),
  D("goals", "Goals", "trophy", "40d4b1", ["goal", "milestone", "vision", "decision"], { blurb: "Ambitions, milestones and who you're becoming" }),
  D("travel", "Travel", "globe", "4641ff", ["trip", "booking", "document", "task"], { blurb: "Trips, bookings, documents and packing" }),
  D("admin", "Personal admin", "shield", "a3a3a3", ["document", "task", "subscription", "note"], { blurb: "Documents, renewals and paperwork" }),
  D("habits", "Habits", "flame", "ff5600", ["habit", "routine"], { blurb: "Routines that keep the rest running" }),
]);

export const DOMAIN_IDS = DOMAINS.map((d) => d.id);
export const domainOf = (id) => DOMAINS.find((d) => d.id === id) || null;
export const typeOf = (t) => TYPES[t] || TYPES.task;
/** an area or type holding information most people would call private: health, money, the people in their life */
export const isSensitive = (domain, type) => Boolean(domainOf(domain)?.sensitive || TYPES[type]?.sensitive);

// words that point a captured line at an area (kit/life/capture.js); the first match wins, in this order
export const DOMAIN_WORDS = [
  ["finance", /\b(bill|pay|paid|rent|mortgage|invoice|council tax|subscription|bank|budget|£|\$|€|insurance|direct debit|refund|tax)\b/i],
  ["health", /\b(gp|doctor|dentist|optician|physio|gym|run|workout|yoga|swim|sleep|meds?|medication|prescription|pharmacy|hospital|therapy|vaccine)\b/i],
  ["travel", /\b(flight|fly|train to|airport|hotel|passport|visa|trip|holiday|check.?in|boarding|airbnb)\b/i],
  ["relationships", /\b(birthday|anniversary|mum|dad|mom|nan|gran|sister|brother|friend|partner|wedding|catch up|call [A-Z]|card for|gift|present)\b/i],
  ["career", /\b(interview|cv|resume|cover letter|application|apply|recruiter|linkedin|promotion|portfolio|client|meeting)\b/i],
  ["education", /\b(revise|revision|exam|essay|lecture|seminar|assignment|coursework|dissertation|flashcards?|study|module|homework|lesson)\b/i],
  ["home", /\b(clean|hoover|vacuum|laundry|bins?|boiler|plumber|repair|fix|groceries|milk|bread|toilet roll|washing|dishwasher|filter)\b/i],
  ["lifestyle", /\b(recipe|cook|dinner|lunch|meal|outfit|clothes|concert|cinema|book club|hobby|guitar|paint)\b/i],
  ["admin", /\b(form|renew|licence|license|council|document|paperwork|post office|letter|register|vote)\b/i],
  ["habits", /\b(every day|daily|each morning|each night|habit|routine|streak)\b/i],
  ["goals", /\b(goal|ambition|save up|by (january|february|march|april|may|june|july|august|september|october|november|december))\b/i],
];
