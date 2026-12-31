/**
 * js/data/move-voice.js
 * 31 Dec 2026 v1
 *
 * GUIDE-THE-MOVE (row 13t; Graeme, 31 Dec: "I like the idea of the coach
 * guiding the actual exercise, with technique, posture or form, and how to
 * feel it"; "Between sets. This is good"; "Definitely the Plan"; "happy to
 * add these to the app now"). What the coach says about an exercise, by its
 * library id. Spec: BNH-Files Product/alongside_coach-guides-exercise_spec_
 * 31dec2026_v2.md. js/move-voice.js plays them.
 *
 *   setup  before you start: how to set up and do it
 *   after  after set 1, after set 2: where you may have felt it, one thing
 *          to adjust, sometimes what it is for
 *
 * Nothing is said during the reps (Graeme, 31 Dec: a cue that repeats the
 * set-up isn't wanted). A line never repeats another. "You may have felt",
 * never "you should". Each `audio` is a clip's name (audio/<audio>.mp3);
 * with no recording the exercise simply has no spoken guide.
 */
export const MOVE_LINES = Object.freeze({
  "bike-easy-spin-warmup": {
    setup: { audio: "move-bike-setup", text: "Let's warm up on the bike. Set the seat so your leg is nearly straight at the bottom, with a slight bend in the knee. Keep the resistance light. You should be able to chat the whole way." },
    after: [],
  },
  "glute-bridge": {
    setup: { audio: "move-bridge-setup", text: "Glute bridge. Lie on your back with your knees bent, and your feet flat, about hip width apart. Press your feet into the floor, squeeze your bottom, and lift your hips until you're in a straight line from your shoulders to your knees. Pause at the top, then come down slowly." },
    after: [
      { audio: "move-bridge-after1", text: "You may have felt that in your bottom. If it was mostly the backs of your legs, bring your feet a little closer to you." },
      { audio: "move-bridge-after2", text: "If your lower back is joining in, don't lift as high. This one works the muscles that help you stand up, and climb the stairs." },
    ],
  },
  "goblet-squat": {
    setup: { audio: "move-squat-setup", text: "Goblet squat. Hold the weight close to your chest. Feet about shoulder width apart, toes turned out a little. As you sit down, let your elbows come just inside your knees. Keep your chest tall, and only go as low as feels steady. As you rise again, imagine your feet pushing the floor away." },
    after: [
      { audio: "move-squat-after1", text: "You may have felt that in your thighs and your bottom. If your heels lifted, don't go as low next time." },
      { audio: "move-squat-after2", text: "If your knees drifted inwards, point them the same way as your toes. This one builds the legs you use for stairs, and for getting up from a chair." },
    ],
  },
  "step-up-glute-focus": {
    setup: { audio: "move-step-setup", text: "Step-ups. Start with a low step, and hold on to something if it helps. Put your whole foot on the step. Press down through that foot, and stand up tall. Then step down slowly. Do all of one side, then the other." },
    after: [
      { audio: "move-step-after1", text: "You may have felt that in the leg that was on the step. If you were pushing off the back foot, slow down, and let that leg just come along for the ride." },
    ],
  },
  "monster-walk": {
    setup: { audio: "move-monster-setup", text: "Monster walk. Put the band just above your knees. Bend your knees a little, as if you're about to sit down. Step forwards and out to the side, one foot and then the other, keeping the band tight." },
    after: [
      { audio: "move-monster-after1", text: "You may have felt that around the sides of your hips. If the band pulled your knees inwards, try a lighter one. And yes, it does look a bit silly." },
    ],
  },
  "side-plank-modified": {
    setup: { audio: "move-plank-setup", text: "Side plank, from your knees. Lie on your side with your knees bent, and your elbow right under your shoulder. When you're ready, lift your hips, so you're in a straight line from your head to your knees." },
    after: [
      { audio: "move-plank-after1", text: "You may have felt that down the side of your waist, the side nearest the floor. If your shoulder ached, check your elbow is right under it. And it's fine to come down early." },
    ],
  },
  "hip-flexor-stretch": {
    setup: { audio: "move-hip-setup", text: "Hip flexor stretch. Kneel on one knee, with your other foot flat on the floor in front of you. Put something soft under your knee if you like. Squeeze your bottom, and tuck it under you. Then ease forward, just until you feel a gentle stretch. You may feel this at the front of your hip, on the kneeling side. Keep breathing, and stay gentle." },
    after: [],
  },
});

/** Lines that suit any exercise. */
export const MOVE_ANY = Object.freeze({
  note:     { audio: "move-any-note",     text: "If you've been given a note for this one, go by that first." },
  ready:    { audio: "move-any-ready",    text: "Ready for the next set when you are." },
  onemore:  { audio: "move-any-onemore",  text: "One more set, when you're ready." },
  howFelt:  { audio: "move-any-feel",     text: "That's this exercise done. How did it feel? Too hard, too easy, or about right? Maybe it felt steadier than last time. Maybe one side worked harder than the other. Ready for the next one?" },
  doneA:    { audio: "move-any-done-a",   text: "That's this one done. Ready for the next?" },
  doneB:    { audio: "move-any-done-b",   text: "And that's that one finished. On to the next, when you're ready." },
  finished: { audio: "move-any-finished", text: "And that was the last one. Ready to look back on it?" },
});

/** An exercise's lines: a library exercise by its id, one of the person's own by the one behind it. */
export function moveLinesFor(exercise) {
  const id = exercise?.exerciseId || exercise?.id;
  return (id && Object.hasOwn(MOVE_LINES, id)) ? MOVE_LINES[id] : null;
}
