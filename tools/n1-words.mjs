/**
 * tools/n1-words.mjs
 * 03 Dec 2026 v1
 *
 * N1 WORDING FIXES, part 1 (overnight queue N1; Graeme's "yes, before
 * testers", 2 Dec 2026; step 13 items 4, 5, 6 and 9). The approved word
 * changes on Free screens that the byte-for-byte gates hold against older
 * builds (verify-one-look TEST 4, verify-path-progress TEST 5), each as it
 * was and as it is, by screen. Those gates make these changes to the OLD
 * drawing only, and first check that each "was" is in the old drawing
 * exactly once, so any other change is still red and a change that no
 * longer applies is red too. verify-n1-wording checks the new words on
 * their own. Not a gate (no "verify-" in its name).
 */
export const N1_WORDS = {
  "community-impact": [
    // No five percent promise until charity agreements exist.
    [/Five percent of everything Alongside earns goes to causes this\s+community chooses\. /, ""],
    [/\n      <!-- The commitment, stated as a fact about the business rather[\s\S]*?<\/section>\n/, ""],
    // noreferrer on How this works.
    [/(href="https:\/\/buildnewhabits\.co\.uk\/impact\/"\s+target="_blank" rel=")noopener"/, '$1noopener noreferrer"'],
  ],
  privacy: [
    ["your check-ins (energy, mood, and sleep if you add it)", "your check-ins (energy and mood)"],
    ["anything you told me can be changed in Settings", "your details, sore areas and goals can be changed in Settings. A journal entry can’t be changed, only deleted"],
  ],
  upgrade: [
    [/When payment starts, there will be thirty days before you pay anything,\s+and you can cancel before then without being charged\. I(&rsquo;|’)ll show you\s+the payment terms and ask you to agree to them first\./,
     "When payment starts, I’ll show you the payment terms and ask you\n          to agree to them first."],
    ["When payment starts. Free during the beta.", "When payment starts."],
    [/<section class="upgrade-block" aria-label="Where the money goes">[\s\S]*?<\/section>\n\n      /, ""],
  ],
};

/** How many times each "was" is in the old drawing (each must be 1). */
export const n1Counts = (screen, html) => (N1_WORDS[screen] || []).map(([was]) =>
  typeof was === "string" ? html.split(was).length - 1 : (html.match(new RegExp(was.source, "g")) || []).length);

/** The old drawing with N1's approved words in place. */
export const withN1Words = (screen, html) => (N1_WORDS[screen] || []).reduce((h, [was, now]) => h.replace(was, now), html);
