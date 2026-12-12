/**
 * js/data/exercises/hold_movements.js
 * 12 Dec 2026 v1
 *
 * P-38 HOLDS (Graeme, 22 Nov: "Add holds now, but more than just worn out
 * spaces. It should be a genuine option, especially for those with less
 * mobility."). The ten new holds from the content draft, BNH-Files
 * Product/alongside_content_holds_12dec2026_v1.md section 5, released
 * by Graeme on 12 Dec ("Release them now", after asking what was
 * dangerous about them: nothing found; they had waited only for the
 * clinical read by process). The clinical reader can still read them.
 *
 * The muscle works and the joint stays still. Every one can be done
 * sitting, lying, or standing with a chair or a wall to hold. Breathe
 * normally throughout: nothing here holds the breath, and every entry
 * says so in its watchOut (Edwards et al. 2024, Sports Med 54:1459,
 * section 7: breath-holding during a hold raises blood pressure sharply).
 *
 * The Plan only, as P-38 was decided (22 Nov). Like the Move to feel
 * better movements, they are part of PATH_MOVEMENTS (path_movements.js
 * spreads them in) and kept out of EXERCISES, so Free and the session
 * builder are unchanged. Reached through Get stronger > Holds
 * (data/holds.js) and the two holds programmes (data/feel-programmes.js
 * g5, w5).
 *
 * No claim is made about blood pressure, tendons, pain or treating
 * anything. Contraindications follow each entry's nearest library
 * analogue (named in `analogue`).
 */

const LOAD = "You choose how hard to press. Start gently, about half of your effort, and stay where you could still talk.";

const hold = (o) => ({
  category: "strength",
  contentType: "exercise",
  movementPattern: "isometric",
  equipment: [],
  impact: false,
  balanceDemand: false,
  perSide: false,
  caution: [],
  credits: 20,
  doors: ["stronger", "feel"],
  feelings: [],
  style: "exercise",
  load: LOAD,
  rest: 30,
  ...o,
});

export const HOLD_MOVEMENTS = [
  // ── Lower body ─────────────────────────────────────────────────────────
  hold({
    id: "seated-knee-straighten-hold", name: "Seated Knee Straighten Hold", analogue: "seated-leg-extension",
    position: "seated", adaptive: true, perSide: true, feelings: ["worn"],
    youtube: "seated knee extension hold exercise",
    equipmentOptional: ["chair"],
    affectsAreas: ["quadriceps", "knee"], contraindications: ["knee-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "5 each side", holdSeconds: 10,
    instructions: [
      "Sit tall towards the front of a steady chair, feet flat on the floor",
      "Straighten your right knee until the foot is just off the floor",
      "Tighten the front of your thigh and hold for ten seconds, breathing normally",
      "Lower the foot slowly",
      "Do five, then the same with the left leg",
    ],
    why: "It works the front of the thigh, the muscle you use to stand up from a chair, without putting any weight through the knee.",
    coaching: "Pull your toes gently towards you as you hold, and you will feel the thigh firm up.",
    watchOut: [
      "Leaning back to lift the leg: sit tall, and lift the foot less high",
      "Holding your breath: breathe normally, and count the seconds out loud",
      "Any pain in the knee: lower the leg and leave this one for today",
    ],
    adaptations: { easeOff: ["If ten seconds is a lot today, hold for five and rest your foot on the floor between."] },
  }),
  hold({
    id: "lying-thigh-tighten", name: "Lying Thigh Tighten", analogue: "active-straight-leg-raise",
    position: "floor", perSide: true,
    youtube: "quad set exercise lying",
    equipmentOptional: ["yoga-mat"],
    affectsAreas: ["quadriceps", "knee"], contraindications: ["knee-acute"],
    energyRequired: 1, difficultyLevel: 1, duration: 120, sets: 2, reps: "10 each side", holdSeconds: 5,
    instructions: [
      "Lie on your back, or sit on the bed with your legs out straight",
      "Press the back of your right knee down into the bed or the floor",
      "Feel the front of your thigh tighten, and hold for five seconds, breathing normally",
      "Let it go completely",
      "Do ten, then the same with the left leg",
    ],
    why: "It wakes up the front of the thigh with nothing moving at all, and it can be done in bed.",
    coaching: "A rolled towel under the knee gives you something to press into.",
    watchOut: [
      "Pushing so firmly the heel lifts: ease off until it stays down",
      "Holding your breath: breathe out as you press",
      "Feeling it in your back instead of your thigh: press more gently",
    ],
    adaptations: { easeOff: ["If lying flat is uncomfortable, sit propped up on pillows with your legs out in front."] },
  }),
  hold({
    id: "seated-cushion-squeeze", name: "Seated Cushion Squeeze", analogue: "seated-hip-abduction-band",
    position: "seated", adaptive: true, feelings: ["worn"],
    youtube: "seated adductor squeeze ball between knees",
    equipmentOptional: ["chair"],
    affectsAreas: ["adductors", "hip"], contraindications: ["hip-acute"],
    energyRequired: 1, difficultyLevel: 1, duration: 120, sets: 2, reps: "10", holdSeconds: 5,
    instructions: [
      "Sit tall with your feet flat and a cushion or rolled towel between your knees",
      "Squeeze your knees together into the cushion",
      "Hold for five seconds, breathing normally",
      "Let go slowly",
      "Do ten",
    ],
    why: "It works the muscles on the inside of your thighs, which help keep you steady when you stand and walk. A cushion is all you need.",
    coaching: "Squeeze firmly but not all-out. Steady is the aim.",
    watchOut: [
      "Pain in the groin: squeeze more gently, or stop for today",
      "Holding your breath: breathe normally, and count out loud",
      "Feet lifting off the floor: keep them down and squeeze from your knees",
    ],
    adaptations: { easeOff: ["If sitting up is a lot today, do the same lying on your back with your knees bent and the cushion between them."] },
  }),
  hold({
    id: "glute-bridge-hold", name: "Glute Bridge Hold", analogue: "glute-bridge-activation",
    position: "floor",
    youtube: "glute bridge hold isometric",
    equipmentOptional: ["yoga-mat"],
    affectsAreas: ["glutes", "hamstring", "lower-back"], contraindications: ["lower-back-acute", "glutes-acute"],
    energyRequired: 3, difficultyLevel: 2, duration: 150, sets: 3, reps: "15 seconds", holdSeconds: 15,
    instructions: [
      "Lie on your back with your knees bent and feet flat, hip-width apart",
      "Press your feet down and lift your hips a little way off the floor",
      "Hold, with your bottom gently squeezed, for up to fifteen seconds, breathing normally",
      "Lower slowly, one part of your back at a time",
    ],
    why: "It works the muscles at the back of your hips that help you stand up and climb stairs, lying down with your back supported.",
    coaching: "A small lift is enough. Higher is not better if your back takes over.",
    watchOut: [
      "Feeling it in your lower back instead of your bottom: lift less high",
      "Holding your breath: breathe out slowly as you lift, then keep breathing",
      "A cramp in the back of the thigh: walk your feet a little closer and rest",
    ],
    adaptations: { easeOff: ["If fifteen seconds is a lot today, hold for five and lower down between holds."] },
  }),
  hold({
    id: "supported-squat-hold", name: "Supported Squat Hold", analogue: "sit-to-stand",
    position: "standing", feelings: ["ground"],
    youtube: "chair supported mini squat hold",
    equipmentOptional: ["chair"],
    affectsAreas: ["quadriceps", "glutes"], contraindications: ["knee-acute"], caution: ["hip-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "5", holdSeconds: 10,
    instructions: [
      "Stand behind a steady chair, holding its back",
      "Bend your knees a little, as if starting to sit down",
      "Hold for ten seconds, breathing normally",
      "Stand up tall again",
      "Do five",
    ],
    why: "It is the first part of sitting down, held, and builds the strength for getting in and out of a chair, with the chair there to hold.",
    coaching: "A small bend is plenty. You choose the depth.",
    watchOut: [
      "Knees going further forward than your toes: push your hips back a little",
      "Leaning hard on the chair: hold it lightly",
      "Holding your breath: breathe normally, and count out loud",
      "Any knee pain: come higher, or stop for today",
    ],
    adaptations: { easeOff: ["If standing is a lot today, do the Seated Knee Straighten Hold instead, sitting in the same chair."] },
  }),
  hold({
    id: "supported-heel-raise-hold", name: "Supported Heel-Raise Hold", analogue: "chair-supported-calf-raise",
    position: "standing", balanceDemand: true, feelings: ["ground"],
    youtube: "chair supported calf raise hold",
    equipmentOptional: ["chair"],
    affectsAreas: ["calves", "ankle-foot"], contraindications: ["achilles-acute", "ankle-foot-acute", "calves-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "8", holdSeconds: 5,
    instructions: [
      "Stand behind a steady chair, holding its back",
      "Rise up onto the balls of your feet",
      "Hold at the top for five seconds, breathing normally",
      "Lower your heels slowly",
      "Do eight",
    ],
    why: "Strong calves help you walk, climb stairs and stay steady on your feet.",
    coaching: "Go up only as high as you can hold without wobbling.",
    watchOut: [
      "Rolling out onto the little toes: keep your weight over your big toes",
      "Holding your breath: count the five out loud",
      "A cramp in the calf: lower down and rest",
    ],
    adaptations: { easeOff: ["If standing is a lot today, sit in the chair and lift your heels from there."] },
  }),

  // ── Upper body ─────────────────────────────────────────────────────────
  hold({
    id: "wall-press-hold", name: "Wall Press Hold", analogue: "seated-isometric-press",
    position: "standing", feelings: ["ground"],
    youtube: "wall push up hold",
    affectsAreas: ["chest-pecs", "shoulder", "triceps-biceps"], contraindications: ["shoulder-acute", "wrist-elbow-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "5", holdSeconds: 10,
    instructions: [
      "Stand an arm's length from a wall and put your hands flat on it at shoulder height",
      "Bend your elbows a little so you lean in towards the wall",
      "Hold there for ten seconds, breathing normally",
      "Push back to standing",
      "Do five",
    ],
    why: "It works your chest, shoulders and arms standing up, with the wall taking most of your weight.",
    coaching: "Keep your body in one line from head to heels, like a plank against the wall.",
    watchOut: [
      "Hips sagging towards the wall: stand a little closer",
      "Shoulders up by your ears: let them drop",
      "Holding your breath: breathe normally, and count out loud",
      "Any shoulder pain: lean in less, or stop for today",
    ],
    adaptations: { easeOff: ["If leaning is a lot today, stand closer to the wall so you lean in only a little."] },
  }),
  hold({
    id: "seated-towel-pull-hold", name: "Seated Towel Pull", analogue: "seated-scapular-retraction",
    position: "seated", adaptive: true, feelings: ["worn"],
    youtube: "towel pull apart isometric seated",
    equipmentOptional: ["chair"],
    affectsAreas: ["upper-back", "shoulder"], contraindications: ["shoulder-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "5", holdSeconds: 10,
    instructions: [
      "Sit tall holding a towel in both hands, arms out in front at chest height",
      "Pull your hands apart as if to stretch the towel, without letting it move",
      "Draw your shoulder blades gently back",
      "Hold for ten seconds, breathing normally, then let go slowly",
      "Do five",
    ],
    why: "It works the muscles across your upper back that help you sit and stand tall, with just a towel.",
    coaching: "Think shoulders down and back while your hands pull.",
    watchOut: [
      "Shrugging: let your shoulders drop",
      "Bending your wrists: keep them straight",
      "Holding your breath: breathe normally, and count out loud",
    ],
    adaptations: { easeOff: ["If holding your arms out is a lot today, rest your elbows on your sides and pull from there."] },
  }),
  hold({
    id: "seated-chair-push-hold", name: "Seated Chair Push", analogue: "seated-wall-press",
    position: "seated", adaptive: true,
    youtube: "seated chair push down isometric",
    equipmentOptional: ["chair"],
    affectsAreas: ["triceps-biceps", "shoulder"], contraindications: ["shoulder-acute", "wrist-elbow-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "8", holdSeconds: 5,
    instructions: [
      "Sit in a steady chair with arms, or put your hands flat on the seat beside your hips",
      "Press down through your hands as if starting to lift yourself, without lifting",
      "Hold for five seconds, breathing normally",
      "Let go",
      "Do eight",
    ],
    why: "It works the backs of your arms, the muscles you use to push yourself up from a chair.",
    coaching: "Push straight down and keep your shoulders away from your ears.",
    watchOut: [
      "Wrists aching: turn your fingers to point forwards, or press more gently",
      "Shoulders rising: let them drop",
      "Holding your breath: breathe out as you press",
    ],
    adaptations: { easeOff: ["If your wrists ask for less today, press down through closed fists instead of flat hands."] },
  }),

  // ── Core ───────────────────────────────────────────────────────────────
  hold({
    id: "seated-tall-brace-hold", name: "Seated Lean-Back Hold", analogue: "seated-dead-bug-arms",
    position: "seated", adaptive: true,
    youtube: "seated lean back core hold",
    equipmentOptional: ["chair"],
    affectsAreas: ["abdominals", "core"], contraindications: ["lower-back-acute", "abdominals-acute"],
    energyRequired: 2, difficultyLevel: 1, duration: 120, sets: 2, reps: "5", holdSeconds: 10,
    instructions: [
      "Sit tall towards the front of a steady chair, feet flat, arms crossed on your chest",
      "Lean back a little from your hips, keeping your back straight",
      "Hold for ten seconds, breathing normally",
      "Sit up tall again",
      "Do five",
    ],
    why: "It works your middle while you are sitting, the muscles that keep you upright when you reach or turn.",
    coaching: "Lean back only as far as you can come up from without using your hands.",
    watchOut: [
      "Your back rounding: lean back less",
      "Holding your breath: breathe normally, and count out loud",
      "Any back pain: sit tall and leave this one for today",
    ],
    adaptations: { easeOff: ["If crossing your arms is a lot today, rest your hands on your thighs and lean back only a little."] },
  }),
];
