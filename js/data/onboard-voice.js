/**
 * js/data/onboard-voice.js
 * 04 Dec 2026 v1
 *
 * N0b ONBOARD-VOICE (overnight queue; Graeme, 3 Dec, 17:10: approved the
 * getting-started voice script, "Tonight, after the timer fix"). The
 * coach's eleven getting-started lines, one per screen, word for word from
 * BNH-Files Product/alongside_voice_script_onboarding_03dec2026_v1.md.
 * Each names its clip (audio/<audio>.mp3), so tools/build-audio.mjs makes
 * it and the recordings' list names it.
 *
 * Played once on arrival at its screen by js/screen-voice.js, only with the
 * coach's voice on (off by default). The words stay on screen; the voice
 * never replaces them. Not spoken, on purpose (the script says why): the
 * agreements themselves, the person's name, the first-session line that
 * changes with the answers, form labels and buttons, the 14-17 welcome.
 *
 *   screen                         where it is drawn
 *   age        One question first  views/onboarding/thread.js, views/age-check.js
 *   agree      Before we start     views/onboarding/thread.js (never reads the
 *                                  agreement, never ticks anything)
 *   name, sore, where, ready       views/onboarding/start.js
 *   safe       So I keep it safe   views/onboarding/start.js, after "where",
 *                                  only when the safety questions show
 *                                  (with the health tick)
 *   asklater-* Home's ask-later card (data/ask-later.js)
 */

export const ONBOARD_LINES = {
  age:       { audio: "onboard-age",        text: "One question first. When were you born? Alongside is for adults. I only keep whether you are 18 or over, not the date." },
  agree:     { audio: "onboard-agree",      text: "Before we start, have a read of what you're agreeing to. Take your time. Nothing happens until you tick." },
  name:      { audio: "onboard-name",       text: "Hi. What should I call you? About a minute, then your first session." },
  sore:      { audio: "onboard-sore",       text: "Anything sore at the moment? Pick any. I'll work around them." },
  where:     { audio: "onboard-where",      text: "Where will you move?" },
  safe:      { audio: "onboard-safe",       text: "So I keep it safe, four quick questions about chairs, floors and balance." },
  ready:     { audio: "onboard-ready",      text: "Your first session. Whole body, gentle, about 20 minutes." },
  activity:  { audio: "asklater-activity",  text: "How active have you been lately?" },
  returning: { audio: "asklater-returning", text: "Coming back from what?" },
  goals:     { audio: "asklater-goals",     text: "What do you most want from this? Pick up to three." },
  weekly:    { audio: "asklater-weekly",    text: "How many times a week feels realistic?" }
};

/** The clip for a screen, or null. */
export const onboardClip = key => ONBOARD_LINES[key]?.audio || null;
