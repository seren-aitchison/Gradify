// What's switched on in Gradify AI's newer tools. Everything here ships built and OFF; the owner switches each one on.
//
// PHOTO_MARK_LIVE   The "Mark my answer" page (#/mark) offers photo marking, and the AI tools hub links to it. Turn it on
//                   after the photo-mark function is deployed AND its server secret GRADIFY_PHOTO_MARK is "on"; the two are
//                   separate switches so the cost can be started and stopped without a release (docs/PHOTO-MARKING.md).
//                   While it is off, #/mark explains that it isn't available yet and nothing is sent anywhere.
export const PHOTO_MARK_LIVE = false;
