/**
 * js/data/impact-shown.js
 * 13 Dec 2026 v1
 *
 * IMPACT-HIDDEN (Graeme, 13 Dec: "Hide voting is not live"; asked whether
 * to hide the whole page or soften one line, he chose "Hide Your impact").
 * Your impact explains voting for causes, which is not live; removing only
 * its "Voting is not live yet" line would read as if people could vote now.
 * So until voting is ready, Your impact is not offered anywhere: not the
 * Settings rows, not the Help answer that points to it, not the Plan
 * table's line about it. Credits still count in the background
 * (store.community.credits), so nothing is lost. To show it again: true.
 */
export const IMPACT_SHOWN = false;
