// What's switched on in Gradify AI's newer tools. Everything here ships built and OFF; the owner switches each one on.
//
// PHOTO_MARK_LIVE   The "Mark my answer" page (#/mark) offers AI marking as well as marking it yourself. Turn it on
//                   after the photo-mark function is deployed AND its server secret GRADIFY_PHOTO_MARK is "on"; the two are
//                   separate switches so the cost can be started and stopped without a release (docs/PHOTO-MARKING.md).
//                   While it is off, learners mark their own answer there and nothing is sent anywhere.
export const PHOTO_MARK_LIVE = false;
