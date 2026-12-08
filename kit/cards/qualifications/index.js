// The Qualifications card: the record of what the learner has earned (./record.js), its expiry dates and UCAS points,
// and the deadlines that come with it. Its screen is #/qualifications (kit/app/record-views.js).
import { recordFace } from "./record.js";

export function qualificationsFace({ offering = null, deadline = null, quals = [] } = {}) {
  return recordFace({ quals, deadline, offering });
}
export { qualificationsFace as todayFace };
