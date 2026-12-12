/**
 * js/data/figures/batch-18.js
 * 12 Dec 2026 v1
 *
 * P-9d GAPS (Graeme, 12 Dec: "Let's fill in the gaps now"): figures for
 * the four new library entries, Bodyweight Squat, Walking in the Pool,
 * Ski Erg, Steady and Treadmill Run, Steady, each drawn from its nearest
 * existing figure (goblet-squat, a walk, gym-ski-erg-intervals,
 * run-easy-20). The format is described in js/figures.js.
 */
export const FIGURES_18 = {
  "bodyweight-squat": {"w":160,"f":[
    {"l":"Stand tall","a":"Standing tall, feet about shoulder-width apart, arms held out in front at shoulder height.","p":{"hip":[84,112],"t":180,"nl":[0,0,90],"na":[90,90]}},
    {"l":"Sit back and down","a":"Hips pushed back and down as if sitting into a chair, knees over the toes, heels flat, chest up, arms still out in front.","p":{"hip":[65,152],"t":155,"nl":[85,-30,90],"na":[95,95]},"x":[{"mvq":[40,104,30,132,42,160]}]}
  ]},
  "water-walking": {"w":160,"f":[
    {"l":"Walk tall in the water","a":"Walking forwards in water about waist to chest deep, body upright, one leg stepping forward, arms swinging through the water.","p":{"hip":[80,114],"t":180,"nl":[20,0,90],"fl":[-15,-10,80],"na":[-25,-5],"fa":[25,40]},"x":[{"water":[6,100,154]},{"mv":[110,150,140,150]}]}
  ]},
  "gym-ski-erg-steady": {"w":160,"f":[
    {"l":"Reach up","a":"Standing tall and flat-footed facing the ski erg, reaching up to hold a handle in each hand.","p":{"hip":[72,112],"t":180,"nl":[0,0,90],"na":[149.8,169.1]},"x":[{"box":[144,16,10,174]},{"pulley":[138,26]},{"ln":[138,30,90,18]}]},
    {"l":"Hinge, pull, steady","a":"Hinged at the hips with the chest open and the back flat, knees soft, both handles pulled down past the hips in a smooth, steady rhythm.","p":{"hip":[56,120],"t":132,"h":120,"nl":[35.6,-12.4,90],"na":[-64.5,-10.5]},"x":[{"box":[144,16,10,174]},{"pulley":[138,26]},{"ln":[138,30,62,126]},{"mvq":[44,40,30,70,40,100]}]}
  ]},
  "gym-treadmill-run": {"w":180,"f":[
    {"l":"Steady, in the middle","a":"Running at a steady pace in the middle of a treadmill belt, body upright, a soft landing under the body, arms swinging relaxed, hands off the rails.","p":{"hip":[80,106],"t":175,"h":178,"nl":[27.9,-16.5,95],"fl":[-25,-62,-25],"na":[-40,40],"fa":[32,140]},"x":[{"box":[20,182,150,8]},{"bar":[150,182,158,96]},{"box":[146,90,20,8]}]}
  ]},
};
