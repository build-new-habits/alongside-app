/**
 * js/data/aims.js
 * 13 Dec 2026 v9
 *
 * v9 - The weight and shape aims are released (Graeme, 13 Dec: "Don't wait
 *   for the reviewer"), into AIMS.list, adultOnly (never in the 16-17
 *   version), after an independent check: Change shape slowly, and be kind
 *   to yourself along the way (was "without hating it"), with Knowing when
 *   to stop in place of Showing up when you don't feel like it; Look and
 *   feel stronger as approved. HELD_AIMS is empty.
 *
 * 06 Nov 2026 v8
 *
 * v8 - P-28 FINISH. Mind strands no longer carry `movements` (the old In
 *   Step room's four movements). Nothing ever read them, and the movements
 *   themselves were retired in v707 (archived: BNH-Files Archive/P-28 In
 *   Step Environment/aims_v7_with-movements_06nov2026.js). A mind strand is
 *   lit by a breathing, mindful or quiet practice (arc-readback.js, W5-15),
 *   which is what makes it more than a label. No label, aim or strand
 *   changed.
 *
 * v7 - P-15 ARC-AIMS-BUILD (P-11 traced, P-14 approved by Graeme, 31 Oct:
 *   Product/alongside_arc_aims_31oct2026_v2.md). Five aims join the list:
 *   Find something I actually enjoy; Stay well as I get older; Ride or swim
 *   further, comfortably; Get ready for something I've signed up for; Have
 *   something to do with other people. Existing strands only. Three
 *   situations come from a goal chosen in getting started and count double,
 *   as "settling" does: "enjoying" (Enjoy exercise), "endurance" (Run a 10K,
 *   Improve cycling, Improve swimming) and "shape" (Lose weight, Tone up,
 *   Build muscle). HELD_AIMS: the two weight and shape aims, Change shape
 *   slowly, without hating it and Look and feel stronger, built and
 *   approved but held out of the list until the clinical adviser has read
 *   them (Safeguarding Policy v14 §3, §8). Nothing offers, finds or stores
 *   a held aim until it is moved into the list.
 *
 * 17 Oct 2026 v6
 *
 * v6 - W6-13 ARC-STRESS (Wave 6, persona 2.4). A "settling" situation,
 *   from the goals Reduce stress or Sleep better (or Stress listed): the
 *   winding-down aims (Wind down properly, Be steadier in myself, Have
 *   something left by the evening, Stop carrying my day in my shoulders)
 *   rank first, a stated goal counting double. With Stress and both
 *   goals, her first eight were all performance. Ranking only: nothing is
 *   pre-filled (ARC-1), and the full list is one tap away.
 *
 * 02 Oct 2026 v5
 *
 * v5 - W5-15 ARC-TRUE. Aims about the back (needsArea) lead only when a back
 *   area is listed; aimsFor() takes the listed areas and puts the others
 *   last, never removing them.
 *
 * 02 Oct 2026 v4
 *
 * v4 - W4-10 TIREDNESS-PROMISE. situationsFor marks managing (and sport) for
 *   sore areas only: tiredness or stress listed in getting started no longer
 *   leads the Plan's arcs with injury aims.
 *
 * 29 Sep 2026 v3
 *
 * v3 - P0, SCOPE-MINOR. "Build back gently after being ill" is "Get going again after being unwell".
 *
 * 03 Sep 2026 v2
 *
 * v2 - SITUATIONS. Rewritten after device testing.
 *
 *   v1 showed the SAME FIFTEEN AIMS TO EVERYBODY. A ninety-year-old and
 *   a competitive sprinter got an identical menu including "reach the
 *   top shelf without it being a whole thing". That is the goals fault
 *   repeating one level up: an unactionable list replaced with an
 *   unresponsive one.
 *
 *   Worse, and this is what exposed it -- GRAEME WAS NOT IN HIS OWN
 *   VOCABULARY. Persona 2.1: 46, trains, herniated disc and hamstring,
 *   wants strength and core so football and tennis stop hurting. The
 *   closest v1 offered was "carry the shopping without my back going".
 *   Too long AND missing real people is the worst combination, and it
 *   happened because v1 was written from four personas out of seventeen.
 *
 *   v2 is written against the whole persona matrix (05 Jul 2026 v2) and
 *   both 76-year-olds, the national-standard sprinter, the post-cardiac
 *   beginner, the ADHD and autistic adults, the time-poor parent, and
 *   the blank-slate 30-year-old with nothing to personalise against.
 *
 *   FILTERING, NOT JUST RANKING. Graeme, 3 Sep: "if you're asking more
 *   than ten questions to anybody you're asking too many". Ranking
 *   thirty-four aims still shows thirty-four. So each aim declares the
 *   SITUATIONS it suits, situations are derived from data the app
 *   already holds, and a person sees the ones that fit -- capped, with
 *   "show me all of them" always available.
 *
 *   WHAT FILTERING MUST NEVER DO. It must never remove an aim because
 *   of somebody's age or condition. That is the app deciding what a
 *   person is allowed to want, and this audience gets that judgement
 *   everywhere else already. Everything stays reachable one tap away,
 *   and verify-aims asserts it.
 *
 * 03 Sep 2026 v1
 *
 * AIM-VOCAB. What somebody can be working towards, and what feeds it.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  WHY A VOCABULARY AND NOT FREE TEXT
 * ─────────────────────────────────────────────────────────────────────
 *
 * If somebody types "get off the floor unaided", nothing here can turn
 * that into hips, ankles and leg strength. So aims are chosen, and each
 * aim carries the strands that feed it. That is also how a coach
 * actually works: they do not invent the strands on the spot, they know
 * what feeds a sprint start and propose from it.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  AN AIM IS A CAPABILITY, NEVER A METRIC, AND NEVER HAS A DATE
 * ─────────────────────────────────────────────────────────────────────
 *
 * "Get off the floor without using my hands." Not "improve mobility",
 * which the coach cannot act on -- and which is exactly why the old
 * onboarding goals did nothing: traced 3 Sep, "get stronger" and
 * "improve flexibility" shared 48% of their exercise pool and the coach
 * spoke identical words for both.
 *
 * There is no "by when" anywhere in this file and there must never be.
 * A date is a thing you fail on a Tuesday.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  A STRAND MAY BE A MIND STRAND OUTRIGHT
 * ─────────────────────────────────────────────────────────────────────
 *
 * Not a hidden layer under a physical strand, not a warm-down garnish.
 * For getting off the floor, fear of falling is frequently the actual
 * limiting factor, and a physiotherapist would say so.
 *
 * The arc spec recorded itself falling into exactly this trap: its
 * worked table listed a mind strand and its illustration then used
 * three physical ones and quietly dropped it. Assertion 4 of
 * verify-aims.mjs exists because of that, and it will fail if mind
 * strands thin out as aims are added.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  PROVISIONAL
 * ─────────────────────────────────────────────────────────────────────
 *
 * Ours, not a clinician's, exactly like stretch-goal-zones.js. Same
 * safety property and it is the reason this is shippable: strands only
 * EMPHASISE. Conditions, soreness, equipment and the difficulty ceiling
 * all filter before any of this is consulted, so a wrong row produces a
 * less useful session, never an unsafe one.
 */

import { bodyAreasOf } from "./conditions.js";

/**
 * STRANDS. Each names what it actually does to a session.
 *
 *   kind: "body" | "mind"
 *   zones:        stretch zones this leans towards (STRETCH_ZONES ids)
 *   sessionTypes: SESSION_TYPES ids this suits
 *
 * A mind strand carries no zones and no session types: a practice lights it
 * (arc-readback.js). A body strand carries
 * zones and/or sessionTypes. Nothing carries both sets, because a strand
 * that did would be two strands.
 */
export const STRANDS = {
  // ── Body ─────────────────────────────────────────────────────────
  "hip-range":        { label: "Hip range",             kind: "body", zones: ["hips", "glutes"],                  sessionTypes: ["mobility", "stretch"] },
  "ankle-range":      { label: "Ankle range",           kind: "body", zones: ["calves-ankles"],                   sessionTypes: ["mobility", "stretch"] },
  "hamstring-range":  { label: "Hamstring range",       kind: "body", zones: ["hamstrings"],                      sessionTypes: ["stretch", "mobility"] },
  "upper-back-range": { label: "Upper back and chest",  kind: "body", zones: ["upper-back", "chest"],             sessionTypes: ["mobility", "stretch"] },
  "neck-shoulders":   { label: "Neck and shoulders",    kind: "body", zones: ["neck-shoulders", "upper-back"],    sessionTypes: ["stretch", "mobility"] },
  "leg-strength":     { label: "Leg strength",          kind: "body", zones: [],                                  sessionTypes: ["lower", "glute", "full"] },
  "upper-strength":   { label: "Upper body strength",   kind: "body", zones: [],                                  sessionTypes: ["upper", "full"] },
  "trunk-strength":   { label: "Trunk strength",        kind: "body", zones: [],                                  sessionTypes: ["core", "full"] },
  "hip-hinge":        { label: "Bending and lifting",   kind: "body", zones: ["hamstrings", "lower-back"],        sessionTypes: ["lower", "core"] },
  "aerobic-base":     { label: "Staying-power",         kind: "body", zones: [],                                  sessionTypes: ["cardio", "full"] },
  "balance":          { label: "Balance",               kind: "body", zones: ["calves-ankles", "hips"],           sessionTypes: ["mobility", "core"] },
  "getting-going":    { label: "Getting going again",   kind: "body", zones: ["hips", "upper-back"],              sessionTypes: ["mobility", "full"] },

  // ── Mind ─────────────────────────────────────────────────────────
  // These are strands in their own right. See the header.
  "confidence-floor": { label: "Confidence about getting down and up", kind: "mind" },
  "pacing":           { label: "Pacing yourself",                      kind: "mind" },
  "being-outside":    { label: "Being outside more",                   kind: "mind" },
  "winding-down":     { label: "Winding down",                         kind: "mind" },
  "meeting-people":   { label: "Meeting people as they are",           kind: "mind" },
  "self-kindness":    { label: "Being fair to yourself",               kind: "mind" },
  "steadiness":       { label: "Staying steady when things shift",     kind: "mind" },
  "trusting-body":    { label: "Trusting your body again",             kind: "mind" },
  "not-overdoing":    { label: "Knowing when to stop",                 kind: "mind" },
  "showing-up":       { label: "Showing up when you don't feel like it", kind: "mind" },
  "at-home-in-body":  { label: "Feeling at home in your body",         kind: "mind" },

  // ── Body, added in v2 for the personas v1 missed ─────────────────
  "power":            { label: "Power and speed",          kind: "body", zones: [],                              sessionTypes: ["lower", "full", "cardio"] },
  "sport-specific":   { label: "Staying match-fit",        kind: "body", zones: ["hips", "hamstrings"],           sessionTypes: ["full", "cardio", "lower"] },
  "load-tolerance":   { label: "Handling more load",       kind: "body", zones: [],                              sessionTypes: ["lower", "upper", "full"] },
  "back-resilience":  { label: "A back that copes",        kind: "body", zones: ["lower-back", "hips"],           sessionTypes: ["core", "mobility"] },
  "shoulder-health":  { label: "Shoulders that behave",    kind: "body", zones: ["neck-shoulders", "upper-back"], sessionTypes: ["upper", "mobility"] },
  "keep-walking":     { label: "Keeping walking",          kind: "body", zones: ["calves-ankles", "hips"],        sessionTypes: ["cardio", "mobility"] },
  "gentle-capacity":  { label: "A bit more in the tank",   kind: "body", zones: [],                              sessionTypes: ["cardio", "mobility"] },
};

/**
 * SITUATIONS. Derived from what the app already knows -- never asked
 * again, because asking for something already stored is how a nine-step
 * onboarding happens.
 *
 * "everyday" is on most aims deliberately: it is the fallback that stops
 * anybody being shown an empty list, and the reason no aim is unreachable.
 */
export const SITUATIONS = [
  "starting",    // little or no current activity, no athletic past
  "returning",   // coming back after injury, illness, burnout or a long gap
  "managing",    // living with a condition
  "training",    // already active, wants more capacity
  "sport",       // plays something, or wants to again
  "later-life",  // 55+, where balance, bone health and staying mobile lead
  "desk",        // sedentary working day
  "settling",    // W6-13: said they want less stress or better sleep
  "enjoying",    // v7: said they want to enjoy exercise (a goal)
  "endurance",   // v7: said they want a 10K, to ride or to swim (a goal)
  "shape",       // v7: said they want to lose weight, tone up or build muscle (a goal); only held aims use it yet
  "everyday",    // available to anybody
];

/**
 * AIMS. Each offers its candidate strands; the person chooses up to
 * three. Ordering matters -- it is the order the coach proposes in.
 *
 * EVERY AIM OFFERS AT LEAST ONE MIND STRAND. Not decoration: it is what
 * stops the mind side quietly becoming a garnish as this file grows.
 */
export const AIMS = {
  provisional: true,
  sourcedFrom: "Build New Habits, 03 Sep 2026. Not clinically reviewed.",
  maxStrands: 3,

  // ORDER IS LOAD-BEARING. Ties are broken by position, and with one
  // situation matching there are more ties than slots -- "fit something
  // in on the days I only have twenty minutes" sat 25th and therefore
  // never appeared for anybody, despite being persona 2.16's own aim.
  // Within each group, the most broadly useful aim comes first.
  list: [
    // ── Getting back to something ────────────────────────────────
    {
      id: "sport-without-flaring",
      label: "Get back to my sport without my back flaring up",
      // PERSONA 2.1, and the aim v1 did not have. Graeme, 3 Sep: "get a
      // little bit stronger so they can cope with the demands of playing
      // football or tennis, develop their core." The mind strand is
      // second because trusting the back again is usually what actually
      // stops people, not the back itself.
      // NOT tagged "managing" alone: a post-cardiac beginner was being
      // offered this because she has a condition. It is for people who
      // play something, or want to again.
      situations: ["returning", "sport", "training"],
      // W5-15. About a body part: leads only when that area is listed.
      needsArea: ["lower-back", "upper-back", "sciatica"],
      strands: ["back-resilience", "trusting-body", "trunk-strength", "leg-strength", "sport-specific"],
    },
    {
      id: "back-to-it",
      label: "Get back to moving after a long gap",
      situations: ["returning", "starting", "everyday"],
      strands: ["getting-going", "self-kindness", "pacing", "hip-range"],
    },
    {
      id: "after-illness",
      label: "Get going again after being unwell",
      // Persona 2.5, post-cardiac. "Gently" is in the label because the
      // fear of overdoing it is the barrier, not the exercise.
      situations: ["returning", "managing", "starting"],
      strands: ["gentle-capacity", "not-overdoing", "pacing", "keep-walking"],
    },
    {
      id: "injury-confidence",
      label: "Move without worrying I'll set something off",
      situations: ["returning", "managing"],
      strands: ["trusting-body", "not-overdoing", "getting-going", "back-resilience"],
    },

    // ── Starting, with nothing to build on ───────────────────────
    {
      id: "just-start",
      label: "Start something, and actually keep going",
      // Persona 2.12, the blank slate: no injury, no history, no goal.
      // The hardest case, because nothing else personalises for them.
      situations: ["starting", "everyday"],
      strands: ["showing-up", "getting-going", "gentle-capacity", "self-kindness"],
    },
    {
      id: "feel-at-home",
      label: "Feel more at home in my own body",
      // Persona 2.11: doesn't know how to exercise, comes through
      // mindfulness rather than the generator. A mind strand leads.
      situations: ["starting", "later-life", "everyday"],
      strands: ["at-home-in-body", "being-outside", "getting-going", "winding-down"],
    },

    // ── Daily life ───────────────────────────────────────────────
    {
      id: "floor-unaided",
      label: "Get off the floor without using my hands",
      situations: ["later-life", "starting", "everyday"],
      strands: ["hip-range", "confidence-floor", "leg-strength", "ankle-range"],
    },
    {
      id: "play-with-kids",
      label: "Get down on the floor and play, and get back up",
      situations: ["everyday", "returning"],
      strands: ["hip-range", "confidence-floor", "leg-strength", "self-kindness"],
    },
    {
      id: "stairs-easier",
      label: "Get up the stairs without stopping halfway",
      situations: ["starting", "later-life", "returning"],
      strands: ["leg-strength", "gentle-capacity", "pacing", "hip-range"],
    },
    {
      id: "carry-shopping",
      label: "Carry the shopping without my back going",
      situations: ["managing", "everyday", "later-life"],
      needsArea: ["lower-back", "upper-back", "sciatica"],   // W5-15
      strands: ["hip-hinge", "trunk-strength", "back-resilience", "not-overdoing", "leg-strength"],
    },
    {
      id: "lift-grandchild",
      label: "Pick up somebody I love without worrying about it",
      situations: ["later-life", "managing", "everyday"],
      strands: ["hip-hinge", "leg-strength", "confidence-floor", "trunk-strength"],
    },
    {
      id: "reach-overhead",
      label: "Reach the top shelf without it being a whole thing",
      situations: ["later-life", "managing", "everyday"],
      strands: ["upper-back-range", "shoulder-health", "upper-strength", "self-kindness"],
    },

    // ── Desk life ────────────────────────────────────────────────
    {
      id: "desk-comfort",
      label: "Get through a day at a desk without seizing up",
      situations: ["desk", "everyday", "starting"],
      strands: ["upper-back-range", "neck-shoulders", "winding-down", "hip-range"],
    },
    {
      id: "neck-shoulders-ease",
      label: "Stop carrying my day in my shoulders",
      situations: ["desk", "everyday", "settling"],
      strands: ["neck-shoulders", "winding-down", "shoulder-health", "upper-back-range"],
    },

    // ── Later life ───────────────────────────────────────────────
    {
      id: "keep-walking-far",
      label: "Keep walking as far as I do now",
      // Persona 2.10: frail, walks, not otherwise engaged. The aim is
      // to KEEP something, not gain it -- which is what he actually
      // wants and what almost no fitness app offers.
      // Also "starting": somebody frail and lightly active IS starting,
      // and tagging only later-life left persona 2.10 ranked below eight
      // aims that matched two situations — including getting off the
      // floor unaided, which is not what he asked for.
      situations: ["later-life", "starting", "managing", "everyday"],
      strands: ["keep-walking", "balance", "leg-strength", "being-outside"],
    },
    {
      id: "steady-on-feet",
      label: "Feel steadier on my feet",
      situations: ["later-life", "managing", "returning"],
      strands: ["balance", "ankle-range", "confidence-floor", "leg-strength"],
    },
    {
      id: "stay-independent",
      label: "Keep doing things for myself",
      situations: ["later-life", "managing"],
      strands: ["leg-strength", "balance", "confidence-floor", "trusting-body"],
    },

    // ── Already training ─────────────────────────────────────────
    {
      id: "fit-it-in",
      label: "Fit something in on the days I only have twenty minutes",
      // Persona 2.16: time-poor parent, not injured, not interested in
      // mindfulness, just starved of time.
      situations: ["training", "desk", "everyday"],
      strands: ["showing-up", "pacing", "aerobic-base", "getting-going"],
    },
    {
      id: "lift-heavier",
      label: "Lift heavier than I can now",
      // Persona 2.15: gym-literate, wants numbers to move. Named plainly
      // because dressing it up would read as evasive to her.
      situations: ["training", "sport"],
      strands: ["load-tolerance", "leg-strength", "not-overdoing", "upper-strength", "trunk-strength"],
    },
    {
      id: "run-5k-nonstop",
      label: "Run 5K without stopping",
      situations: ["training", "sport", "returning"],
      strands: ["aerobic-base", "ankle-range", "pacing", "hamstring-range"],
    },
    {
      id: "run-further",
      label: "Run further than I do now, comfortably",
      situations: ["training", "sport"],
      strands: ["aerobic-base", "hamstring-range", "pacing", "ankle-range"],
    },
    {
      id: "faster",
      label: "Get faster",
      // Persona 2.3 and 2.9: national-standard sprinter, academy
      // footballer. They exist, they are in the family, and v1 offered
      // them nothing at all.
      situations: ["training", "sport"],
      strands: ["power", "leg-strength", "hip-range", "not-overdoing"],
    },
    {
      id: "match-fit",
      label: "Stay fit enough for my sport all season",
      situations: ["sport", "training"],
      strands: ["sport-specific", "aerobic-base", "not-overdoing", "load-tolerance"],
    },
    {
      id: "stronger-core",
      label: "Build a core that actually holds me up",
      situations: ["training", "managing", "sport", "desk"],
      strands: ["trunk-strength", "back-resilience", "trusting-body", "hip-hinge", "leg-strength"],
    },
    {
      id: "injury-proof",
      label: "Stop picking up the same injuries",
      situations: ["sport", "training", "managing"],
      strands: ["not-overdoing", "hip-range", "hamstring-range", "load-tolerance"],
    },

    // ── Time, energy, life ───────────────────────────────────────
    {
      id: "energy-through-day",
      label: "Have something left by the evening",
      situations: ["desk", "starting", "everyday", "settling"],
      strands: ["gentle-capacity", "winding-down", "pacing", "being-outside"],
    },
    {
      id: "sleep-better",
      label: "Wind down properly at the end of a day",
      situations: ["everyday", "desk", "managing", "settling"],
      strands: ["winding-down", "neck-shoulders", "being-outside", "self-kindness"],
    },
    {
      id: "walk-further",
      label: "Walk further than I can now",
      situations: ["starting", "later-life", "returning", "everyday"],
      strands: ["keep-walking", "being-outside", "ankle-range", "pacing"],
    },

    // ── Mind-led ─────────────────────────────────────────────────
    {
      id: "outdoors-more",
      label: "Spend more of my life outdoors",
      situations: ["everyday", "starting", "later-life"],
      strands: ["being-outside", "gentle-capacity", "ankle-range", "steadiness"],
    },
    {
      id: "meet-people-better",
      label: "Be better with the people around me",
      situations: ["everyday"],
      strands: ["meeting-people", "being-outside", "winding-down", "getting-going"],
    },
    {
      id: "steadier-in-myself",
      label: "Be steadier in myself when things shift",
      situations: ["everyday", "managing", "returning", "settling"],
      strands: ["steadiness", "self-kindness", "winding-down", "being-outside"],
    },
    {
      id: "kinder-to-myself",
      label: "Stop being so hard on myself about all this",
      // Persona 2.8: burns hot and cold, unrealistic expectations. And
      // Jess, whose documented barrier is shame mechanics rather than
      // motivation. Naming it as an aim is the product's whole thesis.
      situations: ["everyday", "starting", "returning"],
      strands: ["self-kindness", "not-overdoing", "showing-up", "pacing"],
    },
    {
      id: "flexible-again",
      label: "Feel less stiff than I do",
      situations: ["everyday", "desk", "later-life", "starting"],
      strands: ["hip-range", "hamstring-range", "at-home-in-body", "upper-back-range", "neck-shoulders"],
    },

    // ── P-15, 31 Oct 2026 (P-11's gaps; Graeme approved the words) ──
    // At the end, so no earlier aim loses its place in a first eight;
    // the goal-derived situations lift each for the people who said it.
    {
      id: "enjoy-it",
      label: "Find something I actually enjoy",
      // P-11: no aim was about liking it. "Start something, and actually
      // keep going" is about keeping at it; this is about wanting to.
      situations: ["starting", "everyday", "returning", "enjoying"],
      strands: ["at-home-in-body", "being-outside", "gentle-capacity", "showing-up"],
    },
    {
      id: "stay-well",
      label: "Stay well as I get older",
      // P-11: nothing for somebody well who wants to stay that way. Not
      // medical: strength, staying-power and balance, the ordinary things.
      situations: ["everyday", "desk", "training", "later-life"],
      strands: ["leg-strength", "aerobic-base", "balance", "upper-strength", "showing-up"],
    },
    {
      id: "with-others",
      label: "Have something to do with other people",
      situations: ["everyday", "starting", "later-life", "returning"],
      strands: ["meeting-people", "being-outside", "showing-up", "getting-going"],
    },
    {
      id: "ride-swim-further",
      label: "Ride or swim further, comfortably",
      // P-11: getting started offers Improve cycling and Improve swimming,
      // and the arc only had running.
      situations: ["training", "sport", "everyday", "endurance"],
      strands: ["aerobic-base", "leg-strength", "shoulder-health", "hip-range", "pacing"],
    },
    {
      id: "signed-up",
      label: "Get ready for something I've signed up for",
      // A 10K, a half, a sportive, a swim. No date in the aim: the arc
      // never counts down (2b).
      situations: ["training", "sport", "endurance"],
      strands: ["aerobic-base", "load-tolerance", "pacing", "not-overdoing", "leg-strength"],
    },
    // The weight and shape aims, released 13 Dec (were HELD_AIMS). They
    // answer Lose weight, Tone up and Build muscle with no numbers and no
    // body talk. adultOnly: never offered in the 16-17 version (CAP Code
    // 13.3), which arc-setup.js filters. Independent check (13 Dec): the
    // label is kind, not "without hating it", and the strand is Knowing
    // when to stop, not Showing up when you don't feel like it (Beat: exercise
    // driven by should, or to control weight and shape, is a warning sign).
    {
      id: "change-shape",
      label: "Change shape slowly, and be kind to yourself along the way",
      adultOnly: true,
      situations: ["everyday", "starting", "training", "shape"],
      strands: ["leg-strength", "upper-strength", "aerobic-base", "self-kindness", "not-overdoing"],
    },
    {
      id: "look-feel-stronger",
      label: "Look and feel stronger",
      adultOnly: true,
      situations: ["training", "everyday", "shape"],
      strands: ["load-tolerance", "upper-strength", "leg-strength", "trunk-strength", "at-home-in-body"],
    },
  ],
};

/**
 * HELD_AIMS (v7) held the two weight and shape aims until the clinical
 * read. Released 13 Dec (Graeme: "Don't wait for the reviewer. We can do
 * that later if necessary."), after an independent check against Beat's
 * guidance on exercise and eating disorders and the CAP Code section 13:
 * they are in AIMS.list now (adultOnly), so nothing is held. Kept as an
 * empty list so older checks read the same.
 */
export const HELD_AIMS = [];

/**
 * The situations a person is in, from what is already stored. Nothing
 * here is asked -- asking again for something the app holds is how a
 * nine-step flow happens.
 */
export function situationsFor(store) {
  const out      = new Set(["everyday"]);
  const level    = store.get("fitnessLevel") || store.get("lifestyle.activityLevel") || null;
  const band     = store.get("ageBand");
  // W4-10: an everyday state (tiredness, stress) is not an injury to manage.
  const conds    = bodyAreasOf(store.get("conditions") || []);
  const returning = store.get("lifestyle.returningAfter");

  if (returning)                                   out.add("returning");
  if (conds.length)                                out.add("managing");
  if (["sedentary", "light"].includes(level))      out.add("starting");
  if (["active", "very-active", "moderate"].includes(level)) out.add("training");
  if (["55-64", "65-74", "75+"].includes(band))    out.add("later-life");
  // W6-13. Less stress or better sleep, as a goal, or Stress listed.
  const goals = (store.get("goals") || []).map(g => (typeof g === "string" ? g : g && g.id));
  if (goals.includes("reduce-stress") || goals.includes("sleep-better") || (store.get("conditions") || []).includes("anxiety")) out.add("settling");
  // v7 (P-15). Three more from a goal chosen in getting started.
  if (goals.includes("enjoy-exercise")) out.add("enjoying");
  if (goals.some(g => ["run-10k", "cycling", "swimming"].includes(g))) out.add("endurance");
  if (goals.some(g => ["lose-weight", "tone-up", "build-muscle"].includes(g))) out.add("shape");

  // Somebody active with a condition is usually trying to keep doing
  // their thing around it, which is a different situation from either
  // alone -- persona 2.1 sits exactly here.
  if (conds.length && ["active", "very-active", "moderate"].includes(level)) out.add("sport");

  // Desk is not stored anywhere yet. Left derivable rather than guessed:
  // the aims tagged "desk" all also carry "everyday", so nobody loses
  // them, and the tag starts working the day the field exists.
  return [...out];
}

/**
 * Aims to offer, most relevant first, capped.
 *
 * RANKS BY HOW MANY SITUATIONS MATCH, then filters -- so an aim written
 * for exactly this person's circumstances leads, and a universal one
 * fills behind it. Nothing is ever removed for age or condition: the
 * full list is one tap away and verify-aims asserts every aim stays
 * reachable.
 */
export function aimsFor(situations, limit = 8, areas = null) {
  const set = new Set(situations && situations.length ? situations : ["everyday"]);
  // W5-15. An aim about a body part (needsArea) goes to the back of the
  // list unless that area is listed: somebody with stress and no back
  // problem was offered "Get back to my sport without my back flaring up"
  // first. Never removed: the full list keeps it.
  const unlisted = a => Array.isArray(areas) && Array.isArray(a.needsArea) && !a.needsArea.some(x => areas.includes(x));

  // "everyday" DOES NOT SCORE. Counting it as a match made it worth the
  // same as "training", so a gym-four-times-a-week 25-year-old was
  // offered "carry the shopping without my back going" while "lift
  // heavier" and "get faster" never appeared at all -- they matched one
  // situation each, the same as every universal aim, and lost on list
  // order. A fallback that ranks is not a fallback.
  // W6-13. "settling" comes from a goal the person chose: it counts double.
  // v7: so do "enjoying", "endurance" and "shape", for the same reason.
  const FROM_A_GOAL = new Set(["settling", "enjoying", "endurance", "shape"]);
  const score = a => (a.situations || []).filter(x => x !== "everyday" && set.has(x)).reduce((n, x) => n + (FROM_A_GOAL.has(x) ? 2 : 1), 0);

  const scored = AIMS.list.map((a, i) => ({ a, i, n: score(a) }));
  const specific = scored.filter(x => x.n > 0)
                         .sort((x, y) => (y.n - x.n) || (x.i - y.i));

  // Universal aims fill any remaining slots, in list order, so somebody
  // whose situations are thin still sees a full and sensible screen
  // rather than three options and a gap.
  const filler = scored.filter(x => x.n === 0 && (x.a.situations || []).includes("everyday"));

  const fits = [...specific, ...filler];
  return [...fits.filter(x => !unlisted(x.a)), ...fits.filter(x => unlisted(x.a))].slice(0, limit).map(x => x.a);
}

/** The aim record, or null. */
export function aimById(id) {
  return AIMS.list.find(a => a.id === id) || null;
}

/** Candidate strand records for an aim, in proposal order. */
export function strandsForAim(id) {
  const aim = aimById(id);
  if (!aim) return [];
  return aim.strands.map(s => ({ id: s, ...STRANDS[s] })).filter(s => s.label);
}

/**
 * The zones a set of chosen strands leans towards, de-duplicated and in
 * the order the strands were chosen. This is what replaces the goal to
 * zone map's job once an arc exists -- same contract, same safety
 * property: it may only emphasise.
 */
export function zonesForStrands(strandIds) {
  const out = [];
  for (const id of strandIds || []) {
    for (const z of (STRANDS[id] || {}).zones || []) {
      if (!out.includes(z)) out.push(z);
    }
  }
  return out;
}

/**
 * ARC-EVERYTHING, 16 Sep 2026. Exercise areas -> arc zones.
 *
 * `affectsAreas` on an exercise is fine-grained (twenty values:
 * hip-flexor, piriformis, thoracic...). Arc zones are coarse (eight:
 * hips, upper-back...). Nothing joined them, so a session could work a
 * person's hips all morning and the arc never heard about it.
 *
 * ⚫ THIS TABLE LIVES HERE, beside the zones it maps onto, and not in a
 * fourth file. There are already two area-alias tables in this codebase
 * (session-rationale.js and stretch-target.js, logged as ALIAS-ONE) and
 * this is a DIFFERENT mapping -- area to zone, not condition to area --
 * so it is a new relationship rather than a third copy of an old one.
 *
 * Unmapped areas are dropped rather than guessed at. An arc strand
 * lighting because something was loosely nearby is worse than it not
 * lighting: the whole value of "lit" is that it means something
 * happened.
 */
const AREA_TO_ZONE = {
  "lower-back": "lower-back", "spine": "lower-back",
  "upper-back": "upper-back", "thoracic": "upper-back",
  "chest-pecs": "chest",
  "shoulder": "neck-shoulders", "rotator-cuff": "neck-shoulders",
  "hip": "hips", "hip-flexor": "hips", "adductors": "hips",
  "glutes": "glutes", "piriformis": "glutes",
  "hamstring": "hamstrings",
  "calves": "calves-ankles", "ankle-foot": "calves-ankles"
};

/** Arc zones the given exercise areas touch, de-duplicated, in order. */
export function zonesForAreas(areas) {
  const out = [];
  for (const a of areas || []) {
    const z = AREA_TO_ZONE[a];
    if (z && !out.includes(z)) out.push(z);
  }
  return out;
}

/** Session types the chosen strands suit, same ordering rule. */
export function sessionTypesForStrands(strandIds) {
  const out = [];
  for (const id of strandIds || []) {
    for (const t of (STRANDS[id] || {}).sessionTypes || []) {
      if (!out.includes(t)) out.push(t);
    }
  }
  return out;
}
