/**
 * js/data/figures/batch-17.js
 * 12 Dec 2026 v1
 *
 * P-38 HOLDS: figures for the ten new holds in
 * data/exercises/hold_movements.js. Each is drawn from its nearest
 * analogue's figure (named in the entry), for Graeme to mark on the
 * Figure Review page if a pose needs changing. The format is described in
 * js/figures.js.
 */
export const FIGURES_17 = {
  "seated-knee-straighten-hold": {"w":160,"f":[
    {"l":"Sit tall, feet flat","a":"Sitting tall towards the front of a chair, both feet flat on the floor, knees bent to about a right angle, hands on the thighs.","p":{"hip":[70,150],"t":180,"nl":[90,0,90],"fl":[90,0,90],"na":[34,34]},"x":[{"chair":[44,152]}]},
    {"l":"Straighten, hold 10 seconds","a":"One knee straightened so the foot is off the floor and the leg is out in front, toes pulled gently up, the other foot flat; body still upright, breathing normally.","p":{"hip":[70,150],"t":180,"fl":[90,0,90],"nl":[90,80,170],"na":[34,34]},"x":[{"chair":[44,152]},{"mvq":[128,186,146,182,150,160]}]}
  ]},
  "lying-thigh-tighten": {"w":190,"f":[
    {"l":"Press the knee down, hold 5","g":"mat","a":"Lying on the back with both legs out straight on the floor, a rolled towel under one knee, pressing the back of that knee down into the towel so the front of the thigh tightens.","p":{"hip":[80,178],"t":-90,"h":-95,"nl":[90,90,180],"fl":[90,90,180],"fa":[96,92]},"x":[{"box":[112,180,14,6]},{"mv":[119,166,119,176]}]}
  ]},
  "seated-cushion-squeeze": {"w":160,"f":[
    {"l":"Cushion between the knees","a":"Seen from the front, sitting tall on a chair, feet flat and hip-width apart, a cushion held between the knees, hands holding the sides of the seat.","p":{"v":"front","hip":[80,142],"t":180,"la":[-20,-28],"ra":[20,28]},"x":[{"box":[56,148,48,8]},{"box":[77,156,6,34]},{"body":[[64,188,70,150,72,142],[96,188,90,150,88,142]]},{"box":[74,142,12,12]}]},
    {"l":"Squeeze, hold 5","a":"Seen from the front, both knees squeezing inwards into the cushion, feet still flat in the same place, breathing normally.","p":{"v":"front","hip":[80,142],"t":180,"la":[-20,-28],"ra":[20,28]},"x":[{"box":[56,148,48,8]},{"box":[77,156,6,34]},{"body":[[64,188,72,150,72,142],[96,188,88,150,88,142]]},{"box":[76,142,8,12]},{"mv":[50,166,62,166]},{"mv":[110,166,98,166]}]}
  ]},
  "glute-bridge-hold": {"w":160,"f":[
    {"l":"Knees bent, feet flat","g":"mat","a":"Lying on the back, knees bent, feet flat on the floor hip-width apart, arms relaxed by the sides.","p":{"hip":[100,178],"t":-90,"h":-95,"nl":[140,10,90],"fa":[96,92]}},
    {"l":"Lift a little, hold 15","g":"mat","a":"Hips lifted a little way off the floor, feet still flat, arms on the floor, breathing normally while holding.","p":{"hip":[98,168],"t":-78,"h":-95,"nl":[124,0,90],"fa":[96,92]},"x":[{"mv":[98,188,98,178]}]}
  ]},
  "supported-squat-hold": {"w":160,"f":[
    {"l":"Hands on the chair","a":"Standing tall behind a steady chair, both hands resting on the top of the chair back, feet hip-width apart and flat.","p":{"hip":[84,112],"t":180,"nl":[0,0,90],"na":[-10.7,61.4]},"x":[{"chair":[100,146]}]},
    {"l":"Small bend, hold 10","a":"Knees bent a little and hips pushed back, as if starting to sit down, chest up, hands still lightly on the chair, breathing normally.","p":{"hip":[78,124],"t":168,"nl":[30,-18,90],"na":[30,80]},"x":[{"chair":[100,146]},{"mv":[60,100,60,114]}]}
  ]},
  "supported-heel-raise-hold": {"w":160,"f":[
    {"l":"Hands on the chair","a":"Standing tall behind a steady chair, both hands resting on the top of the chair back, feet hip-width apart and flat.","p":{"hip":[84,112],"t":180,"nl":[0,0,90],"na":[-10.7,61.4]},"x":[{"chair":[100,146]}]},
    {"l":"Rise, hold 5","a":"Risen up onto the balls of the feet as high as can be held without wobbling, hands still resting lightly on the chair, body tall, breathing normally.","p":{"hip":[84,102],"t":180,"nl":[0,0,44],"na":[10.9,30.2]},"x":[{"chair":[100,146]},{"mv":[64,188,64,172]}]}
  ]},
  "wall-press-hold": {"w":160,"f":[
    {"l":"Lean in, hold 10","a":"Standing an arm's length from a wall, hands flat on it at shoulder height, elbows bent a little so the body leans in towards the wall in one straight line from head to heels, breathing normally.","p":{"hip":[80,117],"t":165,"nl":[-15,-15,75],"na":[75,110]},"x":[{"wall":142}]}
  ]},
  "seated-towel-pull-hold": {"w":180,"f":[
    {"l":"Pull the towel apart, hold 10","a":"Sitting tall on a chair, feet flat, both arms out in front at chest height holding a towel, the hands pulling outwards without the towel moving, shoulders down and back.","p":{"hip":[76,150],"t":180,"nl":[90,0,90],"na":[88,92],"fa":[88,92]},"x":[{"chair":[44,152]},{"band":[124,104,134,104]}]}
  ]},
  "seated-chair-push-hold": {"w":160,"f":[
    {"l":"Hands beside the hips","a":"Sitting tall on a chair, feet flat, hands flat on the seat beside the hips.","p":{"hip":[70,150],"t":180,"nl":[90,0,90],"na":[-26,0]},"x":[{"chair":[44,152]}]},
    {"l":"Press down, hold 5","a":"Pressing down through the hands as if to lift up, without lifting, shoulders kept down away from the ears, breathing normally.","p":{"hip":[70,150],"t":180,"nl":[90,0,90],"na":[-26,0]},"x":[{"chair":[44,152]},{"mv":[36,128,36,146]}]}
  ]},
  "seated-tall-brace-hold": {"w":160,"f":[
    {"l":"Sit tall, arms crossed","a":"Sitting tall towards the front of a chair, feet flat, arms crossed on the chest.","p":{"hip":[80,150],"t":180,"nl":[90,0,90],"na":[150,-60]},"x":[{"chair":[44,152]}]},
    {"l":"Lean back, hold 10","a":"Leaning back a little from the hips with the back straight, arms still crossed, feet flat, breathing normally.","p":{"hip":[80,150],"t":-165,"nl":[90,0,90],"na":[160,-50]},"x":[{"chair":[44,152]},{"mvq":[86,90,76,92,70,98]}]}
  ]},
};
