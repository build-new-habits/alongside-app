/**
 * js/session-builder.js - Generative Session Engine
 *
 * 17 Dec 2026 v95
 *
 * v95 - N9 PHYSIO-WALK (c) HOME-KIT. equipmentForLocation(): home never
 *   borrows the gym list (bodyweight instead, with noHomeKit for the
 *   screen's one line); the gym may still start from home kit.
 *
 * 13 Dec 2026 v94
 *
 * v94 - S3 SAFE-QUITESORE (13 Dec). The candidate filter also leaves out, at
 *   Quite sore, the harder of the moves marked for Bad
 *   (conditions.js quiteSoreLeavesOut).
 *
 * 24 Nov 2026 v93
 *
 * v93 - P-46 S1. The difficulty ceiling and the impact gate read
 *   store.declaredLevel(): a short start with no activity level is built as
 *   "light" until the person answers. Everyone else is unchanged.
 *
 * v92 - W7-2 LIFTER-WARMUP (Wave 7, 24 Nov). For someone with no ability
 *   limit (_capabilityUnrestricted), the warm-up prefers standing moves,
 *   in the pulse-raiser slot and in pickFrom(), after the adapted-content
 *   preference. A preference, not a filter; warm-up only. Seated warm-up
 *   moves for that person: 4-15% of picks before, 0 after
 *   (verify-w7-warmup).
 *
 * v91 - STAGE PATH P-3 ENGINE (blueprint E3). pickFrom() puts the person's
 *   liked movements first when they fit the slot, at most two a session,
 *   not when done in either of the last two sessions (data/path-engine.js
 *   applyPrefs). After every safety and suitability rule, before
 *   continuity. No tier check (TIER-D): only the Plan's finish writes
 *   likes, so without likes every session is built exactly as before.
 *   Correction to the blueprint: it named buildCandidatePools(), which
 *   builds the swap lists; picks are made in pickFrom().
 *
 * 17 Oct 2026 v90
 *
 * v90 - SHORT-BARBELL (found in the v673 fresh-clone run: verify-short-
 *   sessions 1b, a 10-minute gym Full Body at 16). Since v88 a heavy
 *   barbell lift carries three minutes of warm-up sets in the estimate,
 *   and the shape's swaps come after the trim: 10-minute gym Full Body
 *   came to 13 or more in about 1 in 9 builds (none over 12 on v669).
 *   At 15 minutes or less, main picks and the shape prefer moves without
 *   warm-up sets; a barbell lift comes back only when nothing else fits.
 *
 * 17 Oct 2026 v89
 *
 * v89 - W6-17 CONSECUTIVE-DAYS. The lighter plan after a busy few days is
 *   reason "busy" (it was "streak"), read from coachBias(), which counts
 *   sessions in the last three days, never days in a row (checkin.js
 *   v15). The sentence is unchanged ("You've been moving a lot lately").
 *   GENTLE_LINES is exported so a check can read what is said.
 *
 * 17 Oct 2026 v88
 *
 * v88 - W6-11 LIFT-ORDER (Wave 6, persona 2.15). After the top-up, the
 *   main section is ordered by demand: a heavy barbell lift first (one was
 *   sometimes appended last), then the other strength work, then the
 *   explosive lifts (still after the strength hinge, W3-18), then throws,
 *   then carries, holds, core and calves. Power Clean, Kettlebell Snatch
 *   and Clean came 7th of 9, after carries and throws, in 38 of 40 Lower
 *   60 builds. A barbell squat, deadlift, press or row's estimate includes
 *   its warm-up sets (three minutes): the plan's minutes left them out.
 *   Nothing is added or removed; moves of their own and the feature keep
 *   their places. Touch-once exception: sessions 3, 4 and 5 too.
 *
 * 17 Oct 2026 v87
 *
 * v87 - W6-8 TRUE-WORDS-6. On a gentle day, when a set comes off an
 *   entry's own written dose, its instruction line says the same ("Complete
 *   2 sets of 10", not 3 over a plan of 2 x 10). Touch-once exception: this
 *   file was in session 3 too, for W6-7 and W6-10.
 *
 * 17 Oct 2026 v86
 *
 * v86 - Stage W6, session 3. W6-10 MOSTLY-SAME-2: with Mostly the same,
 *   the plan's first line is the first one true of the plan, not the next
 *   in the rotation. W6-7 GENTLE-LOGGED: the Bad day's gentle plan carries
 *   sessionType "gentle-care" and a gentleReason, so it is logged as what
 *   it was (not as strength work) and is not learned as the usual.
 *
 * 17 Oct 2026 v85
 *
 * v85 - SUITE-FLAKE-7 STANDING-FLOOR (CAP-7). Measured on v663: persona
 *   2.11 (cannot get down to the floor, rises from a chair "not easily",
 *   able to stand) had no standing move in the main part of 33 of 300
 *   full-body sessions; the random picks landed on adapted, seated work.
 *   CAP-7 says somebody who can stand is not confined to a chair. In a
 *   strength session for somebody who was asked and does not need to be
 *   seated, the main part keeps at least one standing move when the pool
 *   has one: a seated pick is swapped, nothing is added. Somebody who
 *   needs seated work is untouched (CAP-4). verify-standing-floor.
 *
 * 03 Oct 2026 v84
 *
 * v84 - W5-22 LOWER-BODY-GYM. A first main pick for a strength goal takes
 *   the heaviest for a main lift, but the two heaviest tiers for an
 *   accessory, so carries, throws and balance work vary. With the Turkish
 *   Get-Up now a carry, the gym Lower Body hinge is a deadlift or RDL. Also
 *   W5-21 SMALL-5: the gentle plan takes today's length (a pick for today,
 *   else the usual) whichever door builds it, so Cardio, Core & Strength and
 *   the coach give the same one.
 *
 * 02 Oct 2026 v83
 *
 * v83 - W5-14. soreLevelFor() marks a move for every area it works
 *   (worksArea), not only its first two; the sore-area line tells left-out
 *   moves apart from the plan's.
 *
 * 02 Oct 2026 v82
 *
 * v82 - W5-12 LENGTH-TRUE-2. The coach line and the subtitle state the
 *   minutes built, not the minutes asked (a low day's plan said "30 minutes"
 *   over About 21).
 *
 * 02 Oct 2026 v81
 *
 * v81 - W5-7 CHAIR-LEGS. Getting up from a chair "not easily" or "no": no
 *   squat or lunge passes personFilter (data/chair-legs.js), whatever the
 *   legs answer; the chair-supported Sit to Stand stays (Graeme, 02 Oct).
 *
 * 02 Oct 2026 v80
 *
 * v80 - W5-1 BAD-DAY-BUILDER. The gentle plan is stored when built (both
 *   entry points), so Let's go plays it.
 *
 * 02 Oct 2026 v79
 *
 * v79 - W4-20. gentleReason() exported: the coach asks why a plan is lighter
 *   before saying the plan stays as it is.
 *
 * 02 Oct 2026 v78
 *
 * v78 - W4-7 / W4-9 (Wave 4 trace). Sore areas through the one classifier
 *   in data/conditions.js: the tags (activeConditionTags), the acute and
 *   flagged tests, and the one sentence about a sore area (soreLine), which
 *   names exactly the moves left out today, read from the library, in the
 *   person's own word ("a little sore", "quite sore"). No number is compared
 *   here any more. The gentle plan on a Bad day names the area and the word
 *   ("Your lower back is bad today"), never "the pain is high, so I'm not
 *   going to build you a session" (they may just have chosen it), and fits
 *   the minutes chosen: 10 chosen gave About 30 min.
 *
 * v77 - W3-20. buildSessionFromSelection({ recommended: true }) -- "Coach
 *   recommends" -- no longer says "You picked this one yourself".
 *
 * v76 - W3-18 GYM-QUALITY (persona Wave 3: 2.4, 2.15). Measured at a gym,
 *   30 builds each: Lower Body had no strength hinge in 30 of 30 and a
 *   Power Clean in every one (its pattern is "hinge", so it filled the
 *   slot); every lift rested 60 seconds; Upper Body pushed and pulled out
 *   of balance in 7 of 30, and "Coach recommends" suggested 1 push to 5
 *   pulls. Now _shapeMain(): Lower, Glute and Full Body include a strength
 *   hinge whenever the kit allows one (protected from the time step, as
 *   the machine block is), with any swing, clean or snatch after it; Upper
 *   Body keeps pushing and pulling within one, after the time step and in
 *   the recommended picks. _defaultRest(): a heavy barbell lift 2 minutes,
 *   an explosive one 90 seconds, the rest 60 as before; a move's own rest
 *   is kept. verify-gym-quality.
 *
 * v75 - W3-17 follow-up, found by verify-mostly-same 2c on a fresh clone:
 *   W3-14's warm-up and cool-down fit ran only when the whole session was
 *   over time, which turns on the other moves, so the same warm-up move
 *   came out at two minutes one day and four the next. The warm-up is
 *   fitted to its share every time, and so is the cool-down, each move
 *   capped on its own (not by how far the others ran over) -- in sessions
 *   of 20 minutes or less, which is what the fit is for; longer sessions
 *   trim the main work as before W3-14. Never on a gentle day: its
 *   warm-up is protective and its longer settle the point.
 *
 * v74 - W3-17 MAINTAIN-INTENT (persona Wave 3, 2.4). "Hold on to what I
 *   have" matched "floor" in any name, so Dumbbell Floor Press and Floor
 *   Fly led a trained person's sessions (24 in 30 plans, against 4 when
 *   building). The pattern now means getting up from the floor. And with
 *   no limits in the capability answers (never age), holding on leans to
 *   strength, power and balance, not chair or sit-to-stand work.
 *
 * v73 - W3-16. buildSessionFromSaved() keeps a saved move's own section.
 *
 * v72 - W3-14 SHORT-SESSIONS (persona Wave 3, 2.16). "10 minutes" built
 *   15 to 18: the warm-up was a fixed five to nine minutes and only the
 *   main section was trimmed, to three moves. _trimToDuration() now fits
 *   the warm-up (a fifth of the time) and cool-down (15%) first --
 *   shortening a timed move whose own words name no length, never below
 *   a minute, then leaving out the longest (never the opening move) --
 *   and a ten-minute session may keep two main moves. The Gym session's
 *   machine block must leave 15 minutes, as Cardio's does: it was
 *   exempt from trimming and ran 34 to 40 minutes at any length.
 *   verify-short-sessions.
 *
 * v71 - W3-12 MOSTLY-SAME (persona Wave 3, 2.14; Schema v1.84). "Mostly
 *   the same" anchored to whatever was done last, of any kind, in a new
 *   order each time, and a lighter day's shorter list became the new
 *   "last time". Now it replays the session LEARNED: the last completed,
 *   non-gentle session of the same kind in the last three weeks
 *   (_learnedSession), section by section, in its order. One move
 *   changes a session once the moves are established (done four times),
 *   in its own place, never longer than the move it replaces, never in
 *   the warm-up. A lighter day is fewer of the learned moves, in order,
 *   and is not learned. verify-learned-session.
 *
 * v70 - W3-10 LIGHTER-COUNT. The session records which gentle reason
 *   shaped it (gentleReason), so the coach's screen can offer to turn the
 *   lighter day down without guessing from its words.
 *
 * v69 - W3-9 SORE-LINES (persona Wave 3). Below the acute band the plan's
 *   sore line said "I've kept loading conservative" beside the proposal's
 *   true "I haven't changed anything there"; measured, the builder moves
 *   nothing out at 4 or 6. The line now says what the plan holds. And
 *   Free was told to "swap" with no Swap: the line says skip, which
 *   everybody has, on both tiers. verify-sore-lines.
 *
 * v68 - W3-7 GENTLE-NOOP. _todayIntensity() reads the programme's words:
 *   gentle is low, challenging is high. The gentler start did nothing.
 *
 * v67 - W3-6 HELD-STANCES. A library entry flagged heldStance counts as
 *   loading the legs in personFilter.
 *
 * v66 - S1-LEGS (found building the S1 clinical pack). A hold standing on
 *   bent legs (Wall Sit, Wall Squat Hold) loads the legs: personFilter's
 *   _loadsLegs now says so, so "Not easily" from a chair no longer gets
 *   them. Lying and seated holds are unchanged.
 *
 * v65 - P26 (persona finding W2-20). The lighter-day line counted days:
 *   "You've moved N days in a row" is a streak, which the product never
 *   does. Latent until now -- a date bug in consecutiveActiveDays() kept
 *   the rule off (data/checkin.js v10). It says what it noticed, with no
 *   count.
 *
 * v64 - P24, DOSE (persona finding W2-20). _writtenDose() reads the other
 *   ways the library writes a dose ("Complete 10 reps each side, 3 sets",
 *   "then switch sides", "Take 10 steps right, then 10 steps left" with
 *   "Complete 3 sets", "3 sets of each", "Hold for 30 to 60 seconds").
 *   35 entries got 3 x 10 on top of their own dose; all 102 that state
 *   one now keep it. What the words leave out keeps the default.
 *
 * v63 - P19, "MOSTLY THE SAME" (persona finding W2-14). Four changes, all
 *   in selection:
 *   - SECTION. A move the person has done keeps the section they did it
 *     in (exerciseHistory .section, store v85), on every setting: a warm-
 *     up stretch is not tomorrow's cool-down with a different dose.
 *   - "Mostly the same" holds the warm-up and cool-down too
 *     (SECTION_SCALE familiar 0.15 -> 0), and among familiar moves prefers
 *     the ones done LAST TIME, not the least-met -- that rule rotated the
 *     warm-up through everything seen in three weeks.
 *   - Mastery, for "mostly the same", lets at most two moves go per
 *     session (the two done most often), not every move that reached it
 *     together (a 10% session after a run of 90% ones).
 *   - A move is never chosen beside its own suffixed twin ("Clamshell"
 *     and "Clamshell — Glute Activation").
 *
 * v62 - P17, MOBILITY DOOR (persona finding W2-12). The person's own gates
 *   (partner, "not again", impact, floor, balance, seated, legs) are
 *   lifted out of _filterCandidates, unchanged, into an exported
 *   personFilter({ equipment }), which _filterCandidates calls. The core
 *   and yoga sessions use the same function, so a rule cannot hold in the
 *   builder and not there. An unused local (capabilityUnrestricted) went
 *   with the move; the module-level _capabilityUnrestricted() is unchanged.
 *
 * v61 - P16, DATA TAGS (persona finding W2-6). _filterCandidates never
 *   proposes an exercise flagged partner: true -- Alongside is used alone.
 *   With the corrected floor and impact tags, the existing capability
 *   filters now keep those moves from people they are not for.
 *
 * v60 - P9, PLAN SENTENCES (persona finding W2-10). The sentence over a
 *   plan named movements the plan did not have ("Hinging, bridging,
 *   stepping" with no step; "Push, pull, squat, hinge, brace" with half
 *   missing) and claimed changes it had not made ("I've reduced overhead
 *   and heavy pressing" above a Barbell Bench Press at shoulder 5/10,
 *   where pressing is never removed). Chosen by rotation before the
 *   session was even trimmed. Now: a line that names movements carries
 *   what it needs (LINE_NEEDS) and is chosen from the FINISHED list; a
 *   sore-area note is said only when the plan bears it out, and otherwise
 *   says plainly that the area is sore and anything can be swapped.
 *   verify-plan-sentences.
 *
 * v59 - P6, DURATION-LABEL (persona finding W2-8). buildSession() and
 *   buildSessionFromSelection() labelled length from an older inline sum
 *   that counted `duration` x `sets` even where `duration` is the whole
 *   exercise, widened to a ten-minute range: a 30-minute session read
 *   "66–76 mins". Both now use exerciseSeconds(), the one sum, and say
 *   "About N mins". verify-duration-label.
 *
 * 29 Sep 2026 v58
 *
 * v58 - P2, SESSION-TYPE-ID. Every built session carries `sessionType`,
 *   one of the eight SESSION_TYPES ids. The coach's plan recorded
 *   `built.id` ("glute-1791180600000") as the type because nothing else
 *   was there to record; the chooser could not read it and proposed the
 *   same session every time. Gentle Care carries none (it is not a type
 *   anybody chose). verify-session-type-live.
 *
 * v57 - P0, SCOPE-MINOR (Graeme, 29 Sep). The app is not designed around
 *   medical conditions. Removed: the exercise-clearance gate (CARDIAC-1),
 *   the ME/CFS and long covid out-of-scope card (CR-2), and the injection
 *   of My exercises into every coach session with "as prescribed, not
 *   mine to change". Sore-area filtering is unchanged: that is the job.
 *
 * v56 - F5, FLAKY-PLANDOSE-2. When the distinct main moves run out, the
 *   top-up adds a cool-down stretch, then a fourth set on moves whose
 *   3 x 10 is our default (never a dose the entry states), so a
 *   bodyweight Upper Body hour at home fills the hour instead of coming
 *   back at 50 minutes one build in five.
 *
 * v55 - Work list 5, GYM-REACH-1. Cardio gets Gym's feature slot: one
 *   machine block when a machine is declared, and only a block that
 *   leaves `leaveMins` (15) for the rest, so the session fits the time.
 *   Somebody with a treadmill had never been offered it in Cardio.
 *
 * v54 - GYM-KIT is off on a gentle day. It narrowed the main pool to
 *   loaded moves before ENERGY-1's low-energy weighting ran, so a low day
 *   could ask MORE energy than an ordinary one (verify-energy1 2b, 7 of
 *   16 loaded runs). Found while widening two sampled gates, 28 Sep.
 *
 * v53 - SMOOTH-P2b. PLAN-DOSE and GYM-KIT. The plan says how much, fills
 *   the time asked for, and a gym gets gym moves.
 *
 *   Found building P2a: most main-block strength moves carry no sets or
 *   reps in the library, so the plan and the player said "Barbell Hip
 *   Thrust · 2 min". Graeme, 28 Sep: "Default for exercises. Yes. Users
 *   can always put stuff in notes or make changes."
 *
 *   withDefaultDose(): a counted strength pattern with no reps gets
 *   3 × 10 (8–12 on a harder day, 2 sets on a gentle one), "each side"
 *   when one-sided, 60s rest unless the entry says otherwise. A copy --
 *   the library entry is never touched. Holds, carries, cardio, yoga,
 *   Pilates and stretches keep their clock. Swaps get the same dose.
 *
 *   The time asked for. 20, 40 and 50 minutes were not keys in the count
 *   table and fell back to the 30-minute shape: a 40-minute request built
 *   about 21 minutes while the coach said "around 40". Counts now
 *   interpolate, and a normal or harder day tops the main block up until
 *   it is within 15% of the time asked for. A gentle day is never padded
 *   -- shorter is the point of it.
 *
 *   exerciseSeconds(): the one time estimate, exported so the plan screen
 *   adds up minutes exactly as the builder trims them.
 *
 *   Gym kit. CON-8 preferred "any equipment", and a band counts, so a
 *   full gym built band rows beside an unused rack. In the main block of
 *   a strength session, weights and machines now lead when there are at
 *   least MIN_CHOICE of them; otherwise any kit; otherwise everything.
 *   Bands stay possible wherever weights are thin.
 *
 * v52 - ENERGY-1 and the FEED-1 reader. Two signals the app collected and
 *   never acted on.
 *
 *   A low-energy day now prefers movements that ask LESS ENERGY. Not a
 *   difficulty cap: difficultyLevel mostly measures coordination, so a
 *   difficulty-5 movement can be easy work done precisely, and capping it
 *   filters the wrong axis.
 *
 *   "That was too hard", twice in the last five, offers an exercise less
 *   often -- never drops it. FEED-READER proved on 12 Sep that this button
 *   reached no live decision at all.
 *
 *   Both sit beside the 'less' preference and share its probabilistic
 *   shape, so neither can empty a slot.
 *
 *   The low-energy coach line is rewritten and, this time, approved.
 *
 * 12 Sep 2026 v51
 *
 * v51 - GYM-MIX-1. A ninth session type: Gym. One long machine block, then
 *   lifting -- the session Graeme could not build, because Full Body
 *   reached no machine past the warm-up and Cardio reached no weights.
 *
 *   The ten-minute rule is NOT loosened. _filterCandidates() takes an
 *   `opts.allowSessionLength` that one slot may ask for, and
 *   verify-gymmix1 test 1b asserts no other type ever builds a
 *   ten-minute-plus item.
 *
 *   TWO FAULTS FOUND BY BUILDING SESSIONS, not by reading this file. The
 *   first draft let any long cardio entry fill the slot, so a gym session
 *   opened with HIIT 30:30, Run Strides, and -- with no machine declared
 *   -- Dance Freestyle. And _trimToDuration() removes the longest main
 *   item first, which is by definition the machine block: it was deleted
 *   on 10 of 12 thirty-minute builds, leaving exactly the session he
 *   complained about.
 *
 * 11 Sep 2026 v50
 *
 * v50 - PROPOSAL-3. todayIntensity finally has a reader here. A low-energy
 *   day builds a smaller working section and a longer settle, and the
 *   coach says so. Downward only: "high" adds nothing. See
 *   _applyTodayIntensity() and verify-proposal3.
 *
 * 08 Sep 2026 v49
 *
 * v49 - LOCATION-1. equipmentForLocation(): the one answer to "what kit
 *   is available where this person is".
 *
 *   buildSession() has no location parameter and never has. Location
 *   exists ONLY as a selector for which equipment list is used, which is
 *   why this lives here, beside the thing that consumes it.
 *
 *   "outside" is bodyweight, not the home list. null is home, because a
 *   session built for home can be done at a gym and one built for a gym
 *   cannot be done at home.
 *
 * 08 Sep 2026 v48
 *
 * v48 - SAVED-2. buildSessionFromSaved(): assembles a session from a
 *   saved one KEEPING EVERY MOVEMENT, for the edit route.
 *
 *   buildSessionFromSelection() intersects the ids with the candidate
 *   pool for the type, filtered by categories, equipment and conditions
 *   as they are NOW. Round-tripping a saved session through it silently
 *   dropped movements: four in, two back on a measured fixture, followed
 *   by "Saved. Your changes are in."
 *
 *   Starting a saved session already keeps every movement, so editing
 *   must not enforce a rule that starting does not.
 *
 * 08 Sep 2026 v47
 *
 * v47 - ROLE-1. Both builders now stamp `role` onto every exercise at
 *   assembly -- "warmup", "main" or "cooldown" -- where the grouping was
 *   already known and had simply never been written down.
 *
 *   Every exercise in every coach-built session left here with `role`
 *   undefined. Ten of ten in a Glute Focus build, so the whole One to one
 *   route, every card. workout.js renders that field as the badge above
 *   the exercise name, so the badge read UNDEFINED in caps -- and the
 *   same expression fed class="exercise-role-badge undefined" and
 *   aria-label="Exercise type: undefined". Shown and spoken.
 *
 *   Found by Graeme on a handset. Nothing in the suite had mounted the
 *   in-session card.
 *
 *   _withRole() spreads rather than mutates: these objects come from the
 *   shared library by reference, and stamping in place would write roles
 *   onto the library itself, so the next session assembled from a
 *   different grouping would inherit the last one's.
 *
 *   Both call sites, not one. buildSession() is the coach route;
 *   buildSessionFromSelection() is build-and-save and Your own. The fault
 *   was in both, and they are reversal-proven separately.
 *
 * 06 Sep 2026 v46
 *
 * v46 - QUICK-INPUTS. buildSession() takes an optional `inputs` merge,
 *   for the case where the COACH chose the type rather than the person.
 *
 *   Quick build is that case. chooseSessionType() consults the class
 *   you are in, then what the arc says is thin, then what has not come
 *   up lately -- and none of it reached the stored record, so Quick
 *   build had the same empty `inputs` TWO-ENGINE fixed on the One to
 *   one route.
 *
 *   MERGED UNDER, not over. sessionType, durationMins and equipment are
 *   what THIS function actually used, and a caller must not be able to
 *   overwrite the record of that with something it merely intended.
 *   Reversal-proven both ways round.
 *
 * 05 Sep 2026 v45
 *   DUPE-SECTION. One exercise, one appearance.
 *   buildSessionFromSelection() filtered each section against the
 *   selected ids INDEPENDENTLY, so an exercise matching two sections'
 *   categories was placed twice. Measured before the fix: 28 of 32
 *   type x duration combinations affected, worst stretch/60 at 13
 *   duplicates in 28 entries, and mobility/15 showing Hip Flexor
 *   Stretch three times in eight. buildSession() never had the fault
 *   -- it has carried alreadyChosen across all three sections since it
 *   was written. The rule was stated in one function and never applied
 *   to the other. Main claims first HERE only; buildSession()'s order
 *   is unchanged on measurement (6.31 vs 6.32 main slots over 280
 *   constrained builds). Gate: tools/verify-dupesection.mjs.
 *
 * 05 Sep 2026 v44
 *   SWAP-1 (engine half). The grouping vocabulary, the soreness levels
 *   and the one-for-one replacement. The UI half is in
 *   js/views/session-builder-ui.js v13.
 *
 *   Three things worth carrying forward, all found by tracing the real
 *   pools rather than reading the code:
 *
 *   1. The spec's "~90 exercises" is 188 for a full-body thirty-minute
 *      session. Nobody had counted it.
 *   2. Grouping by lead body area left FIFTEEN entries in no group,
 *      and eleven of them sat in one full-body main section — tying for
 *      the largest bucket on the screen. Two groups fix it; a tripwire
 *      bucket the gate proves empty stops the same thing recurring
 *      silently when content lands.
 *   3. The 7 threshold is pinned to getActiveConditionIds BY BEHAVIOUR
 *      in verify-swap1, not by a comment claiming they agree.
 *
 *   STRETCH_ZONES IS NOT TOUCHED. Extending it would have pushed a new
 *   chip into the stretch zone picker through zonesWithCoverage() — a
 *   second feature changed silently, which is the fault shape this build
 *   keeps finding.
 *
 * 03 Sep 2026 v43
 *   ZONE-WEIGHTING. affectsAreas lists everything an exercise touches,
 *   in no stated order, and every consumer treated all of it equally.
 *
 *   THE SYMPTOM. Inchworm is tagged ["hamstring", "hip-flexor",
 *   "shoulder", "lower-back"], so it counted as a shoulder stretch. A
 *   persona asking for neck and shoulders was handed four leg stretches
 *   out of five, every one of them a legitimate "match".
 *
 *   THE DATA WAS ALREADY ORDERED AND NOTHING READ IT. Tested rather than
 *   assumed: of 91 exercises whose NAME names a body part, 79% have that
 *   part first in affectsAreas, and most of the rest are defensible
 *   judgements -- Side-Lying Hip Abduction leads with glutes, which is
 *   correct. So primacy exists in the content; the code discarded it.
 *   This is a code fix, not a 551-entry authoring job.
 *
 *   RANK, DO NOT FILTER. Matching only the first two areas fixes
 *   Inchworm and drops Neck & shoulders from 12 usable stretches to 5,
 *   below the offering floor -- it would have removed Bend's headline
 *   zone to fix a bug. So primary matches LEAD and incidental matches
 *   still fill behind them. Same conclusion ARC-3 reached about
 *   categories, for the same reason: a filter over a library this size
 *   eventually returns nothing.
 *
 *   PRIMARY_DEPTH = 2, not 1. A stretch commonly has a genuine pair --
 *   Hip Flexor Stretch is ["hip", "hip-flexor", ...] and both are the
 *   point. Depth 1 would have made the second half of every such pair
 *   incidental.
 *
 *   MIN_ZONE_CONTENT 6 -> 5, and now counted on PRIMARY matches only.
 *   The floor exists so a zone can lead a session without repeating
 *   itself, and the shortest stretch session has 5 main slots -- so 5 is
 *   the number the floor was always reaching for. Counting primary-only
 *   at 5 hides exactly the same three zones as counting everything at 6
 *   (Chest, Inner thigh, Wrists & arms), so nothing offered today is
 *   withdrawn -- what changes is that the offer is now honest.
 *
 * 02 Sep 2026 v42
 *   ARC-3 + SELECT-MERGE. Zone focus now actually leads selection.
 *
 *   WHAT WAS WRONG. _applyZoneFocus reordered exercises WITHIN each
 *   category's pool, but both selection paths take one exercise from
 *   EACH category before filling anything -- so reordering inside a
 *   category never changed which categories got a seat. With six main
 *   categories and five slots, nearly every category got one whatever
 *   the person asked for. A 5K runner who chose calves, hamstrings, hips
 *   and glutes was handed a chest opener, a neck stretch and a lumbar
 *   rotation. Found by tracing a real session, not by reading the code.
 *
 *   Depth is what a focus asks for. Breadth is what one-per-category
 *   guarantees. They are in direct conflict, and previously breadth won
 *   every time.
 *
 *   THE FIX IS A DECLARED BUDGET, not a reordering. focusBudget(count)
 *   splits the slots explicitly: roughly 60%, never all of them, and
 *   never fewer than one left for breadth once a section has three or
 *   more slots. A focused session is mostly what you asked for and still
 *   contains something you did not -- which is the whole argument for a
 *   coach rather than a filter.
 *
 *   Three earlier attempts tried to fix this by sorting categories, then
 *   by dropping zero-scoring categories, then by doing both on the
 *   second path. Each CHANGED the output without FIXING it, because one
 *   tangential match -- a single entry in supine-rotation that happens to
 *   affect glutes -- is enough to win a category a guaranteed seat.
 *   Those attempts were reverted rather than shipped. Ordering was the
 *   wrong lever; the number of slots was the right one.
 *
 *   SELECT-MERGE. There are two selection paths: poolFor() serves "I'll
 *   choose my own" and selectFromCategories() serves "suggest something
 *   for me". Fixing only the first made them disagree -- the self-
 *   directed path honoured zones while the coach-built path ignored
 *   them, which is worse than neither working.
 *
 *   They are NOT merged into one function, deliberately. Their contracts
 *   genuinely differ: poolFor returns every candidate flagged
 *   `recommended`, selectFromCategories returns picks weighted by
 *   preferences, continuity and randomness. Collapsing them would mean
 *   rewriting both. What IS shared is the POLICY, and that is now one
 *   definition -- focusBudget() and zoneMatcher() -- used identically by
 *   both. The duplication that caused this fault was the policy, not the
 *   plumbing.
 *
 * 31 Aug 2026 v41
 *   ZONE-1. Choose the body zones a stretch session works.
 *
 *   STRETCH_ZONES groups the 22 raw `affectsAreas` values into the 11
 *   zones a person actually thinks in. "Neck & shoulders" is one thought;
 *   `shoulder` and `rotator-cuff` are two tags.
 *
 *   ZONES ARE OFFERED ONLY WHERE THE CONTENT EXISTS. zonesWithCoverage()
 *   counts live and hides anything below MIN_ZONE_CONTENT, so the picker
 *   can never offer a zone that would return three exercises and repeat
 *   two of them. Measured 31 Aug: 8 of 11 zones clear the floor; Chest
 *   (3), Inner thigh (4) and Wrists & arms (2) do not, and are hidden
 *   until the content lands rather than shipped thin.
 *
 *   That makes the picker a live coverage readout as well as a control.
 *   A zone appearing is the signal that its content is done.
 *
 *   THE FILTER IS A PREFERENCE, NOT A GATE. Zone-matching exercises come
 *   first; the rest still follow. A person who picks Hamstrings gets a
 *   hamstring-led session, not four hamstring stretches and a short
 *   session -- and never an empty one, which is what a hard filter over a
 *   library this size would eventually produce.
 *
 * 31 Aug 2026 v40
 *   SECTION-RULES. The fourth instance of one pattern, fixed as a
 *   mechanism rather than a fourth patch.
 *
 *   W2-1 named this on 14 Aug: "a filter correct against a curated pool,
 *   left in place after the pool became the whole database." CON-6 made
 *   every section draw from all 551 entries. The CATEGORY NAMES were
 *   written when each pool was hand-curated, so they still read as if
 *   they carry intent, and they do not:
 *
 *     `activation`     -> region-blind. A Lower Body warm-up offers
 *                         Shoulder CARs, Wrist CARs, Grip Strengthening.
 *     `glute-stretch`  -> character-blind. Resolves to Warrior II, Tree
 *                         Pose, Bridge Pose. Standing balance work.
 *     `hip-mobility`   -> character-blind. 47 entries, 31 of them not
 *                         stretches: Monster Walk, a banded glute
 *                         strengthening drill, in a Stretch warm-up.
 *
 *   TWO AXES, NOT THREE BUGS. Region and character. Both already exist
 *   in the data and neither needed a schema change:
 *
 *     `affectsAreas`    -- 22 values, present on 551/551. The region axis.
 *     `movementPattern` -- 42 values, present on all. The character axis.
 *
 *   `contentType` was the obvious third candidate and is REJECTED: it is
 *   missing on 188 of 551 entries, so filtering on it would silently drop
 *   a third of the library while looking like it worked.
 *
 *   sectionRules is OPT-IN per type per section. A type that declares
 *   nothing behaves exactly as before, so the six existing types are
 *   untouched unless named here. Three forms:
 *
 *     allowPatterns   -- whitelist of movementPattern
 *     denyPatterns    -- blacklist of movementPattern
 *     excludeAreasOnly -- drop an exercise only when EVERY area it
 *                        affects is inside the listed set
 *
 *   The third is deliberately narrow. A blunt "must include a leg area"
 *   would have thrown out cat-cow and pelvic tilt, which belong in a
 *   lower-body warm-up. Excluding only the exercises that are ENTIRELY
 *   elsewhere removes Wrist CARs and keeps everything that touches both.
 *
 *   Starvation is the risk with any whitelist, and it is not guessed at:
 *   verify-w2 already asserts no section is starved for any type at four
 *   activity levels, and it derives its type list from SESSION_TYPES, so
 *   it covers these rules automatically.
 *
 * 31 Aug 2026 v39
 *   STRETCH-3. A Stretch session was mostly mobility drills.
 *
 *   THE ARITHMETIC, which is the whole story. 15 minutes on "Mostly
 *   mobility" gives warmup 2 x 1.5 = 3 and main 3 x 0.7 = 2. Three
 *   mobility drills and two stretches, in a session called Stretch.
 *   The allocation presets were written for strength sessions, where
 *   "more warm-up and stretching, less load" means more stretching. On a
 *   Stretch session it means LESS, because the stretching is the load.
 *
 *   TYPE_COUNTS lets a session type state its own base shape. Stretch's
 *   work IS the held positions, so its main is large and its warm-up is
 *   small -- enough to not stretch cold, no more. On "Mostly mobility"
 *   that now yields roughly 2 warm-up and 4 stretches instead of 3 and
 *   2. The presets still apply on top and still mean something; they
 *   just no longer invert the session.
 *
 *   TWO CATEGORY FAULTS, found by printing what the categories actually
 *   return rather than counting them:
 *
 *   `glute-stretch` IS NOT A STRETCH CATEGORY. It resolves to
 *   hip-rotation and yoga-pose -- Warrior II, Chair Pose, Tree Pose,
 *   Half Moon, Warrior III, Bridge Pose. Standing balance work. Dropped
 *   from Stretch; the category definition itself is a content fault and
 *   is booked separately rather than edited here, because Glute Focus
 *   and Mobility both rely on it and changing it under them is a
 *   different change.
 *
  *   THE FILL POOL WAS THE REAL CULPRIT. `static-stretch` and
 *   `deep-stretch` overlap heavily, so on first ship I kept the bigger
 *   one -- 53 against 30 -- without looking inside it. `deep-stretch` is
 *   43% yoga poses: Downward Dog, Warrior I, Warrior II. Since the fill
 *   pool supplies every slot the small specific categories do not, those
 *   poses were most of a short session. `static-stretch` is 30 entries
 *   and 0% non-stretch, so it is the fill now. Smaller and correct beats
 *   larger and mixed.
 *
 *   `lat-stretch` is also dropped: all 3 of its entries are inside
 *   `thread-needle` (7), so it was a second pick on the same pool. The
 *   gate found it, not me -- I had checked the pools I suspected and
 *   stopped there.
 *
 *   The counting mistake worth remembering: yesterday I checked these
 *   categories had CONTENT and never checked WHAT content. 15 entries is
 *   a reassuring number and says nothing about whether they are
 *   stretches.
 *
 * 31 Aug 2026 v38
 *   BYPASS-DOOR + STRETCH-1 warm-up correction.
 *
 *   severeZoneToday() is now EXPORTED. It was private so that every route
 *   through buildSession() got the same answer, and that reasoning still
 *   holds for the decision itself -- what changes is that the builder UI
 *   needs to ASK the question before it starts, not discover the answer
 *   after five minutes of work. Found on device: at pain 8 you could walk
 *   the whole builder -- type, duration, split, equipment, hand-pick
 *   every exercise -- and be handed the Gentle Care card at the end. The
 *   decision had already been made before the first tap. Being told at
 *   the door is kinder AND more honest than being told at the till.
 *
 *   The export does not move the decision. The bypass still fires inside
 *   both build functions, exactly as before, so a route that skips the
 *   door still gets caught. The door is an addition, not a replacement.
 *
 *   STRETCH-1 CORRECTION. Stretch is now excluded from the pulse-raiser
 *   rule, alongside Cardio and Mobility. Shipped this morning it was not,
 *   so a Stretch warm-up served Seated Punches and Seated Arm Cycling --
 *   `cardio-warmup` is region-blind in the same way `activation` is, and
 *   a stretch session does not want a pulse raiser reserving a slot. The
 *   category is dropped from Stretch's warm-up for the same reason.
 *
 * 31 Aug 2026 v37
 *   STRETCH-1. An eighth session type: Stretch.
 *
 *   Mobility already existed but its main work is ACTIVE range of motion
 *   -- CARs, pilates, yoga-flow, rehab-control. `deep-stretch` appeared
 *   in exactly one place in the whole file, as a cool-down. So somebody
 *   who wanted twenty minutes of stretching had to pick Mobility and was
 *   handed controlled articular rotations instead. Asked for by people
 *   already using the app.
 *
 *   NO NEW CONTENT. Counted by running matchCategory over the live
 *   database rather than assuming: static-stretch 30, deep-stretch 53,
 *   glute-stretch 15, hamstring-stretch 9, hip-flexor-stretch 8,
 *   thread-needle 7, supine-rotation 4, chest-stretch 3, lat-stretch 3.
 *   Ample before condition and equipment filtering.
 *
 *   MAIN CATEGORY ORDER IS LOAD-BEARING. poolFor() takes one exercise
 *   from each category in order and only then fills remaining slots from
 *   the top of the list. The small, region-specific categories are
 *   therefore listed FIRST, so a short session gets hamstrings, hips,
 *   glutes and chest before the two large generic pools absorb what is
 *   left. Reversed, a 15-minute stretch session would be five entries
 *   deep in `deep-stretch` and all of them hip openers.
 *
 *   `joint-rotation` is NOT used here. It reads like a real category and
 *   matches zero entries in the database -- checked before writing it in
 *   rather than after wondering why a section was thin.
 *
 *   The warm-up categories are deliberately not empty. Stretching cold
 *   is worse than not stretching, and the warm-up safety floor applies
 *   to this type exactly as it does to the others.
 *
 * 16 Aug 2026 v36
 *   SEVERE-1. The Gentle Care bypass, on both entry points. Rollback is
 *   one constant: SEVERE_BYPASS_ENABLED.
 *
 * 15 Aug 2026 v35
 *
 * v35 - PROG-1 attempted, reverted, and MY CONCLUSION ABOUT IT
 *   CORRECTED the same evening. Read this before trying it again.
 *
 *   THE ONE REAL FIX: _difficulty() lifted to module scope. It was
 *   defined inside _filterCandidates(), so selectFromCategories() could
 *   not see it. One definition now. That part stands.
 *
 *   THE GAP, which is real: programme phases declare an intensityBias
 *   ('gentle' | 'moderate' | 'challenging') that climbs across twelve
 *   weeks. It reaches coach-proposal.js and NOT this door, so somebody
 *   on a programme who uses the session-builder gets week 10 built the
 *   same as week 1.
 *
 *   WHAT I ACTUALLY ESTABLISHED, AND WHAT I DID NOT.
 *
 *   I added a phase preference here, measured a 3% difficulty change
 *   across 200 sessions, and concluded that progression cannot be
 *   delivered by preference because 393 of 551 entries sit at difficulty
 *   1-2. I wrote that up as a finding.
 *
 *   It is not a finding. Instrumenting the block showed it executed ZERO
 *   times in that test configuration, so the 3% was run-to-run noise on
 *   unchanged behaviour. The idea was never tested. Whether it works is
 *   still unknown.
 *
 *   I also claimed a ReferenceError thrown in here was swallowed
 *   upstream and produced a fallback session, and logged it as SILENT-1.
 *   Injecting a throw deliberately shows it propagates cleanly.
 *   SILENT-1 DOES NOT EXIST. The claim was wrong.
 *
 *   RESOLVED, 15 Aug evening, and this is the third correction on the
 *   same item. The block was NOT unreachable. Instrumenting the anchor
 *   point directly shows pickFrom()'s body runs nine times per session
 *   and sees warmup, main and cooldown.
 *
 *   My "executed zero times" reading was an artefact of where I put the
 *   probe: immediately AFTER the getPhaseBias() call, so anything going
 *   wrong on that line meant the probe never fired and I read the
 *   silence as the block not running.
 *
 *   So the placement is fine and the idea is still untested. Retrying it
 *   is worthwhile. The thing to verify first is getPhaseBias() resolving
 *   correctly from inside this module -- probe BEFORE it, not after.
 *
 * 14 Aug 2026 v34
 *
 * v34 - W2-7. 'less' no longer behaves identically to 'avoid'.
 *
 *   CORRECTION to my own Wave 2 note, recorded rather than quietly
 *   dropped. I reported that session-builder never read
 *   exercisePreferences. It read BOTH levels already -- 'avoid' at the
 *   candidate filter, 'less' at selection. I had grepped for a store.set
 *   and concluded from the absence of a writer that there was no reader.
 *
 *   The real defect was narrower and more interesting: 'less' was
 *   implemented as "never chosen while something else exists", which in
 *   a pool of fifty is never. Measured: an exercise served 24 times in
 *   60 sessions dropped to 0 under 'less' -- identical to 'avoid'. A
 *   deliberately two-level signal had collapsed to one, and the gentler
 *   option was doing the harsher thing. Now probabilistic: roughly a
 *   fifth of its previous rate, never zero.
 *
 * 14 Aug 2026 v33
 *
 * v33 - CARDIAC-1. exerciseClearance gates LOADED STRENGTH work only.
 *   Persona 2.5 declared a heart condition and the buildable pool changed
 *   by zero exercises. Mobility, walking, breathing and bodyweight stay
 *   open at every value, and null means not-asked, never not-cleared.
 *
 * 14 Aug 2026 v32
 *
 * v32 - W2-6. Section novelty now SCALES with sessionVariety instead of
 *   being added flat on top of it. "Something like last time" was
 *   delivering 40% overlap because the warm-up and cool-down weighting
 *   overrode the person's answer. 'balanced' and 'varied' unchanged.
 *
 * 14 Aug 2026 v31
 *
 * v31 - W2-1. The difficulty ceiling now applies to cooldown as well as
 *   main and warmup, with the same relax-if-empty protection. Persona
 *   trace Wave 2. Rebased onto v30 (CAP-6b) -- different region of the
 *   file, no interaction with _capabilityUnrestricted().
 *
 * 13 Aug 2026 v30
 *
 * v30 - CAP-6b. impactSafe removed from _capabilityUnrestricted().
 *   Found by the Wave-2 verification trace: persona 2.12, a 33-year-old
 *   desk worker who is fully capable but answered "no" to whether both
 *   feet leave the ground. That is a statement about IMPACT, not about
 *   needing a chair -- and it made the person read as restricted, so
 *   adapted content stayed at full weight and he received FOURTEEN
 *   seated or supported items across nine sessions. Now one.
 *
 *   I conflated two separate axes when writing CAP-6. Impact is already
 *   handled properly and separately by the impact gate; somebody who
 *   cannot jump can still stand, hinge, press and pull.
 *
 * 13 Aug 2026 v29
 *
 * v29 - DEDUPE-1. pickFrom() will not select an exercise whose NAME is
 *   already in the session. `chosen` is a Set of IDS, so identity was
 *   checked by id while the person reads the name -- both members of a
 *   same-named pair could land in one session and somebody could read
 *   "Burpee" twice on one screen. Same shape as the 11 Aug duplicate-
 *   OBJECT fix, which was invisible to an identity check; this one was
 *   invisible to an id check.
 *
 * 13 Aug 2026 v28
 *
 * v28 - VOICE-2. Session opening lines become rotating pools of eight
 *   per type, replacing one fixed string each. Free is locked to Full
 *   Body at 30 minutes, so persona 2.12 read a byte-identical sentence
 *   at the top of every session he ever did -- for a product whose whole
 *   differentiator is the coach, the person with the least to
 *   personalise against got the least varied coach. Eight sessions
 *   before a repeat now, from one.
 *
 *   Rotation on completed-session count, never Math.random(): random
 *   will happily hand the same line twice running, which is the exact
 *   complaint. Partials do not advance it, matching COUNT-1.
 *
 *   Lines written and approved by Graeme -- do not paraphrase.
 *
 * 13 Aug 2026 v27
 *
 * v27 - FIX-5. Sport-conditioning content (sled sprints, agility
 *   ladders, reactive change of direction) joins the gym-session
 *   de-prioritisation, tagged discipline: 'sport' at source. It reached
 *   persona 2.15's Lower Body session as category 'cardio',
 *   movementPattern 'locomotion' -- a correct description of a sled
 *   sprint and no help in deciding whether it belongs in a barbell
 *   session. Preference, not exclusion: personas 2.3 and 2.9 exist and
 *   this is exactly their content.
 *
 * 13 Aug 2026 v26
 *
 * v26 - C4 residuals + SEL-1 + FIX-4.
 *
 *   FIX-1 (C4-1) discipline fit. Yoga and Pilates movements sort behind
 *   everything else in a gym-shaped session. Measured by reversal:
 *   12 yoga/pilates entries across 12 Lower Body sessions became 0.
 *   The markers ('yoga-pose', 'pilates-move') already existed and
 *   nothing had ever read them -- the same shape as C2 and C3.
 *
 *   FIX-2 (C4-3) the opening pick. The anchor mechanism was NOT the
 *   fault and was nearly rebuilt on that misreading. SECTION_NOVELTY
 *   .main is 0.0, so a main lift already holds once chosen -- persona
 *   2.15 kept Paused Goblet Squat faithfully for three weeks. The fault
 *   was one line earlier: her FIRST session picked at uniform random
 *   from everything unseen, so a goblet squat and a barbell front squat
 *   were equally likely, and continuity then preserved the coin toss.
 *   A first-ever main pick now prefers the loadable option the person
 *   owns the kit for, when their goal is strength. She now opens with
 *   Barbell Front Squat and it holds.
 *
 *   SEL-1. The reserved cardio-warmup slot now honours 'less'
 *   preferences and discipline fit. Telling the coach "not a fan" and
 *   watching it open every session with that exercise is worse than
 *   never being asked.
 *
 *   Scope trap worth recording: the pulse slot runs ~120 lines BEFORE
 *   pickFrom's locals are declared, so referencing `wantsGymDiscipline`
 *   there threw a temporal-dead-zone error that was invisible in review
 *   and immediate at runtime. CROSS_DISCIPLINE and GYM_SESSION_TYPES
 *   are module scope for that reason.
 *
 * 13 Aug 2026 v25
 *
 * v25 - C2 + sourceLibrary. The rehabilitation library no longer reaches
 *   people with no declared condition; condition work is delivered by
 *   conditionProgrammes.js, which this filter does not touch.
 *
 *   AND THE TRAP IT EXPOSED. The first version of this filter tested
 *   `ex.category === "rehabilitation"`. It ran on every candidate and
 *   excluded NOTHING, because matched.push() overwrites `category` with
 *   the SESSION category ("squat-pattern") before any filter sees it.
 *   It read as correct and did nothing at all. `sourceLibrary` now
 *   preserves the entry's own library. Any future filter reading
 *   ex.category inside _filterCandidates has the same bug waiting.
 *
 * 13 Aug 2026 v24
 *
 * v24 - CAP-6 (C3). Adapted content is de-prioritised for people who do
 *   not need it. The capability screen answers "what CAN this person
 *   do?" and every gate built on it subtracts; nothing ever asked "what
 *   does this person NEED?", so an engine that only subtracts hands
 *   adapted work to everybody able to perform it. Traced 13 Aug,
 *   persona 2.15: Seated Arm Cycling x9 in three weeks against Barbell
 *   Bench Press x5, and three of her last four sessions OPENED with
 *   seated shoulder rolls.
 *
 *   Preference, never exclusion -- same shape as the 'less' rule it
 *   sits beside. If a category has nothing else, adapted comes back, so
 *   no session can be starved and the CAP-4 warm-up floor holds.
 *
 *   AND THE BUG UNDERNEATH IT. The rule went in and persona 2.15 still
 *   opened with Seated Arm Cycling. The reserved cardio-warmup slot
 *   picks at random from its own pool and consults NONE of the
 *   preference rules in pickFrom -- not 'less', not adapted, not
 *   continuity -- while sixteen non-adaptive options sat unreachable.
 *   It also declared `const pickFrom = ...`, SHADOWING the function of
 *   the same name, so at the call site it read exactly as though it
 *   were using the real selector. Three passes over this file missed it
 *   for that reason. Renamed to pulsePool.
 *
 *   STILL OPEN, logged as SEL-1: that slot continues to ignore 'less'
 *   preferences, so somebody can say "not a fan" and keep receiving it
 *   as their opener. Same root cause, wider than this file's scope.
 *
 * 12 Aug 2026 v23
 *
 * v23 - EMP-2. session.rationale.adjusted now records whether the coach
 *   VISIBLY adapted today. Empathy Transfer Stage 2 Prompt B is written
 *   for exactly that moment and its condition was unevaluable, because
 *   nothing anywhere recorded that an adjustment had happened. Written
 *   onto the session rather than as a new store field: generatedSession
 *   is already persisted, and this is a fact about one session, not a
 *   standing property of the person. See the note at the write site.
 *
 * 12 Aug 2026 v22
 *
 * v22 — C2/C3, third-pass persona trace.
 *   C2: contentType 'practice' now excluded from component selection. 140
 *   of 556 entries are complete standalone sessions, and this file had
 *   never read the field — so a 60-minute cardio build returned C25K Week
 *   1 AND Week 2 AND a 20-minute run in one session. CON-6 did not close
 *   this: moving to the shared database is what brought the practices in.
 *   C3: the duration estimate no longer triples duration-based exercises.
 *   `ex.sets || 3` multiplied a 20-minute run by 3; a 60-minute request
 *   was labelled "552–562 mins". Fixed at both parallel call sites.
 *   C4: sessions are now trimmed to the requested duration. Fixing C3
 *   exposed a separate fault it had been masking — EXERCISE_COUNT
 *   allocates a fixed count, and count stops being a proxy for time once
 *   entries range from 1 to 9 minutes each. A 60-minute request was
 *   producing 104 minutes of work and a 30-minute request over 60.
 *   Correctly labelling a 100-minute session as 100 minutes is not a fix
 *   when the person asked for 60. Trims main only, longest first, never
 *   below 3, never warmup or cooldown, never prescribed.
 *   C1 (partial): _loadsLegs() no longer proxies "loads the legs" as "has
 *   equipment or is difficulty 3+". The gate caught Seated Leg Extension
 *   passing that test — bodyweight, low difficulty, and the exact exercise
 *   the CAP-5 note exists to prevent.
 *
 * 11 Aug 2026 v21
 *
 * v21 - Full sweep. Seven new categories wired in, closing an audit
 *   finding that 85 of 544 exercises -- 15.6% of the database -- matched
 *   no category any session type declared. Arm isolation, gentle cardio,
 *   foam rolling, pilates, yoga flows, swimming and rehabilitation
 *   control work were all written, tagged and unreachable.
 *
 * 11 Aug 2026 v20
 *
 * v20 - EQ-1. "balance-work" and "power" wired into Lower, Full, Core,
 *   Cardio and Mobility. Traced a home user's own equipment list and
 *   found his balance board reachable by NO session type at all, and
 *   his jump box and skipping rope reachable only through Cardio.
 *
 * 11 Aug 2026 v19
 *
 * v19 - CAP-5. Leg function gated separately from standing. An 8-week
 *   trace of a wheelchair user found him correctly given seated work
 *   and then handed Seated Leg Extension and Seated Hamstring Curl.
 *   'limited' still allows unloaded leg movement, because keeping what
 *   function exists is worth more than protecting it into disuse.
 *
 * 11 Aug 2026 v18
 *
 * v18 - RAT-1. No category may supply more than a third of a section.
 *   Found in the 8-week persona trace: a 76-year-old's Mobility session
 *   opened with five breathing practices in a row, because Mobility
 *   declares two warm-up categories for five slots and one of them
 *   holds 21 entries.
 *
 * 11 Aug 2026 v17
 *
 * v17 - Every session now carries a rationale. Graeme: "I'd like the
 *   coach to consider my goals and in the programme selected be able to
 *   explain why this chosen exercises works... There's a set of
 *   activities, rationale, long term programme. But it's always
 *   explained and connected." See data/session-rationale.js.
 *
 * 11 Aug 2026 v16
 *
 * v16 - Exercise preferences honoured. conditionProgrammes.js has
 *   applied these since 04 Aug and this file never has, so telling the
 *   coach you were not a fan of something changed your prescribed
 *   programme and did nothing to your generated sessions. 'avoid'
 *   removes; 'less' sorts to the back rather than being removed,
 *   because "not a fan" is not "never again".
 *
 * 11 Aug 2026 v15
 *
 * v15 - CAP-3. trainingIntent tilts main-section selection. "maintain"
 *   prioritises carries, grip, balance, sit-to-stand and floor transfer
 *   -- the capacities that go first and that decide independence --
 *   rather than doing less of everything. "recover" leans on the
 *   rehabilitation library. Prioritised, never exclusive.
 *
 * 11 Aug 2026 v14
 *
 * v14 - CAP-1. Selection now reads store.capabilityProfile(), which
 *   measures what a person CAN do rather than how often they move.
 *   Three gates: impact (both feet leaving the ground), floor access,
 *   and balance confidence -- the last being its own axis, because
 *   Warrior III is low impact and moderate difficulty and completely
 *   wrong for someone worried about falling. The screen can only lower
 *   a ceiling, never raise one.
 *
 * 11 Aug 2026 v13
 *
 * v13 - Persona trace round 2. Four changes,
 *
 *   (impact gate) Raising the ceilings served a frail sedentary
 *   76-year-old Lateral Hops and sprint mechanics. Difficulty and
 *   impact are different axes -- for a conditioned person a jump squat
 *   IS easy, and the risk in a plyometric is landing force and fall
 *   risk, neither of which scales with how hard it feels. Impact is now
 *   gated separately: sedentary, light and returning users get no
 *   jumping, bounding, sprinting or landing work. Gated on capability,
 *   not age, deliberately.
 *
 *   Three further changes, all from executing live
 *   code against the personas rather than reading it.
 *
 *   (2.15, fit mid-20s) Slot-weighted anchoring. CONT-1 anchored every
 *   slot equally and got it exactly backwards: her eight most-repeated
 *   exercises after eight weeks were three cardio warm-ups and five
 *   accessories, not one barbell lift. Pool depth, not intent -- thin
 *   warm-up categories repeat, deep main categories rotate. Main now
 *   anchors hard; warm-ups and cool-downs rotate freely.
 *
 *   (2.15) Difficulty ceilings raised. They topped out at 3 on a 1-10
 *   scale, leaving fourteen exercises unreachable by any user at all --
 *   treadmill intervals, sled push, renegade rows, ab wheel, the
 *   weighted core work written for exactly her.
 *
 *   (2.13/2.14) sessionVariety honoured. Novelty rate now follows the
 *   person's stated preference rather than one default serving the
 *   novelty-seeking and predictability-seeking personas equally badly.
 *
 * 11 Aug 2026 v12
 *
 * v12 - Persona trace findings (2.10 and 2.11). Three defects, all
 *   found by executing live code rather than reading it.
 *
 *   (2.11, duplicates) A session could contain the same exercise twice
 *   -- measured at 12% of all sessions. CON-6's per-category object
 *   spread defeated the identity-based dedupe guard. Now guarded by id
 *   across all three sections.
 *
 *   Two safety gaps, both
 *   found by executing live code rather than reading it.
 *
 *   (2.11, Mum, 76, mindfulness-led) 30 entries carry no
 *   difficultyLevel, and every read was `(ex.difficultyLevel || 1)` --
 *   treating an untagged exercise as the EASIEST possible. Backwards
 *   for safety. She was served Warrior III, a single-leg balance pose
 *   and a real fall risk for her. New _difficulty() falls back to
 *   energyRequired, which is present on all 497.
 *
 *   (2.10, Dad, 76, Dad, 76, frail, sedentary). The
 *   difficulty ceiling applied to "main" only; warmups were exempt.
 *   That was safe while warmups came from a curated 70-entry pool of
 *   hand-written warmups, and stopped being safe at CON-6 when they
 *   began coming from all 497 shared exercises. Traced live: a
 *   sedentary 76-year-old was served "High Knees" as his opening
 *   pulse-raiser. The ceiling now applies to warmups, with the safety
 *   floor protected by relaxing rather than exempting.
 *
 * 11 Aug 2026 v11
 *
 * v11 - CONT-1. Selection is continuity-aware. It was Math.random() over
 *   the candidate pool every session, from 497 exercises, so a person met
 *   a given movement roughly once and then not again for weeks. No
 *   progressive overload, no skill acquisition, no familiarity -- and the
 *   whole watchOut library was decorative, because you cannot correct a
 *   fault you never repeat. Exercises met before and recently are now
 *   strongly preferred, bounded by a 21-day recency window, an 8-session
 *   mastery ceiling and a 25% novelty rate. Depends on store.js v22's
 *   exerciseHistory, which did not exist until today: the product
 *   recorded that a session happened and how many exercises it had, never
 *   which ones.
 *
 * 11 Aug 2026 v10
 *
 * v10 - CON-8. Equipment is now a preference, not only a permission.
 *   Until now nothing ever preferred a barbell when the person was
 *   standing next to one: equipment gated what was ALLOWED, and since
 *   bodyweight is the large majority of the database, random selection
 *   handed gym users sessions they could have done in their living room.
 *   Reported twice by Graeme, and confirmed by trace both times. Within
 *   each category, equipment-using exercises are now picked first when
 *   the person has meaningful kit. Bodyweight fallback unchanged.
 *
 * 11 Aug 2026 v9
 *
 * v9 - CON-6. The private EXERCISE_POOL is gone. _filterCandidates() now
 *   selects from the shared 461-entry database in js/data/exercises/ via
 *   the new js/data/session-categories.js, which maps this file's 39
 *   fine-grained categories ("hip-hinge", "anti-rotation") onto queries
 *   over movementPattern, category and affectsAreas -- rather than
 *   re-tagging 461 entries with a second parallel vocabulary that would
 *   drift from the first.
 *
 *   What this fixes, all at once: 61 pool entries rendered near-blank
 *   because they were in the retired description/cues shape; 139 practice
 *   entries and the whole yoga library were unreachable from the builder;
 *   and every shared fix had to be written twice, with the second write
 *   found only after a live bug (PT-11, CON-2, PT-19 all had this shape).
 *
 *   Section is no longer stored per entry. It was never a property of an
 *   exercise -- a hip mobility drill is a warm-up in a Lower Body session
 *   and main content in a Mobility session -- and storing it is why the
 *   pool duplicated entries. It now comes from which SESSION_TYPES list a
 *   category appeared in, with a difficulty and energy ceiling applied to
 *   warm-ups so nothing strenuous can land there.
 *
 *   Four machine warm-ups the pool had and the database did not were
 *   ported into exercises/cardio.js v2 first. Nothing was deleted before
 *   it existed somewhere better.
 *
 * 11 Aug 2026 v8
 *
 * v8 - All four machine cardio-warmup entries (bike, treadmill, cross
 *   trainer, rower) rewritten to the Exercise Entry Standard. They were
 *   authored 05 Aug with description/cues and rendered as a name and a
 *   duration and nothing else - which is what Graeme saw when a gym
 *   session finally produced a cross trainer warm-up and still gave him
 *   no guidance at all.
 *
 *   SCOPE NOTE, honestly stated: this brings all 9 cardio-warmup entries
 *   to the standard. THE OTHER 61 ENTRIES IN THIS POOL ARE STILL IN THE
 *   LEGACY SHAPE and still render near-blank on this route. That is not
 *   a defect introduced here; it is the pre-existing state of the whole
 *   private pool and the substance of CON-6. It is recorded here rather
 *   than left implicit so nobody has to rediscover it.
 *
 * 11 Aug 2026 v7
 *
 * v7 - The five pulse-raisers added in v6 were authored with
 *   description/cues, the shape the Exercise Entry Standard retired
 *   earlier the same day. They therefore rendered as a name and a set
 *   count and nothing else - the PT-13 failure, self-inflicted, in
 *   content written hours after the standard that forbids it. All five
 *   rewritten in full to the standard: instructions, why, coaching,
 *   watchOut. Recorded rather than quietly corrected, because the cause
 *   was matching the surrounding file's legacy style instead of the
 *   standard, and that will recur until CON-6 retires this pool.
 *
 * 11 Aug 2026 v6
 *
 * v6 - PT-19. Every session now opens with a pulse-raiser unless there is
 *   a named reason it should not, and the reason is spoken. Three
 *   compounding causes found: (1) "cardio-warmup" was listed last of four
 *   categories with three slots available, so the selection loop broke
 *   before reaching it -- no generated session contained one, at home OR
 *   in a fully-equipped gym; (2) all four cardio-warmup entries required a
 *   machine, so the category was structurally empty without one; (3) two
 *   of those four carried equipment tags ("bike", "cross-trainer") absent
 *   from equipment.js's vocabulary, unreachable even in a gym. Fixed with
 *   a reserved first warm-up slot, five tiered bodyweight pulse-raisers,
 *   corrected tags, and a machine preference when one is available.
 *
 * 11 Aug 2026 v5
 *
 * v5 — CON-2. Equipment matching now resolves through equipment-map.js,
 *   the same fix applied to filterByEquipment() in exercises/index.js.
 *   This file's own equipSet was built straight from the user's ticked
 *   ids, so an exercise tagged "dumbbell" never matched a user holding
 *   "dumbbells-medium". Third instance of this file needing a fix that
 *   was already made elsewhere — CON-6 retires its private pool entirely.
 *
 * v4 — PT-11. Difficulty ceiling applied in _filterCandidates(). This
 *   file's private EXERCISE_POOL never filtered on fitness, so the
 *   "Cardio, Core & Strength" door handed a sedentary beginner and a
 *   gym-literate lifter the identical pool — the WOW-2 fix reached
 *   workoutGenerator.js but not here. Uses the existing difficultyLevel
 *   field, which was written on all 65 exercises and read nowhere.
 *   Warmup/cooldown exempt so the warmup safety floor cannot be starved.
 *
 * 10 Aug 2026 v3
 *
 * v3 -- Bodyweight-only lower-body main content added overnight (Claude,
 *   autonomous session, following the on-device Phase 1 finding that a
 *   no-equipment Lower Body session produced 0 main exercises). New
 *   entries: sb-hh-04 (Bodyweight good morning, hip-hinge), sb-sl-03
 *   (Bodyweight reverse lunge, single-leg), sb-sq-03 (Bodyweight squat,
 *   squat-pattern), sb-li-02 (Wall sit, leg-isolation) -- all
 *   equipment: [], matching the existing exercise-entry format and
 *   contraindication conventions exactly. Confirmed via test: Lower
 *   Body with no equipment now returns 4 main exercises, was 0. Full
 *   7-session-type regression re-run clean afterward, no crashes, no
 *   warmup-floor violations. Deliberately scoped narrow -- only the
 *   four categories with a confirmed real gap, not a general content
 *   audit of the whole pool.
 *
 * 05 Aug 2026 v2
 *
 * v2 -- Gym Session Builder Phase 1 (blueprint
 *   alongside_blueprint_gym-session-builder-phase1_05aug2026_v2.md).
 *   Three additions, all built to reuse selectFromCategories()'s
 *   existing filtering (equipment, contraindications) rather than
 *   duplicating it:
 *   1. ALLOCATION_PRESETS -- proportional session control (Graeme:
 *      "how much of my gym session I spent doing the different
 *      elements"). Scales EXERCISE_COUNT per preset, with a hard
 *      floor of 1 on warmup no matter what -- the safety rule (never
 *      skip a warmup) holds structurally, not just by convention.
 *   2. buildCandidatePools() -- exposes the filtered-candidate step
 *      selectFromCategories() already did internally, now callable on
 *      its own, wider than the auto-pick count, each item flagged
 *      recommended:true/false so the UI can pre-check a sensible
 *      starting selection for "coach recommends" mode while "build
 *      your own" shows the identical list unchecked -- one function,
 *      two presentations, not two implementations.
 *   3. buildSessionFromSelection() -- takes exercise IDs a person
 *      actually chose and assembles the same session shape
 *      buildSession() produces, so gym-programme.js renders either
 *      one identically. Same hard warmup floor as above: if a chosen
 *      selection ends up with zero warmup exercises, one is added
 *      automatically rather than allowing a genuinely warmup-free
 *      session to ship.
 *
 * 21 May 2026 v1
 *
 * Builds a bespoke gym session from four inputs:
 *   1. Session type (Glute Focus, Upper Body, Lower Body, Full Body, Core, Cardio, Mobility)
 *   2. Duration (15 / 30 / 45 / 60 minutes)
 *   3. Equipment (from store, overridable per session)
 *   4. Conditions and pain today (from store, current check-in)
 *
 * Returns an object matching PROGRAMME.sessions[0] schema exactly,
 * so gym-programme.js renders it without modification.
 *
 * This is NOT AI generation. It is a structured selection engine.
 * Templates define which exercise categories belong in each section.
 * The engine selects actual exercises from the database at runtime.
 *
 * Spec: alongside_session_builder_spec_17may2026_v1.docx
 */

import { store } from "./store.js";
import { applyPrefs, recentIds } from "./data/path-engine.js";
import { resolveEquipment, exerciseIsAvailable } from "./data/equipment-map.js";
import { EXERCISES, isSessionLength, isCardioMachine } from "./data/exercises/index.js";
import { matchCategory } from "./data/session-categories.js";
import { buildRationale, tooHardRecently, worksArea } from "./data/session-rationale.js";
import { isSquatOrLunge } from "./data/chair-legs.js";
import { lengthCatForToday } from "./data/session-length.js";
import { AVAILABLE_TIME_WINDOW_MINUTES } from "./data/time-windows.js";
import { getZoneStatus, getPainBand, getCondition, getActiveConditionIds, isSore, isAcute, isBad, soreLine, areaWords, bodyAreasOf, quiteSoreLeavesOut } from "./data/conditions.js";
import { focusOrderedCategories } from "./data/week-focus.js";
// BURNOUT-LIVE, 16 Sep 2026. checkin.js imports only the store, so this
// closes no cycle.
import { detectBurnout, coachBias, coldStartBias } from "./data/checkin.js";

// ── Allocation presets (05 Aug 2026) ──────────────────────────────────────────
// Scales EXERCISE_COUNT's warmup/main/cooldown split. Warmup always floors at
// 1 regardless of preset -- this is the safety rule, not a suggestion.
export const ALLOCATION_PRESETS = [
  { id: "balanced", label: "Balanced",        description: "The standard mix.",                     warmupMult: 1,   mainMult: 1,   cooldownMult: 1   },
  { id: "strength", label: "Mostly strength",  description: "Less warm-up and stretching, more work.", warmupMult: 0.6, mainMult: 1.3, cooldownMult: 0.7 },
  { id: "mobility", label: "Mostly mobility",  description: "More warm-up and stretching, less load.", warmupMult: 1.5, mainMult: 0.7, cooldownMult: 1.4 }
];

/**
 * PROPOSAL-3, 11 Sep 2026. Today's answer reaches the shape of the session.
 *
 * WHAT WAS BROKEN. Energy 2/10 and mood 3/10 on a free account produced
 * Glute Focus, 25-35 minutes, ten movements, described as loading the
 * posterior chain progressively. Reproduced exactly before anything was
 * changed: check-in wrote todayIntensity "low" from the energy score, the
 * proposal screen overwrote it with the free tier's constant "moderate"
 * before building, and this file never read the field at all. So a
 * low-energy day and a good one built the identical session, and the
 * screen a person meets on their worst day is the screen this product is
 * entirely about.
 *
 * DOWNWARD ONLY, deliberately, matching WRITE-1's rule in data/checkin.js.
 * A high-intensity programme week cannot add work on a day somebody has
 * told us is hard. "high" and "moderate" therefore change nothing here --
 * this function can only ever take work away.
 *
 * WHAT IT DOES NOT TOUCH.
 *   - The duration they asked for. They said how long they have; it is not
 *     this file's place to shorten their time because they are tired.
 *   - The warm-up. It is the gentle, protective part of the session, and
 *     taking it away on a hard day would be exactly backwards.
 *   - The difficulty ceiling. Capping how hard the individual movements
 *     may be on a low day is a real question and a bigger one; it is
 *     logged, not decided here.
 *
 * The cool-down gains one. A shorter working section with a longer settle
 * is the shape, not simply less session.
 */
function _todayIntensity() {
  const v = store.get("todayIntensity");
  // W3-7 (Wave 3, persona 2.13). The re-entry path writes the programme's
  // scale (programmeEngine getReEntryIntensity: gentle / moderate /
  // challenging). Read as nothing, "A notch gentler today, as you chose"
  // sat over an unchanged plan.
  const SAME = { gentle: "low", challenging: "high" };
  const w = SAME[v] || v;
  return (w === "low" || w === "moderate" || w === "high") ? w : null;
}

/**
 * 🔴 BURNOUT-LIVE, 16 Sep 2026. Work list item 2a.
 *
 * detectBurnout() has worked since BURN-1 (12 Aug): a week of low energy
 * reads as burnout. But on this path -- the one every coach proposal
 * takes -- it changed only the coach's opening sentence. The session
 * was built as normal. BURN-1's protection lived in workoutGenerator.js,
 * which nothing has called since TWO-ENGINE, and verify-burn1/2 proved
 * it there. They passed while the protection existed for nobody.
 *
 * A low-energy DAY already got the gentler session. The gap was burnout
 * plus a better day: a full, normal session, the boom-and-bust BURN-1
 * was built to prevent -- found tracing the perimenopause persona, the
 * person whose energy is least predictable.
 *
 * ⚫ THE GENTLER OF TODAY AND THE WEEK SHAPES THE SESSION. The same rule
 * coach-proposal already applies to phase intensity: "the gentler of the
 * two wins." It reuses the low-day machinery, which is proven, rather
 * than adding a second gentle shape to keep in step.
 *
 * ⚫ MODERATE AND HIGH ARE TREATED ALIKE here. BURN-1's dead version cut
 * high burnout to four exercises; the low-day shape is close, and
 * conservative in the right direction. A finer split is a decision, not
 * a fix.
 *
 * This decides the SHAPE only. What the coach SAYS stays tied to what
 * the person reported -- see _burnoutNote.
 */
function _burnoutActive() {
  try {
    return detectBurnout(store.get("checkinHistory") || {}).level !== "none";
  } catch { return false; }
}

/**
 * 🔴 GENTLE-SIGNALS, 16 Sep 2026. Work list items 2b and 2d.
 *
 * Every "go gentler" signal except today's energy was dead on this
 * path, each proven only against workoutGenerator.js:
 *
 *   sleep       check-in asks it; nothing read it (SLEEP-1, 18 Aug)
 *   streak      coachBias() had no caller, and consecutiveActiveDays()
 *               counted a field no activity entry has -- always zero
 *   declared    coldStartBias()'s only caller was resolveIntensity(),
 *               called only by the dead generator. The sign-up stress
 *               question has never changed a session
 *   burnout     BURNOUT-LIVE (2a), folded in here
 *
 * ⚫ ONE RULE, ONE REASON. The first match wins, in this order, and
 * only its sentence is said: several signals at once must not become
 * several sentences about being tired. Today's own words outrank last
 * night, which outranks the week, which outranks the run of days, which
 * outranks something said at sign-up.
 *
 * Each signal is read through the function that already owned it --
 * coachBias(), coldStartBias(), detectBurnout() -- so the thresholds
 * stay where they were decided, not copied here.
 */
/** W4-20. Why today's plan is lighter, or null: what the coach says
 *  before "the plan stays as it is" (it said that over a lighter plan). */
export function gentleReason() { return _gentleReason(); }

function _gentleReason() {
  if (_todayIntensity() === "low") return { id: "today" };
  try {
    const todayKey = new Date().toISOString().split("T")[0];
    const entry = (store.get("checkinHistory") || {})[todayKey] || {};
    if (entry.sleepQuality === "poor") return { id: "sleep" };
  } catch { /* no check-in today: nothing to read */ }
  if (_burnoutActive()) return { id: "burnout" };
  try {
    if (coachBias() === "lighter") return { id: "busy" };   // W6-17
  } catch { /* history unreadable: not a reason */ }
  try {
    if (coldStartBias() === "lighter") return { id: "declared" };
  } catch { /* no declaration: not a reason */ }
  return null;
}

/** The intensity the session is SHAPED by: low if any gentle reason applies. */
function _sessionIntensity() {
  return _gentleReason() ? "low" : _todayIntensity();
}

/**
 * What the coach says -- ONE line, for the reason that won.
 *
 * Every line repeats what the person reported and names no condition.
 * The app says what it was told; it does not label anybody.
 * 🟡 Draft wording, all of it, for the end-of-list review.
 */
export const GENTLE_LINES = {
  today:    () => "You said your energy's low today, so this is shorter than usual with more time to settle at the end.",
  sleep:    () => "You said you slept badly, so I've kept this gentler today.",
  burnout:  () => "Your check-ins this week have mostly been low on energy, so I've kept this gentler even though today feels better.",
  // P26. No count: a number of days is a streak, however kindly said.
  busy:     () => "You've been moving a lot lately, so today's a lighter one to let that settle.",
  declared: () => "You told me things have been running low lately, so I'm starting you gently."
};

function _applyTodayIntensity(counts) {
  if (_sessionIntensity() !== "low") return counts;
  return {
    warmup:   counts.warmup,
    main:     Math.max(2, Math.round(counts.main * 0.6)),
    cooldown: counts.cooldown + 1
  };
}

function _applyPreset(counts, presetId) {
  const preset = ALLOCATION_PRESETS.find(p => p.id === presetId) || ALLOCATION_PRESETS[0];
  return {
    warmup:   Math.max(1, Math.round(counts.warmup   * preset.warmupMult)),
    main:     Math.max(1, Math.round(counts.main     * preset.mainMult)),
    cooldown: Math.max(1, Math.round(counts.cooldown * preset.cooldownMult))
  };
}

// ── ZONE-1 ────────────────────────────────────────────────────────────────────

// The 11 zones a person thinks in, mapped onto the raw affectsAreas tags.
// Order is head-to-toe: a body map read top to bottom is easier to scan
// than one ordered by how much content each zone happens to have.
export const STRETCH_ZONES = [
  { id: "neck-shoulders", label: "Neck & shoulders", areas: ["shoulder", "rotator-cuff"] },
  { id: "upper-back",     label: "Upper back",       areas: ["upper-back", "thoracic"] },
  { id: "chest",          label: "Chest",            areas: ["chest-pecs"] },
  { id: "lower-back",     label: "Lower back",       areas: ["lower-back", "spine"] },
  { id: "hips",           label: "Hips",             areas: ["hip", "hip-flexor", "piriformis"] },
  { id: "glutes",         label: "Glutes",           areas: ["glutes", "it-band"] },
  { id: "hamstrings",     label: "Hamstrings",       areas: ["hamstring"] },
  { id: "quads",          label: "Quads",            areas: ["quadriceps", "knee"] },
  { id: "inner-thigh",    label: "Inner thigh",      areas: ["adductors"] },
  { id: "calves-ankles",  label: "Calves & ankles",  areas: ["calves", "ankle-foot", "achilles"] },
  { id: "wrists-arms",    label: "Wrists & arms",    areas: ["wrist-elbow", "triceps-biceps", "biceps-triceps"] },
];

// Below this a zone cannot lead a session without repeating itself, so it
// is not offered at all. Offering a thin zone is worse than omitting it:
// it promises a focus the library cannot honour.
//
// 5 because the shortest stretch session has 5 main slots -- the number
// this floor was always reaching for. Counted on PRIMARY matches only
// (ZONE-WEIGHTING): a zone whose only matches are incidental cannot
// honestly be offered as a focus.
const MIN_ZONE_CONTENT = 5;

const _ZONE_PATTERNS = new Set(["stretch", "hip-rotation", "spinal-rotation",
                                "rotation", "self-massage"]);

// ZONE-WEIGHTING. How far into affectsAreas still counts as "this is what
// the exercise is for". See the v43 note: 2, because a stretch commonly
// has a genuine pair and depth 1 would demote half of every one.
const PRIMARY_DEPTH = 2;

/** True when the zone is what this exercise is FOR, not merely something it touches. */
function isPrimaryFor(ex, areas) {
  return (ex.affectsAreas || []).slice(0, PRIMARY_DEPTH).some(a => areas.has(a));
}

/** True when the zone is touched at all, at any depth. */
function isIncidentalFor(ex, areas) {
  return (ex.affectsAreas || []).some(a => areas.has(a));
}

function _areaSet(zoneIds) {
  return new Set(STRETCH_ZONES.filter(z => zoneIds.includes(z.id)).flatMap(z => z.areas));
}

export function zoneContentCount(zone) {
  const areas = new Set(zone.areas);
  return EXERCISES.filter(e =>
    _ZONE_PATTERNS.has(e.movementPattern) && isPrimaryFor(e, areas)
  ).length;
}

/**
 * The zones worth offering today. Counted live rather than hardcoded, so
 * a zone appears the moment its content lands and no list needs editing.
 */
export function zonesWithCoverage() {
  return STRETCH_ZONES.filter(z => zoneContentCount(z) >= MIN_ZONE_CONTENT);
}

// ── ARC-3: the shared selection policy ───────────────────────────────
//
// One definition, used by both selection paths. See the v42 note: the
// duplication that produced the fault was this policy existing twice by
// implication, not the two functions existing at all.

/**
 * How many of a section's slots belong to the chosen zones.
 *
 * Never all of them once there are three or more: a focused session that
 * contained ONLY the zones asked for would be a filter wearing a coach's
 * voice, and would quietly stop showing anybody anything they did not
 * already know to ask for.
 */
export function focusBudget(count) {
  if (!count || count <= 0) return 0;
  if (count <= 2) return count;
  return Math.min(count - 1, Math.ceil(count * 0.6));
}

/**
 * A predicate for "does this exercise serve the chosen zones", built once
 * so both paths cannot drift on what a match means.
 */
export function zoneMatcher(zoneIds) {
  if (!zoneIds || !zoneIds.length) return null;
  const areas = _areaSet(zoneIds);
  // Primary only. This is the predicate the focused slots are filled
  // from, so those slots go to exercises the zone is actually FOR.
  // Incidental matches are not excluded from the session -- they rank
  // behind, via _applyZoneFocus.
  return ex => isPrimaryFor(ex, areas);
}

/**
 * Fills up to `budget` slots with zone-matching exercises, taking one per
 * category per lap so a focused section still spreads across kinds of
 * stretch rather than returning five variations of the same thing.
 *
 * `pick` is supplied by the caller because the two paths choose
 * differently -- one deterministically for a stable candidate list, one
 * weighted by preferences. The POLICY is shared; the choosing is not.
 */
export function fillFocusedSlots({ candidates, categories, budget, matcher, taken, pick }) {
  const out = [];
  if (!matcher || budget <= 0) return out;
  const isTaken = ex => taken.has(ex.id) || out.some(o => o.id === ex.id);

  let progressed = true;
  while (out.length < budget && progressed) {
    progressed = false;
    for (const cat of categories) {
      if (out.length >= budget) break;
      const pool = candidates.filter(e => e.category === cat && matcher(e) && !isTaken(e));
      if (!pool.length) continue;
      const chosen = pick(pool);
      if (!chosen) continue;
      out.push(chosen);
      progressed = true;
    }
  }
  return out;
}

/**
 * Reorders so chosen zones lead. Deliberately a sort, not a filter -- see
 * the v41 note. Stable within each group, so the ordering the category
 * loop produced is preserved underneath.
 */
function _applyZoneFocus(list, zoneIds) {
  if (!zoneIds || !zoneIds.length) return list;
  const areas = _areaSet(zoneIds);
  // Three bands, not two. Primary leads, incidental follows, everything
  // else fills. Stable within each band, so an unfocused session is
  // unchanged and a focused one degrades rather than empties.
  const primary = [], incidental = [], rest = [];
  for (const ex of list) {
    if (isPrimaryFor(ex, areas))         primary.push(ex);
    else if (isIncidentalFor(ex, areas)) incidental.push(ex);
    else                                 rest.push(ex);
  }
  return primary.concat(incidental, rest);
}

// ── SWAP-1: the swap grouping vocabulary ─────────────────────────────
//
// 05 Sep 2026. The spec says grouping by lead body area is "exactly what
// ZONE-WEIGHTING's primary-area work already computes". Traced against
// the real pools rather than read, that is 94% true, and the missing 6%
// was the whole problem: STRETCH_ZONES has no core zone, so fifteen
// entries — Plank, Dead Bug, Pallof Press, the seated bracing set,
// Jumping Jacks — belonged to no group at all. In a full-body
// thirty-minute main section that is eleven of eighty-six, which TIES
// FOR THE LARGEST BUCKET ON THE SCREEN. "Everything else" would have
// been the biggest heading in the sheet.
//
// The same trace corrected the spec's other number. A full-body pool is
// 188 entries (78 warm-up, 86 main, 24 cool-down), not the ~90 recorded.
// The wall is twice as tall as anybody had written down.
//
// Two extra groups cover all fifteen, so no fallback bucket is needed.
// One exists anyway — see NO_GROUP below — because a bucket that the
// gate proves EMPTY is a tripwire, and trusting one afternoon's trace
// forever is how content lands next month and quietly falls out of a
// list.
//
// DERIVED FROM STRETCH_ZONES, NOT COPIED. A second hand-maintained copy
// of the eleven zones is exactly the duplication ZONE-WEIGHTING, ARC-3
// and STRETCH-FLOW each had to unpick. A zone added there appears here
// the same day.
//
// AND STRETCH_ZONES IS NOT EXTENDED. Adding a core zone to it would push
// a new chip into the stretch zone picker through zonesWithCoverage(),
// changing a second feature silently — the exact shape of the faults
// this build keeps finding by tracing rather than reading.
const EXTRA_SWAP_GROUPS = [
  { id: "core",       label: "Core & abdominals", areas: ["abdominals", "core", "pelvic-floor"] },
  { id: "whole-body", label: "Whole body",        areas: ["full-body", "cardiovascular"] },
];

export const SWAP_GROUPS = STRETCH_ZONES.concat(EXTRA_SWAP_GROUPS);

/** The tripwire bucket. Proven empty by verify-swap1 across every session type. */
export const NO_GROUP = { id: "ungrouped", label: "Other movements" };

/**
 * The group an exercise LEADS with.
 *
 * Scans the exercise's own area order first, not the group list's, so an
 * entry is filed under what it is most for. Bear Hug Carry is
 * ["full-body", "abdominals", "upper-back"] and belongs under Whole body,
 * not under Core, even though Core appears earlier in SWAP_GROUPS.
 *
 * PRIMARY_DEPTH, shared with isPrimaryFor(). One definition of "what this
 * is for" in this file, not two.
 */
export function swapGroupFor(ex) {
  for (const area of (ex?.affectsAreas || []).slice(0, PRIMARY_DEPTH)) {
    const group = SWAP_GROUPS.find(g => g.areas.includes(area));
    if (group) return group.id;
  }
  return NO_GROUP.id;
}

/** Past this many in one group, the sheet offers "show all" rather than scrolling. */
export const SWAP_GROUP_CAP = 8;

/**
 * The alternatives for one exercise, grouped by the body area they lead
 * with, drawn ONLY from the pool the session was already built from.
 *
 * That last clause is the safety property and it is why this takes a
 * pool rather than building one: every condition, equipment, capability,
 * clearance and section-rule filter has already run over these entries.
 * A swap sheet cannot reach past the pool, so it cannot add a permission.
 *
 * RANK, DON'T FILTER — the fourth time this week. The group the tapped
 * exercise leads with goes first, because that is the like-for-like
 * answer; every other group keeps SWAP_GROUPS order behind it. Nothing
 * is removed. A hard filter over a library this size eventually returns
 * nothing.
 */
export function swapAlternatives({ pool, section, current, inSessionIds = [] }) {
  const currentId = current?.id || null;
  // Already in the session, so offering it would be a duplicate rather
  // than a swap. The exercise being replaced is exempt from its own rule.
  const taken = new Set((inSessionIds || []).filter(id => id !== currentId));
  const items = (pool?.[section] || []).filter(ex => ex.id !== currentId && !taken.has(ex.id));

  const byGroup = new Map();
  for (const ex of items) {
    const gid = swapGroupFor(ex);
    if (!byGroup.has(gid)) byGroup.set(gid, []);
    byGroup.get(gid).push(ex);
  }

  const ordered = SWAP_GROUPS
    .filter(g => byGroup.has(g.id))
    .map(g => ({ id: g.id, label: g.label, items: byGroup.get(g.id) }));
  if (byGroup.has(NO_GROUP.id)) {
    ordered.push({ id: NO_GROUP.id, label: NO_GROUP.label, items: byGroup.get(NO_GROUP.id) });
  }

  const leadGroupId = swapGroupFor(current);
  const lead = ordered.filter(g => g.id === leadGroupId);
  const rest = ordered.filter(g => g.id !== leadGroupId);

  return { groups: lead.concat(rest), total: items.length, leadGroupId };
}

// ── SWAP-1: soreness ─────────────────────────────────────────────────
//
// MARKED above 0, UNSELECTABLE at 7. Graeme, 05 Sep, and it is better
// than either option that was put to him.
//
// 7 IS NOT A NEW NUMBER. It is where getActiveConditionIds() already
// switches somebody onto acute-safe exercise variants, so this is one
// threshold with two expressions rather than a third rule to keep in
// sync. verify-swap1 pins them together BY BEHAVIOUR — it runs
// getActiveConditionIds at SORE_BLOCK_FLOOR - 1 and at SORE_BLOCK_FLOOR
// and asserts the acute switch happens exactly here. A comment claiming
// they agree would go stale; an executing assertion cannot.
//
// At 8 this code is never reached at all: severeZoneToday() fires the
// Gentle Care bypass before a session exists to swap anything in.

/** Anything named today is marked. The bar is low because marking restricts nothing. */
export const SORE_MARK_FLOOR = 1;

/** getActiveConditionIds()'s acute switch. Not an independent clinical judgement. */
export const SORE_BLOCK_FLOOR = 7;

/**
 * What the person said is sore TODAY, keyed by condition id.
 *
 * conditionPainScores, NOT `conditions`. SORE-SOURCE, 05 Sep: reading
 * the standing list of everything somebody lives with marked four zones
 * when the person had named two — the coach claiming an input it had not
 * used, which is the exact thing "faultless" was defined against.
 *
 * Condition ids and affectsAreas share a vocabulary for every
 * musculoskeletal entry (hamstring, lower-back, shoulder, glutes...).
 * The systemic conditions — anxiety, fibromyalgia, chronic-fatigue —
 * match no area and correctly mark nothing here; they are handled by the
 * condition filters that already ran over the pool.
 */
export function soreScoresToday() {
  const scores = store.get("conditionPainScores") || {};
  const out = {};
  for (const id of Object.keys(scores)) {
    const n = Number(scores[id]);
    if (Number.isFinite(n) && n >= SORE_MARK_FLOOR) out[id] = n;
  }
  return out;
}

/**
 * Whether an exercise touches something sore, and how badly.
 *
 * Returns the AREAS as well as the level, never a sentence: the words
 * the person reads are the coach's and belong in the view. But the level
 * can never be shown without them, which is what makes the mark carry a
 * reason rather than depending on a colour.
 *
 * PRIMARY_DEPTH again. An exercise that merely brushes a sore area at
 * depth four is not "for" it, and marking on that would ring half the
 * sheet red and teach people to ignore the ring.
 */
export function soreLevelFor(ex, scores = {}) {
  // W5-14. Every area the move works (worksArea), not its first two: Bench
  // Press lists the shoulder third and was not marked for a sore shoulder.
  const areas = Object.keys(scores || {}).filter(id => worksArea(ex, id));
  if (!areas.length) return { level: "none", areas: [] };
  const worst = Math.max(...areas.map(a => Number(scores[a])));
  return { level: worst >= SORE_BLOCK_FLOOR ? "blocked" : "marked", areas };
}

/**
 * Replaces ONE exercise. Nothing else moves.
 *
 * Decision 4, 05 Sep. Rebuilding around the change would let the coach
 * rebalance, but somebody would alter one thing and watch four others
 * shift — the "it decided for me" feeling this product exists to avoid.
 *
 * Pure: returns a new session and does not touch the one passed in, so
 * the gate can assert "everything else is byte-identical" against the
 * original rather than against a copy it made itself.
 *
 * PRESCRIBED EXERCISES ARE NOT SWAPPABLE. A specialist's instruction
 * outranks a preference, and this file's standing rule is that the
 * engine never removes or overrides prescribed work. The view does not
 * offer the affordance; this refuses it anyway, because a safety rule
 * honoured by one of two entry points is the shape of every
 * reachability fault found this month.
 */
export function swapExerciseInSession(session, index, replacement) {
  if (!session || !Array.isArray(session.exercises)) return session;
  const target = session.exercises[index];
  if (!target || !replacement) return session;
  if (target.isPrescribed) return session;

  // `recommended` is buildCandidatePools' presentation flag, not a
  // property of the exercise. Carrying it into a session would put a
  // second, staler opinion about what the coach suggested inside the
  // session record.
  const { recommended, ...clean } = replacement;
  // SMOOTH-P2b. A swapped-in strength move gets the same dose as a picked
  // one. The original comes back exactly as it was (it already has one).
  return {
    ...session,
    exercises: session.exercises.map((ex, i) =>
      i === index ? withDefaultDose({ ...clean, section: target.section }) : ex),
  };
}

// ── SECTION-RULES vocabulary ──────────────────────────────────────────────────

// Everything that is not a leg, hip, trunk or whole-body region. Used
// only by excludeAreasOnly, so an exercise is dropped when ALL of its
// areas fall in here -- Wrist CARs, Shoulder Packing, Grip Strengthening
// -- and kept the moment it touches anything else.
const UPPER_ONLY_AREAS = [
  "shoulder", "upper-back", "chest-pecs", "triceps-biceps",
  "rotator-cuff", "wrist-elbow",
];

// Calm, unloaded movement. A stretch session's warm-up should open
// joints, not work them. Leg swings are legitimate before stretching but
// share movementPattern hip-abduction with Monster Walk, and the pattern
// axis cannot separate a swing from a banded walk -- so both are out.
// Losing leg swings from a stretch warm-up is a smaller cost than
// putting resistance-band strengthening in one.
const STRETCH_WARMUP_PATTERNS = [
  "stretch", "spinal-flexion-extension", "rotation", "spinal-rotation",
  "hip-rotation", "joint-rotation", "breath", "breath-awareness",
  "grounding", "self-massage",
];

// The held positions themselves. Matches the set verify-stretch1's
// assertion 4a checks for, on purpose: the gate and the engine should
// not hold two different opinions about what a stretch is.
const STRETCH_MAIN_PATTERNS = [
  "stretch", "hip-rotation", "spinal-rotation", "rotation", "self-massage",
];

/**
 * Applies a session type's declared rules for one section. Returns the
 * list unchanged when nothing is declared, which is every existing type.
 */
function _applySectionRules(list, rules) {
  if (!rules) return list;
  return list.filter(ex => {
    const p = ex.movementPattern;
    if (rules.allowPatterns && !rules.allowPatterns.includes(p)) return false;
    if (rules.denyPatterns  &&  rules.denyPatterns.includes(p))  return false;
    if (rules.excludeAreasOnly) {
      const areas = ex.affectsAreas || [];
      // No areas recorded means we cannot judge it, so it stays. Absent
      // is not the same as wrong.
      if (areas.length && areas.every(a => rules.excludeAreasOnly.includes(a))) return false;
    }
    return true;
  });
}

// ── Session type definitions ──────────────────────────────────────────────────

export const SESSION_TYPES = [
  {
    id:          "glute",
    sectionRules: { warmup: { excludeAreasOnly: UPPER_ONLY_AREAS } },
    label:       "Glute Focus",
    icon:        "🍑",
    description: "Hip hinge, bridges, single-leg work. Built around glute activation.",
    warmupCategories:   ["activation", "hip-mobility", "cardio-warmup"],
    mainCategories:     ["hip-hinge", "bridge", "single-leg", "glute-isolation"],
    cooldownCategories: ["hip-flexor-stretch", "glute-stretch", "child-pose"]
  },
  {
    id:          "upper",
    label:       "Upper Body",
    icon:        "💪",
    description: "Push and pull. Shoulder, chest, back, arms.",
    warmupCategories:   ["thoracic-mobility", "shoulder-warmup", "band-warmup", "cardio-warmup"],
    mainCategories:     ["horizontal-pull", "horizontal-push", "vertical-pull", "shoulder-isolation", "arm-isolation"],
    cooldownCategories: ["chest-stretch", "lat-stretch", "thread-needle"]
  },
  {
    id:          "lower",
    // SECTION-RULES. Its warm-up categories include `activation`, which
    // is region-blind, so this offered Shoulder CARs and Wrist CARs
    // before a leg session. Only exercises that are ENTIRELY upper-body
    // are dropped; cat-cow and pelvic tilt touch the spine and stay.
    sectionRules: { warmup: { excludeAreasOnly: UPPER_ONLY_AREAS } },
    label:       "Lower Body",
    icon:        "🦵",
    description: "Squat, hinge, single-leg. Quads, hamstrings, glutes.",
    warmupCategories:   ["activation", "hip-mobility", "ankle-mobility", "cardio-warmup"],
    mainCategories:     ["squat-pattern", "hip-hinge", "single-leg", "leg-isolation", "loaded-carry", "balance-work", "power"],
    cooldownCategories: ["hip-flexor-stretch", "hamstring-stretch", "figure-4"]
  },
  {
    id:          "full",
    label:       "Full Body",
    icon:        "⚡",
    description: "Push, pull, squat, hinge. Every major pattern in one session.",
    warmupCategories:   ["activation", "hip-mobility", "thoracic-mobility", "cardio-warmup"],
    mainCategories:     ["squat-pattern", "hip-hinge", "horizontal-pull", "horizontal-push", "core-stability", "loaded-carry", "balance-work", "power"],
    cooldownCategories: ["hip-flexor-stretch", "chest-stretch", "child-pose"]
  },
  {
    id:          "core",
    label:       "Core",
    icon:        "🎯",
    description: "Anti-extension, anti-rotation, anti-lateral. Real core work.",
    warmupCategories:   ["cardio-warmup", "breathing-warmup", "cat-cow"],
    mainCategories:     ["anti-extension", "anti-rotation", "anti-lateral", "loaded-carry", "balance-work", "pilates"],
    cooldownCategories: ["child-pose", "supine-rotation"]
  },
  {
    // GYM-MIX-1, 12 Sep 2026. Graeme's own gym session, which the app
    // could not build: cross trainer, lat pulldowns, dead bugs, treadmill.
    // Full Body reached no machine past the warm-up, and Cardio reached no
    // weights at all, so a normal gym visit fell between two types.
    //
    // The shape is ONE long machine block and then lifting, because that
    // is what the library actually holds -- every machine entry is 15 to
    // 30 minutes and there are no short ones. featureSlot is how the long
    // block gets in; see _filterCandidates and buildSession.
    id:          "gym",
    label:       "Gym",
    icon:        "\uD83C\uDFCB\uFE0F",
    description: "A machine block, then lifting. Built for a gym floor.",
    warmupCategories:   ["cardio-warmup", "activation", "thoracic-mobility"],
    featureSlot: {
      categories:         ["conditioning", "interval", "easy-cardio"],
      allowSessionLength: true,
      requiresEquipment:  true,
      // W3-14. Room for the warm-up, some lifting and the cool-down, as
      // Cardio's: none fits, no block, and the session is the lifting.
      leaveMins:          15
    },
    mainCategories:     ["horizontal-pull", "horizontal-push", "squat-pattern", "hip-hinge", "core-stability", "single-leg"],
    cooldownCategories: ["hip-flexor-stretch", "chest-stretch", "hamstring-stretch"]
  },
  {
    id:          "cardio",
    label:       "Cardio",
    icon:        "🏃",
    description: "Conditioning and cardiovascular work. No heavy loading.",
    warmupCategories:   ["lower-mobility"],
    // GYM-REACH-1, 28 Sep 2026 (work list 5). Every machine block is 15 to
    // 30 minutes, so the ten-minute rule kept all of them out of Cardio:
    // somebody with a treadmill never saw it. Gym's own mechanism, needing
    // a machine, so Cardio at home with none is exactly as it was.
    // leaveMins: the block must leave this much for the warm-up, a few
    // moves and the cool-down, so the session fits the time asked for.
    featureSlot: {
      categories:         ["conditioning", "interval", "easy-cardio"],
      allowSessionLength: true,
      requiresEquipment:  true,
      leaveMins:          15
    },
    mainCategories:     ["conditioning", "interval", "power", "easy-cardio", "swim"],
    cooldownCategories: ["static-stretch", "self-massage", "breathing-cool"]
  },
  {
    id:          "mobility",
    label:       "Mobility",
    icon:        "🌿",
    description: "Hip, thoracic, ankle, shoulder. Active range of motion.",
    // Widened 11 Aug 2026 (RAT-1). Two categories for up to five slots is
    // what forced the fill loop to drain whichever was deepest. A Mobility
    // warm-up should open the joints it is about to work.
    warmupCategories:   ["breathing-warmup", "cat-cow", "hip-mobility",
                         "thoracic-mobility", "ankle-mobility"],
    mainCategories:     ["hip-mobility", "thoracic-mobility", "ankle-mobility", "shoulder-mobility", "balance-work", "pilates", "yoga-flow", "rehab-control"],
    cooldownCategories: ["deep-stretch"]
  },
  {
    id:          "stretch",
    // SECTION-RULES. The warm-up drew from `hip-mobility` (47 entries, 31
    // of them not stretches) and served Monster Walk -- a banded glute
    // strengthening drill -- before a stretch session. The main pool is
    // held to the same definition of "a stretch" the gate uses.
    sectionRules: {
      warmup: { allowPatterns: STRETCH_WARMUP_PATTERNS },
      main:   { allowPatterns: STRETCH_MAIN_PATTERNS },
    },
    label:       "Stretch",
    icon:        "\uD83E\uDDD8",
    description: "Longer holds for hips, hamstrings, back and shoulders. No load.",
    // Light warmth first. Stretching cold is worse than not stretching,
    // and the warm-up floor applies here as everywhere else.
    // `cardio-warmup` was here on first ship and is deliberately gone:
    // it is region-blind, and it served Seated Punches and Seated Arm
    // Cycling into a stretch session. Gentle movement, not a pulse raiser.
    warmupCategories:   ["cat-cow", "hip-mobility", "breathing-warmup", "thoracic-mobility"],
    // Order matters -- see the v37 note. Small region-specific pools
    // first so a short session spreads across the body; the two large
    // generic pools last, to fill.
    // STRETCH-3. `glute-stretch` removed: it resolves to hip-rotation and
    // yoga-pose (Warrior II, Tree Pose, Bridge), which are standing
    // balance work, not glute stretches. `static-stretch` removed as a
    // near-duplicate subset of `deep-stretch`. Small specific pools
    // first, the one generic pool last to fill -- see the v37 note.
    mainCategories:     ["hamstring-stretch", "hip-flexor-stretch", "chest-stretch",
                         "thread-needle", "supine-rotation",
                         "static-stretch"],
    cooldownCategories: ["child-pose", "breathing-cool"]
  }
];

// ── Exercise pool by category ─────────────────────────────────────────────────
// Each exercise: { id, name, section, category, sets, reps, tempo, rest,
//                  description, cues, youtube, recommended?, logWeight?,
//                  duration?, equipment[], contraindications[], difficultyLevel }

// ── EXERCISE_POOL — REMOVED 11 Aug 2026 (CON-6) ───────────────────────────────
//
// This file used to carry its own hardcoded pool of 70 exercises. It is gone.
// _filterCandidates() now selects from the shared database in
// js/data/exercises/ via session-categories.js.
//
// Why it had to go, recorded so it does not come back:
//
//   * 61 of the 70 entries were still in the retired description/cues shape
//     and rendered as a name and a set count and nothing else, while the
//     shared database carried instructions, why and coaching at 100%.
//   * 139 practice entries and the entire yoga library were unreachable
//     from the session builder for as long as this pool existed.
//   * Three separate fixes had to be applied twice because of it -- the
//     difficulty ceiling (PT-11), the equipment vocabulary (CON-2) and the
//     cardio-warmup tags (PT-19) -- and each second application was found
//     only after somebody hit the bug in the live product.
//
// The four machine warm-ups this pool held and the database did not
// (stationary bike, treadmill, cross trainer, rower) were ported into
// js/data/exercises/cardio.js v2 first, at the full Exercise Entry Standard.
// Nothing was deleted before it existed somewhere better.

// ── Time-based exercise counts ────────────────────────────────────────────────

const EXERCISE_COUNT = {
  15: { warmup: 2, main: 3,   cooldown: 1 },
  30: { warmup: 3, main: 5,   cooldown: 2 },
  45: { warmup: 4, main: 7,   cooldown: 2 },
  60: { warmup: 5, main: 9,   cooldown: 3 }
};

// STRETCH-3. Per-type overrides of the base shape, applied BEFORE the
// allocation preset. A session type whose work is not "load" needs to
// say so, or the presets invert it -- see the v39 note.
//
// Stretch: the held positions ARE the session. The warm-up exists only
// so nobody stretches cold, which takes one or two things, not three.
const TYPE_COUNTS = {
  // GYM-MIX-1. The feature block is 15 to 30 minutes on its own, so the
  // lifting section is deliberately short. These are the counts BEFORE the
  // feature slot is added, so a 45-minute gym session is one machine
  // block, three lifts, a warm-up and a stretch.
  gym: {
    15: { warmup: 1, main: 2, cooldown: 1 },
    30: { warmup: 1, main: 3, cooldown: 1 },
    45: { warmup: 1, main: 3, cooldown: 2 },
    60: { warmup: 2, main: 5, cooldown: 2 }
  },
  stretch: {
    15: { warmup: 1, main: 5,  cooldown: 1 },
    30: { warmup: 2, main: 7,  cooldown: 2 },
    45: { warmup: 2, main: 10, cooldown: 2 },
    60: { warmup: 3, main: 12, cooldown: 3 }
  }
};

function _baseCounts(durationMins, sessionType) {
  const perType = TYPE_COUNTS[sessionType];
  if (perType && perType[durationMins]) return perType[durationMins];
  if (EXERCISE_COUNT[durationMins]) return EXERCISE_COUNT[durationMins];
  // SMOOTH-P2b. The check-in offers 10, 20, 30, 40, 50 and 60 minutes and
  // this table only knew 15, 30, 45 and 60, so 20, 40 and 50 fell back to
  // the 30-minute shape. Interpolated between the neighbours instead.
  const table = perType || EXERCISE_COUNT;
  const keys  = Object.keys(table).map(Number).sort((a, b) => a - b);
  const d     = Number(durationMins);
  if (!Number.isFinite(d) || !keys.length) return undefined;
  if (d <= keys[0]) return table[keys[0]];
  if (d >= keys[keys.length - 1]) return table[keys[keys.length - 1]];
  const hi = keys.find(k => k > d), lo = keys[keys.indexOf(hi) - 1];
  const f  = (d - lo) / (hi - lo);
  const mix = k => Math.round(table[lo][k] + (table[hi][k] - table[lo][k]) * f);
  return { warmup: mix("warmup"), main: mix("main"), cooldown: mix("cooldown") };
}

// ── Coach line templates ───────────────────────────────────────────────────────

/**
 * COACH LINE POOLS — VOICE-2, 13 Aug 2026.
 *
 * Every line written and approved by Graeme (see
 * alongside_coach_voice_drafts_13aug2026_v1.md). Do not paraphrase or
 * "improve" these: the voice is the product, and a build session
 * rewriting them loses the only thing that cannot be rebuilt.
 *
 * WHY POOLS. Until today this was ONE fixed string per session type,
 * varying only by the duration number. Free is locked to Full Body at
 * 30 minutes, so persona 2.12 read a byte-identical sentence at the top
 * of every session he ever did -- seven times across the three weeks
 * traced on 13 Aug, and indefinitely thereafter. For a product whose
 * whole differentiator is the coach, the person with the least to
 * personalise against got the least varied coach.
 *
 * ROTATION, NOT RANDOM. Indexed on the person's completed-session count,
 * so consecutive sessions cannot repeat a line and the whole pool is
 * reached in order. Math.random() cannot promise either -- it will
 * happily hand the same line twice running, which is the exact
 * complaint this fixes. Same reasoning as empathy-transfer.js, and its
 * comments are worth reading before touching this: a stable sort on
 * score alone always returns the lowest index, and a pool that is never
 * reached is worse than the repetition it replaced.
 */
const COACH_LINES = {
  full: [
    d => `Full body in ${d} minutes. I've kept the session broad — every major pattern gets a turn. It's more efficient than it looks.`,
    d => `${d} minutes, all of you. Nothing gets a whole session to itself today, which means nothing gets skipped either.`,
    d => `A bit of everything, in ${d} minutes. Push, pull, squat, hinge, brace. That's most of what a body does.`,
    d => `Full body today. ${d} minutes is enough to touch every pattern once, properly, without rushing any of them.`,
    d => `${d} minutes across the whole body. The order matters more than it looks — bigger movements first, while you've got the most to give them.`,
    d => `Everything gets a look-in today. ${d} minutes, spread evenly, nothing left waiting until next time.`,
    d => `Full body, ${d} minutes. This is the session that works when you don't know what you need — it covers the ground either way.`,
    d => `${d} minutes. One session, all the main patterns. Not the most specialised way to train, and by some distance the most reliable.`
  ],
  lower: [
    d => `${d} minutes of lower body. Squat, hinge, single-leg — each pattern trains something the others don't. Do them in the order shown.`,
    d => `Legs today, ${d} minutes. Heaviest work first while your legs are still honest about what they can do.`,
    d => `${d} minutes below the waist. Two legs, then one leg — the second is where most people find out something.`,
    d => `Lower body. ${d} minutes. Squat and hinge are different jobs and both need doing; that's why they're both here.`,
    d => `${d} minutes of legs. Take the rest between sets seriously — this is the session where cutting it short costs you the most.`,
    d => `Legs, ${d} minutes. Everything here has to hold you up eventually. Might as well train it that way.`,
    d => `${d} minutes. Big movements first, single-leg after, calves last — that order isn't arbitrary.`,
    d => `Lower body today. ${d} minutes. Get the first movement right and the rest of the session tends to follow.`
  ],
  upper: [
    d => `Upper body today. ${d} minutes of push and pull, balanced across all the major patterns. Your shoulder blades do more work than you think.`,
    d => `${d} minutes up top. Push and pull in roughly equal measure — most people's shoulders prefer it that way.`,
    d => `Upper body, ${d} minutes. Pull first if your posture's had a long week. It usually has.`,
    d => `${d} minutes. Chest, back, shoulders, arms — in that rough order, because the small stuff can wait until the big stuff is done.`,
    d => `Upper body today. ${d} minutes. Control the way down as much as the way up; that half is where most of the work hides.`,
    d => `${d} minutes of pushing and pulling. Your back does the quiet half of this. Give it the same attention.`,
    d => `Upper body, ${d} minutes. Nothing here needs to be heavy to be useful.`,
    d => `${d} minutes. Push, pull, repeat. It's a simple session and it doesn't need to be more than that.`
  ],
  core: [
    d => `Core session — ${d} minutes of real anti-movement work. The core's job is to resist, not just crunch. This session reflects that.`,
    d => `${d} minutes of core. Mostly holding still under load, which is harder and more useful than it sounds.`,
    d => `Core today, ${d} minutes. Your midsection's actual job is stopping things moving. That's what's in here.`,
    d => `${d} minutes. Bracing, anti-rotation, anti-extension. Less glamorous than sit-ups and considerably more transferable.`,
    d => `Core, ${d} minutes. Breathe through the holds — the temptation is to hold your breath, and that's the bit to resist.`,
    d => `${d} minutes of core work. If your lower back is talking during these, come out of the position rather than pushing through it.`,
    d => `Core today. ${d} minutes. Quality over duration here — a shaky ten seconds beats a sloppy minute.`,
    d => `${d} minutes. This is the part of you that everything else borrows from.`
  ],
  cardio: [
    d => `${d} minutes of conditioning work. Keep your effort honest — this should feel like sustained work, not sprinting followed by rest.`,
    d => `${d} minutes of conditioning. Find a pace you could hold a broken conversation at, and stay there.`,
    d => `Conditioning today, ${d} minutes. The aim is steady, not spectacular.`,
    d => `${d} minutes. Your breathing is the gauge — working hard, still in control.`,
    d => `Conditioning, ${d} minutes. Starting too fast is the most common way to make this harder than it needs to be.`,
    d => `${d} minutes of steady work. Easier to hold than it is to start.`,
    d => `Conditioning today. ${d} minutes. This is the session that makes everything else feel less like an event.`,
    d => `${d} minutes. Nothing clever here. Just sustained, repeatable effort.`
  ],
  mobility: [
    d => `${d} minutes of mobility. Active range of motion — not passive stretching. Move slowly into restriction and breathe through it.`,
    d => `${d} minutes of mobility. Slow is the point. Rushing this turns it into something else entirely.`,
    d => `Mobility today, ${d} minutes. Looking for range you can control, not range you can reach.`,
    d => `${d} minutes. Move to the edge of the restriction and breathe there. The breathing is doing more than it looks.`,
    d => `Mobility, ${d} minutes. This is the session that pays for the others.`,
    d => `${d} minutes. Nothing here should hurt. Uncomfortable is fine; sharp is not.`,
    d => `Mobility today. ${d} minutes. Your joints will tell you where they want attention if you go slowly enough to hear it.`,
    d => `${d} minutes of range work. Small, controlled, repeated. That's the whole method.`
  ],
  glute: [
    d => `I've built this around ${d} minutes of glute-focused work. Everything here loads the posterior chain progressively — warmup first, then the movements that matter.`,
    d => `${d} minutes of glute work. Hinging, bridging, stepping — three different ways of asking the same muscles the same question.`,
    d => `Glutes today, ${d} minutes. Slow down the top of each rep; that's where the work actually lands.`,
    d => `${d} minutes on the posterior chain. Most people's is underworked. This is the correction.`,
    d => `Glute focus, ${d} minutes. If you feel this mostly in your lower back, shorten the range rather than pushing on.`,
    d => `${d} minutes. Bridges and hinges first, single-leg after — the order stacks the fatigue where it's useful.`,
    d => `Glutes today. ${d} minutes. These are the muscles that make walking upstairs unremarkable.`,
    d => `${d} minutes of glute work. Squeeze at the top, and mean it.`
  ]
};

/**
 * Rotation index. Completed sessions, not activityLog.length: partials
 * must not advance the rotation, for the same reason they do not count
 * anywhere else a person can see (COUNT-1).
 */
function _rotationIndex() {
  try {
    return store.completedSessions(store.get("activityLog") || []).length;
  } catch { return 0; }
}

// P9. What a line claims about the plan, as a test on its main exercises.
const _mp       = e => e && e.movementPattern;
const _isHinge  = e => _mp(e) === "hinge";
const _isSquat  = e => _mp(e) === "squat";
const _isSingle = e => _mp(e) === "lunge" || /single[- ]leg|split|step[- ]?up|lunge|pistol|bulgarian/i.test(e?.name || "");
const _isBridge = e => _mp(e) === "hip-extension" || /bridge|thrust/i.test(e?.name || "");
const _isStep   = e => /step/i.test(e?.name || "") || _mp(e) === "lunge";
const _isPush   = e => _mp(e) === "push";
const _isPull   = e => _mp(e) === "pull";
const _isBrace  = e => /^anti-|isometric/.test(_mp(e) || "");
const _has      = (m, f) => m.some(f);
const _allFour  = m => [_isPush, _isPull, e => _isSquat(e) || _isSingle(e), _isHinge].every(f => _has(m, f));
const _beforeSingle = (m, f) => { const s = m.findIndex(_isSingle); return s > 0 && m.slice(0, s).some(f); };

// [session type, template index] -> what the plan must contain. A line not
// listed names no movement and is always true.
const LINE_NEEDS = {
  "full:0": _allFour, "full:1": _allFour, "full:3": _allFour, "full:7": _allFour,
  "full:2": m => [_isPush, _isPull, _isSquat, _isHinge, _isBrace].every(f => _has(m, f)),
  "lower:0": m => _has(m, _isSquat) && _has(m, _isHinge) && _has(m, _isSingle),
  "lower:2": m => _beforeSingle(m, e => _isSquat(e) || _isHinge(e)),
  "lower:3": m => _has(m, _isSquat) && _has(m, _isHinge),
  "lower:6": m => _has(m, _isSingle) && m.length > 0 && _mp(m[m.length - 1]) === "calf-raise",
  "upper:0": m => _has(m, _isPush) && _has(m, _isPull), "upper:1": m => _has(m, _isPush) && _has(m, _isPull),
  "upper:2": m => _has(m, _isPull), "upper:3": m => _has(m, _isPush) && _has(m, _isPull),
  "upper:5": m => _has(m, _isPush) && _has(m, _isPull), "upper:7": m => _has(m, _isPush) && _has(m, _isPull),
  "core:1": m => m.filter(_isBrace).length * 2 > m.length,
  "core:3": m => _has(m, e => _mp(e) === "anti-rotation") && _has(m, e => _mp(e) === "anti-extension"),
  "glute:1": m => _has(m, _isHinge) && _has(m, _isBridge) && _has(m, _isStep),
  "glute:5": m => _beforeSingle(m, e => _isBridge(e) || _isHinge(e)),
};

function generateCoachLine(sessionType, durationMins, exercises, conditionNote) {
  const type = SESSION_TYPES.find(t => t.id === sessionType);
  const main = (exercises || []).filter(e => (e.section || "main") === "main");

  // P9. Only lines that are true of this plan, in the same rotation.
  const pool = (COACH_LINES[sessionType] || [])
    .map((fn, i) => ({ fn, needs: LINE_NEEDS[`${sessionType}:${i}`] }))
    .filter(x => !x.needs || x.needs(main));
  // W6-10 (v86). Mostly the same: the first true line, every time.
  const familiar = (store.get("sessionVariety") || "balanced") === "familiar";
  const line0 = pool.length
    ? pool[familiar ? 0 : _rotationIndex() % pool.length].fn(durationMins)
    : `${durationMins}-minute ${type?.label || ""} session, built for you today.`;
  let line = line0;

  if (conditionNote) {
    line += " " + conditionNote;
  }

  return line;
}

// ── Condition filtering ────────────────────────────────────────────────────────

function buildActiveConditionSet() {
  // W4-9. The one classifier's tags (data/conditions.js).
  return new Set(getActiveConditionIds(store.get("conditions") || [], store.get("conditionPainScores") || {}));
}
/** W4-9. Today's condition tags, as every door filters on them. */
export const activeConditionTags = () => buildActiveConditionSet();

/**
 * PULSE-RAISER RULE (11 Aug 2026, PT-19)
 *
 * Every session opens with something that raises the heart rate, unless
 * there is a specific, nameable reason it should not.
 *
 * This inverts how warm-ups were selected until now. Previously
 * "cardio-warmup" was one category among several in an ordered list, and
 * the selection loop filled its slots in order and stopped. On Full Body it
 * was listed fourth of four with three slots available, so the loop broke
 * before ever reaching it. Traced live on 11 Aug: no generated session
 * contained a pulse-raiser, at home OR in a gym with a treadmill and a bike
 * ticked. Two separate causes compounded it -- all four cardio-warmup
 * entries required a machine, and two of the four carried equipment tags
 * ("bike", "cross-trainer") that do not exist in equipment.js's vocabulary,
 * so they could never match even in a gym.
 *
 * The default is now on. Exclusion requires a reason, and the reason is
 * spoken rather than silently applied -- Locked Principle P1: the coach
 * never withholds what it can see. Someone who notices the warm-up looks
 * different today should be told why, not left to wonder.
 *
 * Exclusions, each deliberate:
 *
 *   Cardio sessions   -- the whole session is a pulse-raiser. Reserving a
 *                        slot for one inside it is redundant.
 *   Mobility sessions -- these open with breathing by design. Range of
 *                        motion work does not need an elevated heart rate,
 *                        and forcing one changes what the session is.
 *   Unwell            -- self-reported. Someone who has said they are
 *                        unwell should not be met with a heart-rate raiser.
 *   Acute pain (>=7)  -- consistent with the existing severe zone override.
 *
 * Note what is NOT an exclusion: having no equipment. That was the original
 * cause of the gap and it is a content problem, not a rule. Five bodyweight
 * pulse-raisers were authored alongside this, tiered by difficultyLevel so
 * the option scales with the person rather than being one intensity.
 *
 * @param {string} sessionType
 * @returns {{ include: boolean, reason: string|null }}
 *   reason is coach-voice text for the session's opening line, or null when
 *   included. Never a bare flag -- an exclusion the person cannot see the
 *   reason for is exactly what this rule exists to prevent.
 */
export function pulseRaiserDecision(sessionType) {
  if (sessionType === "cardio") {
    return { include: false, reason: null };   // the session is the warm-up
  }
  if (sessionType === "stretch") {
    // Same reasoning as Mobility. A stretch session opens with gentle
    // movement by design, and reserving a slot for a pulse raiser is what
    // put Seated Punches in front of somebody who asked to stretch.
    return { include: false, reason: null };
  }
  if (sessionType === "mobility") {
    return { include: false, reason: null };   // opens with breathing by design
  }

  const lastCheckin = store.get("lastCheckin") || {};
  if (lastCheckin.unwell === true) {
    return {
      include: false,
      reason: "You told me you are not feeling well, so I have left the heart-rate raiser out of the warm-up today. Move gently and stop whenever you need to."
    };
  }

  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores") || {};
  const acute = conditions.filter(id => isAcute(painScores[id]));
  if (acute.length > 0) {
    return {
      include: false,
      reason: "With the pain you have flagged today I have started you gently rather than raising your heart rate first. Take the warm-up slowly."
    };
  }

  return { include: true, reason: null };
}

// W4-9. One sentence per sore area (below Bad), true of this plan: the
// person's own word, and the moves left out for it today, named from the
// library (what the area's tag rules out and the plan does not hold).
// Replaces P9's per-area claims ("nothing in this plan loads it heavily"),
// which sat beside the coach's own sentence and the row marks: three
// statements about one area on one screen.
function buildConditionNote(sessionType, exercises = []) {
  const conditions = store.get("conditions")          || [];
  const painScores = store.get("conditionPainScores") || {};
  const sore = conditions.filter(id => isSore(painScores[id]) && !isBad(painScores[id]));
  if (sore.length === 0) return null;
  const inPlan = new Set((exercises || []).map(e => e && e.id));
  return sore.map(id => {
    const tag = isAcute(painScores[id]) ? `${id}-acute` : `${id}-subacute`;
    const names = [...new Set(EXERCISES
      .filter(e => (e.contraindications || []).includes(tag) && !inPlan.has(e.id))
      .map(e => e.name))];
    return soreLine(id, painScores[id], names, { planNames: (exercises || []).map(e => e && e.name).filter(Boolean) });
  }).join(" ") || null;
}

// ── Candidate filtering (05 Aug 2026) ─────────────────────────────────────────
// Extracted from what was previously selectFromCategories()'s inline logic so
// buildCandidatePools() can reuse the exact same equipment/contraindication
// rules without duplicating them -- one filter, two callers.
/**
 * 11 Aug 2026 (PT-11, second persona trace) — difficulty ceiling.
 *
 * Found by re-tracing both personas against the shipped WOW-2 fix: this
 * file has its own EXERCISE_POOL of 65, entirely separate from the
 * 461-exercise database, and it never filtered on fitness at all. So the
 * WOW-2 fix reached coach-proposal sessions (workoutGenerator.js) but NOT
 * the "Cardio, Core & Strength" Home door, which routes here. A sedentary
 * beginner and a gym-literate lifter were handed the identical pool.
 *
 * difficultyLevel (1-3) was already written on all 65 exercises and read
 * nowhere — the same written-never-read pattern as exerciseFeedback and
 * absence.capturedAt. Using the field that already exists rather than
 * adding another.
 *
 * Ceilings mirror filterByFitnessLevel()'s intent on the main database,
 * compressed to this pool's 1-3 scale. "returning" sits below moderate for
 * the same reason it does there: capacity is there, but day one should not
 * meet someone at their old level.
 *
 * NOT a pool merge. That is a real architectural job (this is the fourth
 * parallel exercise pool in the codebase) and is logged, not attempted
 * here — touch-once.
 */
// Raised 11 Aug 2026, persona trace 2.15 (fit mid-20s, gym 4x/week,
// wants numbers to move). The old ceilings topped out at 3 on a 1-10
// scale, so the hardest exercise she could be served in eight weeks was
// a 3 -- and fourteen exercises were unreachable by ANY user, including
// treadmill intervals, sled push, renegade rows, ab wheel rollouts and
// the weighted core work written for exactly her. Same class of defect
// as the equipment vocabulary bug: content existing that nothing could
// ever select.
//
// The lower bands are unchanged in spirit but given room now that all
// 497 entries carry a real difficultyLevel (the 30 untagged yoga entries
// were tagged the same day). Sedentary at 2 still excludes everything
// demanding while allowing gentle floor and standing work.
const DIFFICULTY_CEILINGS = {
  "sedentary":   2,
  "light":       3,
  "returning":   3,
  "moderate":    4,
  "active":      6,
  "very-active": 8
};

function _difficultyCeiling() {
  // CAP-1: the capability screen can only ever LOWER the ceiling. It
  // protects, it does not promote -- somebody answering well does not
  // get handed harder work than their declared activity supports.
  const capProfile = store.capabilityProfile();
  const declared = store.declaredLevel()   // P-46: a short start with no answer is "light"
                || "moderate";
  const base = DIFFICULTY_CEILINGS[declared] ?? DIFFICULTY_CEILINGS["moderate"];
  return capProfile.ceilingCap !== null
    ? Math.min(base, capProfile.ceilingCap)
    : base;
}

  // ── TRAINING INTENT (CAP-3) ───────────────────────────────────────────
//
// "maintain" is not a diluted "improve". What is lost first is specific
// and known, so maintenance PRIORITISES those capacities rather than
// doing less of everything:
//
//   power         goes before strength -- fast matters more than heavy
//   balance       goes early, and is the fall risk
//   grip          predicts independence better than almost anything
//   floor transfer decides whether somebody keeps living in their
//                 own home
//
// Prioritised, never exclusive: a maintenance session still contains
// ordinary strength and mobility work. This tilts selection, it does
// not replace the session.
//
// "recover" leans on the rehabilitation library and the phase system
// that already exists in conditionProgrammes.js.

// W3-17. "floor" alone matched Floor Press and Floor Fly; it means
// getting up from the floor.
const MAINTAIN_PRIORITY = /carry|grip|hold|balance|single-leg|sit-to-stand|chair|step-up|get ?up|floor[- ]to[- ]stand|floor transfer|calf raise|power|throw|slam|reach/i;
// W3-17. For somebody whose capability answers show no limits, holding on
// is keeping strength, power and balance -- not chair or floor-transfer
// work, which answers a limit they do not have. Read from what they
// answered, never from age.
const MAINTAIN_ASSISTED = /chair|sit-to-stand|sit to stand|get ?up|floor[- ]to[- ]stand|floor transfer|supported/i;
const RECOVER_PRIORITY  = /rehab|progression|activation|isometric|controlled|range/i;

function intentPriority(ex) {
  const trainingIntent = store.get("trainingIntent") || "improve";
  const s = ex.name + " " + (ex.id || "");
  if (trainingIntent === "maintain") {
    if (_capabilityUnrestricted() && MAINTAIN_ASSISTED.test(s)) return false;   // W3-17
    return MAINTAIN_PRIORITY.test(s) ||
           ex.movementPattern === "carry" ||
           ex.movementPattern === "balance" ||
           ex.movementPattern === "proprioception";
  }
  if (trainingIntent === "recover") {
    return RECOVER_PRIORITY.test(s) || ex.category === "rehabilitation";
  }
  return false;
}


// ── C4 (12 Aug 2026, third-pass gate) ───────────────────────────────────────
// EXERCISE_COUNT allocates a fixed count per duration (60 min -> 5 warmup,
// 9 main, 3 cooldown = 17). Count is a proxy for time, and it stops holding
// once entries vary from 1 to 9 minutes each: the gate found a 60-minute
// request producing 104 minutes of work, and a 30-minute request producing
// over 60.
//
// C3 fixed the arithmetic (a 20-minute run was being counted as 60). This is
// the separate fault C3 exposed: the estimate was right and the SESSION was
// too long. Correctly labelling a 100-minute session as 100 minutes is not a
// fix when the person asked for 60.
//
// Trims from the MAIN section only, longest first, never below three main
// exercises, and never touches warmup or cooldown — the warmup floor is a
// safety rule, not a suggestion. Tolerance is 15%: a session should feel
// like the time asked for, not be padded or clipped to the minute.
function _exerciseMins(ex) {
  return exerciseSeconds(ex) / 60;
}

/**
 * SMOOTH-P2b. The one time estimate, exported so the plan screen's
 * minutes are the builder's minutes.
 *
 * ⚫ CORRECTED, not just moved. It multiplied `duration` by `sets` for
 * everything. Measured on the library: an entry WITH reps carries its
 * whole time in `duration` -- Seated Chair Press, 3 × 8, duration 180 --
 * so it was counted as nine minutes. Every trim decision was made
 * against that, which is part of how a 20-minute request came out at 28.
 * C3's own note says sets multiply rep-based work only when there is no
 * duration; this is that rule, applied.
 *
 *   reps and a duration  -> the duration is the whole exercise
 *   a duration, no reps  -> a clock, run once per set (the player's rule)
 *   neither              -> a minute and a half a set
 */
export function exerciseSeconds(ex) {
  if (!ex) return 0;
  // W6-11 (v88). A heavy barbell lift's warm-up sets, in the one sum the
  // plan, the trim and the player all use.
  const warm = _warmupSecondsFor(ex);
  if (ex.duration && ex.reps != null) return ex.duration + warm;
  if (ex.duration) return ex.duration * (ex.sets || 1) + warm;
  return (ex.sets || 3) * 90 + warm;
}

/**
 * "3 sets of 8 reps", "3 sets of 10 each side", "3 sets of 8 to 10 reps",
 * "3 sets of 30 seconds" -- read from the entry's instructions, last
 * line first. Returns { sets, reps, side } or null.
 */
function _writtenDose(ex) {
  const lines = Array.isArray(ex?.instructions) ? [...ex.instructions].map(String).reverse() : [];
  for (const line of lines) {
    const m = line.match(/(\d+)\s+sets?\s+of\s+(\d+(?:\s*(?:\u2013|-|to)\s*\d+)?)\s*(reps?|repetitions|seconds?|secs?)?\s*(each\s+(?:side|leg|arm))?/i);
    if (!m) continue;
    const sets = parseInt(m[1], 10);
    if (!(sets > 0 && sets <= 6)) continue;
    const range = m[2].replace(/\s*(?:\u2013|-|to)\s*/, "\u2013");
    const unit  = m[3] && /^s/i.test(m[3]) ? " seconds" : "";
    const side  = m[4] ? ` ${m[4].toLowerCase().replace(/\s+/g, " ")}` : "";
    return { sets, reps: `${range}${unit}`, side };
  }

  // P24, 29 Sep 2026. The other ways the library writes a dose. 35 counted
  // strength entries said it in words the line above does not read, and
  // got 3 x 10 on top of their own: "Complete 10 reps each side, 3 sets",
  // "Complete 15 reps each side", "Complete 10 reps on the right, then 10
  // on the left", "Take 10 steps right, then 10 steps left -- that is one
  // set" + "Complete 3 sets", "Hold for 30 to 60 seconds". Read from the
  // last lines first, sets and reps separately; whatever is not said keeps
  // the default (withDefaultDose).
  const RANGE = "(\\d+(?:\\s*(?:\\u2013|-|to)\\s*\\d+)?)";
  const norm  = r => r.replace(/\s*(?:\u2013|-|to)\s*/, "\u2013");
  const all   = lines.join(" | ");
  let sets = null, reps = null, side = "", hold = null;
  for (const line of lines) {
    if (sets === null) {
      const m = line.match(/\b(\d)\s+sets?\b/i);
      if (m && +m[1] > 0 && +m[1] <= 6) sets = +m[1];
    }
    if (reps === null) {
      const m = line.match(new RegExp(`(?:complete|repeat for)\\s+${RANGE}\\s+(?:slow\\s+|full\\s+)?(?:reps?|repetitions|swings|steps|figure-8 patterns|patterns)\\b`, "i"))
             || line.match(new RegExp(`\\btake\\s+${RANGE}\\s+steps\\b`, "i"))
             || line.match(new RegExp(`\\b${RANGE}\\s+reps?\\b`, "i"));
      if (m) {
        reps = norm(m[1]);
        const each = line.match(/\beach\s+(side|leg|arm|direction|way)\b/i);
        if (each) side = ` each ${each[1].toLowerCase()}`;
        else if (/then switch sides|on the right, then \d+ on the left|right, then \d+ steps left/i.test(line)) side = " each side";
      }
    }
    if (hold === null) {
      const h = line.match(/\bhold for (\d+)(?:\s*(?:\u2013|-|to)\s*(\d+))?\s+seconds\b/i);
      if (h && +(h[2] || h[1]) >= 10) hold = { lo: +h[1], hi: h[2] ? +h[2] : null };
    }
  }
  if (reps !== null && !side && /sets? of each\b/i.test(all)) side = " of each";
  if (reps === null && hold) return { sets, reps: hold.hi ? `${hold.lo}\u2013${hold.hi} seconds` : `${hold.lo} seconds`, side: "", holdSeconds: hold.hi || hold.lo };
  if (reps === null && sets === null) return null;
  return { sets, reps, side };
}

/** Whole-exercise time for a dosed move: the work, and a rest between sets. */
function _doseSeconds(sets, workPerSet, rest) {
  return sets * workPerSet + Math.max(0, sets - 1) * rest;
}

// ── SMOOTH-P2b: the default dose ──────────────────────────────────────────

/** Strength patterns counted in reps. Anything else keeps its clock. */
const DOSE_PATTERNS = new Set([
  "hinge", "squat", "lunge", "push", "pull",
  "hip-extension", "hip-abduction", "calf-raise"
]);
/** Categories that are timed whatever their pattern says. */
const DOSE_SKIP_CATEGORIES = new Set([
  "conditioning", "easy-cardio", "cardio-warmup",
  "pilates", "loaded-carry"
]);

/**
 * A counted strength move with no reps gets the default, on a COPY.
 * Graeme, 28 Sep: three sets of ten; eight to twelve on a harder day.
 * Two sets on a gentle day, the same direction as _applyTodayIntensity.
 * Per-set duration: about four seconds a rep, plus the rest.
 */
// W3-18. Explosive lifts: a swing, clean or snatch is not the strength it
// depends on.
const _BALLISTIC = /swing|snatch|\bclean\b|jerk|throw|slam|jump/i;
const _isStrengthHinge  = e => e && e.movementPattern === "hinge" && !_BALLISTIC.test(e.name || "");
const _isBallisticHinge = e => e && e.movementPattern === "hinge" && _BALLISTIC.test(e.name || "");
const _HEAVY_PATTERNS   = new Set(["squat", "hinge", "push", "pull", "lunge"]);

// W6-11 (v88). A heavy barbell lift: warm-up sets come first, in the
// estimate as in the gym.
const _isHeavyBarbell = e => !!e && (e.equipment || []).includes("barbell") && _HEAVY_PATTERNS.has(e.movementPattern) && !_BALLISTIC.test(e.name || "");
const WARMUP_SETS_SECONDS = 180;
// v90. At or under this, a heavy barbell lift (with its warm-up sets) is
// chosen only when nothing else fits.
const SHORT_BARBELL_MINS = 15;
function _warmupSecondsFor(ex) {
  return (_isHeavyBarbell(ex) && (ex.section || ex.role || "main") === "main") ? WARMUP_SETS_SECONDS : 0;
}

/** W6-11 (v88). Where a move belongs in the main section, by demand. */
function _demandRank(e) {
  const pat = e.movementPattern || "";
  if (_isHeavyBarbell(e)) return 0;
  if (/throw|slam|toss/i.test(e.name || "")) return 3;
  if (_isBallisticHinge(e) || /\b(clean|snatch|jerk)\b/i.test(e.name || "")) return 2;
  if (pat === "carry" || pat === "isometric" || /^anti-/.test(pat) || pat === "calf-raise" || /carry|walk$/i.test(e.name || "")) return 4;
  return 1;
}
/** W6-11 (v88). Order the main section in place; own moves and the feature stay put. */
function _orderByDemand(list) {
  const fixed = i => list[i]._feature || list[i].isPrescribed;
  const slots = list.map((e, i) => i).filter(i => !fixed(i));
  const moving = slots.map(i => ({ e: list[i], i }))
    .sort((a, b) => _demandRank(a.e) - _demandRank(b.e) || a.i - b.i)
    .map(x => x.e);
  slots.forEach((slot, k) => { list[slot] = moving[k]; });
}
/** W3-18. Rest that suits the lift, when the move does not state its own. */
function _defaultRest(ex) {
  if (Number(ex.rest) > 0) return Number(ex.rest);
  const name = ex.name || "";
  if (_BALLISTIC.test(name) || ex.category === "power") return 90;
  if ((ex.equipment || []).includes("barbell") && _HEAVY_PATTERNS.has(ex.movementPattern)) return 120;
  return 60;
}
// W3-18. A load: weights or a machine, as _usesLoad() (GYM-KIT) says --
// a band pull-apart is not what a rack is for.
const _isLoaded = e => !!e && _usesLoad(e);
const _HINGE_TYPES = new Set(["lower", "glute", "full"]);
const _BALANCE_TYPES = new Set(["upper", "full"]);
/**
 * W3-18. Shape a main list in place, from `pool` (candidates for this
 * section, already filtered for kit, capability and sore areas):
 *   hinge   -- a strength hinge when the pool has one; replaces an
 *              explosive hinge standing in for it, else the last move;
 *              explosive hinges move after it. Marked _keep.
 *   balance -- pushing and pulling within one, the surplus's last move
 *              replaced by the other, in place.
 * Nothing is added or removed: the list keeps its length.
 */
/**
 * v85 STANDING-FLOOR (CAP-7). In a strength session, somebody who was asked
 * and does not need to be seated is given at least one standing move in the
 * main part when the pool (already filtered for kit, capability and sore
 * areas) has one. A seated pick is swapped in place; the session is not
 * made longer. Never for somebody who needs seated work (CAP-4), never for
 * somebody who was not asked, and never over a move of their own.
 */
const _STANDING_FLOOR_TYPES = new Set(["full", "upper", "lower", "glute"]);
function _standingFloor(list, typeId, pool) {
  if (!_STANDING_FLOOR_TYPES.has(typeId)) return;
  const cap = store.capabilityProfile();
  if (!cap.asked || cap.needsSeated) return;
  if (list.some(e => e.position === "standing")) return;
  const standing = pool.filter(e => e.position === "standing");
  if (!standing.length) return;
  let i = -1;
  for (let k = list.length - 1; k >= 0; k--) {
    if (list[k].position === "seated" && !list[k].isPrescribed) { i = k; break; }
  }
  if (i < 0) return;
  list[i] = withDefaultDose(standing[Math.floor(Math.random() * standing.length)]);
}

function _shapeMain(list, typeId, pool, { hinge = true, balance = true } = {}) {
  const taken = new Set(list.map(e => e && e.id));
  const fresh = f => pool.find(c => f(c) && !taken.has(c.id));
  const loadedFirst = f => pool.filter(c => f(c) && !taken.has(c.id))
    .sort((a, b) => _isLoaded(b) - _isLoaded(a) || (b.difficultyLevel || 0) - (a.difficultyLevel || 0))[0];
  if (hinge && _HINGE_TYPES.has(typeId) && list.length) {
    let hi = list.findIndex(_isStrengthHinge);
    if (hi < 0) {
      const pick = loadedFirst(_isStrengthHinge);
      if (pick) {
        let at = list.findIndex(_isBallisticHinge);
        if (at < 0) for (let i = list.length - 1; i >= 0; i--) if (!list[i]._feature && !list[i].isPrescribed) { at = i; break; }
        if (at >= 0) { taken.delete(list[at].id); list[at] = pick; taken.add(pick.id); hi = at; }
      }
    }
    if (hi >= 0) {
      list[hi] = { ...list[hi], _keep: true };
      // Explosive hinges after the strength hinge, in their own order.
      const before = list.slice(0, hi).filter(_isBallisticHinge);
      if (before.length) {
        const rest = list.filter(e => !before.includes(e));
        const at = rest.findIndex(_isStrengthHinge);
        rest.splice(at + 1, 0, ...before);
        list.length = 0; list.push(...rest);
      }
    }
  }
  if (balance && _BALANCE_TYPES.has(typeId)) {
    for (let guard = 0; guard < 6; guard++) {
      const push = list.filter(e => e.movementPattern === "push").length;
      const pull = list.filter(e => e.movementPattern === "pull").length;
      if (Math.abs(push - pull) <= 1) break;
      const surplus = push > pull ? "push" : "pull", lack = push > pull ? "pull" : "push";
      let at = -1;
      for (let i = list.length - 1; i >= 0; i--) if (list[i].movementPattern === surplus && !list[i]._keep && !list[i]._feature && !list[i].isPrescribed) { at = i; break; }
      if (at < 0) break;
      // No longer than the move it replaces, where one fits: the session
      // has already been fitted to its time.
      const dosed = c => withDefaultDose({ ...c, section: "main" });
      const room = _exerciseMins(list[at]);
      // Loaded first, as the selection itself prefers kit (CON-8).
      const options = pool.filter(c => c.movementPattern === lack && !taken.has(c.id))
        .sort((a, b) => _isLoaded(b) - _isLoaded(a));
      if (!options.length) break;
      const loaded = _isLoaded;
      const fits   = c => _exerciseMins(dosed(c)) <= room;
      const byTime = (a, b) => _exerciseMins(dosed(a)) - _exerciseMins(dosed(b));
      // A loaded move replaces a loaded one (the kit is there to be used);
      // time is the tie-break, not the rule.
      const want = loaded(list[at]) ? options.filter(loaded) : options;
      const from = want.length ? want : options;
      const pick = from.find(fits) || from.slice().sort(byTime)[0];
      taken.delete(list[at].id); taken.add(pick.id);
      list[at] = dosed(pick);   // always dosed: the list may already be (verify-plan-dose)
    }
  }
  return list;
}

export function withDefaultDose(ex, intensity) {
  if (!ex || ex.isPrescribed || ex._feature || ex.reps != null) return ex;
  if ((ex.section || "main") !== "main") return ex;
  if (!DOSE_PATTERNS.has(ex.movementPattern)) return ex;
  if (DOSE_SKIP_CATEGORIES.has(ex.category)) return ex;
  const level = intensity || _sessionIntensity() || "moderate";
  // The entry's own words win. About ninety library entries write their
  // dose into the last instruction -- "Complete 3 sets of 8 reps" -- and
  // a plan saying 3 × 10 above an instruction saying 3 sets of 8 is two
  // answers on one screen. A gentle day still takes a set off.
  const written = _writtenDose(ex);
  if (written) {
    // P24. Whatever the words leave out keeps the default: sets by the
    // day, reps 10; a single hold with no sets is done once.
    const base  = written.sets ?? (written.holdSeconds ? 1 : (level === "low" ? 2 : 3));
    const wsets = written.sets == null ? base : (level === "low" ? Math.max(2, written.sets - 1) : written.sets);
    const wreps = written.reps ?? (level === "high" ? "8\u201312" : "10");
    const wside = written.side || (ex.perSide && /^[\d\u2013-]+$/.test(wreps) ? " each side" : "");
    const rest  = _defaultRest(ex);   // W3-18
    const work  = written.holdSeconds ? written.holdSeconds * (wside ? 2 : 1) : 10 * 4 * (wside ? 2 : 1);
    // W6-8 (v87). A gentle day takes a set off: the entry's own line says
    // so too ("Complete 3 sets of 10" sat over a plan of 2 x 10).
    const instructions = (written.sets != null && wsets !== written.sets && Array.isArray(ex.instructions))
      ? ex.instructions.map(l => String(l).replace(new RegExp(`\\b${written.sets}(\\s+sets?)\\b`, "i"), `${wsets}$1`))
      : ex.instructions;
    return { ...ex, instructions, sets: wsets, reps: `${wreps}${wside}`, rest,
             duration: _doseSeconds(wsets, work, rest), _doseWork: work,
             _defaultDose: true, _doseFrom: "instructions" };
  }
  const sets  = Number(ex.sets) > 0 ? Number(ex.sets) : (level === "low" ? 2 : 3);
  const reps  = level === "high" ? "8\u201312" : "10";
  const side  = ex.perSide ? " each side" : "";
  const rest  = _defaultRest(ex);   // W3-18
  const work  = 10 * 4 * (ex.perSide ? 2 : 1);
  return { ...ex, sets, reps: `${reps}${side}`, rest,
           duration: _doseSeconds(sets, work, rest), _doseWork: work, _defaultDose: true };
}

// W3-14. A move whose own words name its length ("Easy jog: 3 minutes")
// is never shortened: the card would then contradict itself.
const _NAMES_LENGTH = /\b\d+\s*(min|minute|sec|second)s?\b/i;
function _namesItsLength(ex) {
  return _NAMES_LENGTH.test([ex.name, ...(ex.instructions || []), ex.description || "", ...(ex.cues || [])].join(" "));
}
/**
 * W3-14. Fit a warm-up or cool-down to its share of the time, only while
 * the session is over: shorten timed moves (longest first, never below a
 * minute, never one that names its own length), then leave out the
 * longest -- never the first (the opening move), never the last one.
 */
function _fitSection(list, budgetMins, over) {
  const mins = () => list.reduce((a, e) => a + _exerciseMins(e), 0);
  // v75. Each timed move is capped at the section's share on its own --
  // never shortened by how much the OTHER moves ran over, which changes
  // whenever one of them does ("Mostly the same" must keep a move's dose).
  const capSec = Math.max(60, Math.floor(budgetMins * 60 / 30) * 30);
  for (let i = 0; i < list.length && over(); i++) {
    const e = list[i];
    if (!(Number(e.duration) > capSec) || Number(e.sets) > 1 || _namesItsLength(e)) continue;
    list[i] = { ...e, duration: capSec, _shortened: true };
  }
  for (let guard = 0; guard < 12 && over() && mins() > budgetMins && list.length > 1; guard++) {
    let idx = -1;
    for (let i = 1; i < list.length; i++) if (idx === -1 || _exerciseMins(list[i]) > _exerciseMins(list[idx])) idx = i;
    if (idx === -1) break;
    list.splice(idx, 1);
  }
}

function _trimToDuration(warmup, prescribed, main, cooldown, targetMins) {
  // W3-14. Ten minutes may keep two main moves; longer sessions three.
  const MIN_MAIN  = Number(targetMins) <= 12 ? 2 : 3;
  const TOLERANCE = 1.15;
  // `prescribed` is COUNTED but never trimmed — see the call site note.
  const total = () => [...warmup, ...prescribed, ...main, ...cooldown]
    .reduce((a, e) => a + _exerciseMins(e), 0);
  const over = () => total() > targetMins * TOLERANCE;
  // W3-14. The warm-up a fifth of the time, the cool-down 15%, each at
  // least two minutes -- before the main work is touched.
  // Always, not only when the session is over: whether it is over turns
  // on the other moves, and the same warm-up must come out the same each
  // time ("Mostly the same", verify-mostly-same 2c: a warm-up move at two
  // minutes one day and four the next).
  // The cool-down likewise -- but never on a gentle day: its longer
  // settle at the end is the point of that day (verify-gentle-signals,
  // -burnout-live, -proposal3).
  const always = () => true;
  // A gentle day's warm-up is the protective part (verify-proposal3 3d),
  // and its cool-down the longer settle: neither is fitted.
  // Short sessions only (20 minutes or less): longer ones have room for a
  // full warm-up, and trim the main work as they always did.
  if (_sessionIntensity() !== "low" && Number(targetMins) <= 20) {
    _fitSection(warmup,   Math.max(2, targetMins * 0.2),  always);
    _fitSection(cooldown, Math.max(2, targetMins * 0.15), always);
  }

  // GYM-MIX-1. The feature block is exempt from trimming.
  //
  // This loop removes the LONGEST item in main first, and a gym session's
  // machine block is by definition the longest thing in it -- so the trim
  // deleted the one exercise the session is built around, every time, and
  // the first three test builds came back as lifting sessions with a
  // warm-up on a bike. Found by building sessions, not by reading this.
  const trimmed = [...main];
  // The feature block is never the thing removed, and it does not count
  // towards the floor either -- MIN_MAIN is about how many real working
  // movements are left, and a 25-minute machine block is not one of three
  // lifts.
  // W3-18. A strength hinge _shapeMain() ensured is never the one
  // removed -- but it is a working move, so it counts towards the floor.
  const isFeature   = ex => ex?._feature === true || ex?._keep === true;
  const workingLeft = () => trimmed.filter(ex => ex?._feature !== true).length;

  while (total() > targetMins * TOLERANCE && workingLeft() > MIN_MAIN) {
    let worstIdx = -1;
    for (let i = 0; i < trimmed.length; i++) {
      if (isFeature(trimmed[i])) continue;
      if (worstIdx === -1 || isFeature(trimmed[worstIdx]) ||
          _exerciseMins(trimmed[i]) > _exerciseMins(trimmed[worstIdx])) worstIdx = i;
    }
    if (worstIdx === -1 || isFeature(trimmed[worstIdx])) break;
    trimmed.splice(worstIdx, 1);
    main.length = 0;
    main.push(...trimmed);
  }

  // SMOOTH-P2b. At the floor of three and still long -- a 20-minute
  // session of three lifts at 3 × 10 -- take a set off the defaulted
  // moves, longest first, down to two. Fewer sets, not fewer movements:
  // the floor is about variety, and volume is what is over. Only the
  // default dose is touched; a set count the library or a specialist
  // wrote is never reduced.
  for (let guard = 0; guard < 12 && total() > targetMins * TOLERANCE; guard++) {
    let idx = -1;
    for (let i = 0; i < main.length; i++) {
      const ex = main[i];
      if (!ex?._defaultDose || !(ex.sets > 2)) continue;
      if (idx === -1 || _exerciseMins(ex) > _exerciseMins(main[idx])) idx = i;
    }
    if (idx === -1) break;
    const ex = main[idx], sets = ex.sets - 1;
    main[idx] = { ...ex, sets, duration: _doseSeconds(sets, ex._doseWork || 40, Number(ex.rest) || 60) };
  }
  return main;
}

/**
 * SMOOTH-P2b. The other half of _trimToDuration(): a normal or harder day
 * is filled until it is within 15% of the time asked for, one main
 * exercise at a time, from the same selection (same kit, same rules,
 * same preferences). A gentle day is never padded -- shorter is the
 * point of it. Stops when nothing else fits rather than repeating.
 */
function _topUpToDuration(warmup, main, cooldown, targetMins, nextMain, nextCool) {
  if (_sessionIntensity() === "low") return main;
  const total = () => [...warmup, ...main, ...cooldown].reduce((a, e) => a + _exerciseMins(e), 0);
  const low = targetMins * 0.85, high = targetMins * 1.15;
  for (let guard = 0; guard < 16 && total() < low; guard++) {
    const more = (nextMain() || []).map(ex => withDefaultDose(ex));
    if (!more.length) break;
    // Never overshoot the upper bound to reach the lower one: a move that
    // would is passed over, and the next candidate is tried.
    if (total() + _exerciseMins(more[0]) > high) continue;
    main.push(...more);
  }

  // F5, 28 Sep 2026 (FLAKY-PLANDOSE-2). When the distinct moves run out --
  // a bodyweight Upper Body hour at home has a pool of twelve -- the
  // session came back ten minutes short (41 of 200 builds). Two steps,
  // in this order, and never a repeated move:
  //   1. one more cool-down stretch, while the cool-down pool has one;
  //   2. a fourth set on a move whose dose is OURS (3 x 10 by default),
  //      one move at a time, never on a dose the entry states itself.
  // A gentle day never gets here (above).
  for (let guard = 0; guard < 3 && total() < low && typeof nextCool === "function"; guard++) {
    const more = nextCool() || [];
    if (!more.length || total() + _exerciseMins(more[0]) > high) break;
    cooldown.push(...more);
  }
  const tried = new Set();
  for (let guard = 0; guard < main.length && total() < low; guard++) {
    const idx = main.findIndex((ex, i) => !tried.has(i) && ex?._defaultDose && ex._doseFrom !== "instructions" && Number(ex.sets) === 3);
    if (idx === -1) break;
    tried.add(idx);
    const ex = main[idx];
    const next = { ...ex, sets: 4, _extraSet: true, duration: _doseSeconds(4, ex._doseWork || 40, Number(ex.rest) || 60) };
    if (total() - _exerciseMins(ex) + _exerciseMins(next) > high) continue;
    main[idx] = next;
  }
  return main;
}

// FIX-1 (C4-1), 13 Aug 2026. Yoga and Pilates movements are marked in
// the database by movementPattern and nothing had ever read it. Persona
// 2.15 -- barbell, rack, four gym sessions a week -- was served Tree
// Pose and Half Moon Pose in Lower Body, and Tree Pose again in Core.
// They match `balance-work` legitimately; the question nobody asked was
// whether a yoga pose belongs in a barbell session.
//
// Module scope because the reserved cardio-warmup slot needs them as
// well as pickFrom, and those run in that order.
const CROSS_DISCIPLINE  = new Set(["yoga-pose", "pilates-move"]);
const GYM_SESSION_TYPES = new Set(["lower", "upper", "full", "core", "glute"]);

// FIX-5, 13 Aug 2026. Sport-conditioning content -- sled sprints,
// agility ladders, reactive change of direction -- is tagged
// discipline: 'sport' and joins the same de-prioritisation. It reached
// persona 2.15's gym Lower Body session as category 'cardio',
// movementPattern 'locomotion', which is a correct description of a
// sled sprint and no help at all in deciding whether it belongs.
//
// One helper rather than two checks at four call sites: the pulse slot
// and pickFrom must agree, and two lists that must agree is how they
// stop agreeing.
function _offDisciplineForGym(ex) {
  return CROSS_DISCIPLINE.has(ex.movementPattern) || ex.discipline === "sport";
}

// SMOOTH-P2b GYM-KIT. Weights or a machine -- not a band, not a mat.
const _SOFT_KIT = new Set(["foam-roller", "massage-gun", "stability-ball", "yoga-mat",
                           "gym-membership", "step-platform", "fitness-studio"]);
const GYM_KIT_PREFERENCE = 0.85;
function _usesLoad(ex) {
  return (ex.equipment || []).some(q => !/band/.test(q) && !_SOFT_KIT.has(q));
}

/**
 * CAP-6 (C3), 13 Aug 2026. One definition, used by both _filterCandidates
 * and pickFrom. See js/data/exercises/seated.js's header for the full
 * reasoning and the traced evidence.
 */
function _capabilityUnrestricted() {
  const cap = store.capabilityProfile();
  // CAP-6b, 13 Aug 2026. impactSafe REMOVED from this test.
  //
  // Found by tracing persona 2.12: a 33-year-old desk worker, fully
  // capable, who answered "no" to whether both feet leave the ground.
  // That is a statement about IMPACT, not about needing a chair -- and
  // it made capabilityUnrestricted false, so adapted content stayed at
  // full weight and he received fourteen seated or supported items
  // across nine sessions.
  //
  // The two are separate axes and I conflated them when writing this.
  // Impact is already handled properly and separately by the impact
  // gate in _filterCandidates(), which removes jumping outright.
  // Somebody who cannot jump can still stand, hinge, press and pull.
  //
  // The remaining four are the right test: they are all statements
  // about whether the person needs the floor, a chair, or support.
  return cap.asked &&
         !cap.needsSeated &&
         cap.legsLoadable &&
         store.get("capability.floorAccess")  === "yes" &&
         store.get("capability.balanceWorry") === "no";
}

/**
 * How hard is this exercise?
 *
 * PROG-1, 15 Aug 2026: lifted to module scope. It was defined inside
 * _filterCandidates(), so selectFromCategories() could not see it — and
 * a first version of the phase logic below called it from there, threw a
 * ReferenceError, and the throw was SWALLOWED somewhere upstream. The
 * session still generated from a fallback, and a 50-session measurement
 * returned entirely plausible numbers from broken code.
 *
 * Two things follow. One definition, so the two call sites cannot
 * disagree about what "hard" means. And logged separately: a throw
 * inside session generation should not be able to look like a working
 * session.
 *
 * Falls back to energyRequired because it is present on every entry and
 * correlates well; 10 for the unrated, which fails safe by excluding.
 */
function _difficulty(ex) {
  if (typeof ex.difficultyLevel === "number") return ex.difficultyLevel;
  if (typeof ex.energyRequired === "number")  return ex.energyRequired;
  return 10;
}

/**
 * GYM-MIX-1, 12 Sep 2026. `opts.allowSessionLength` lifts the ten-minute
 * rule FOR ONE SLOT, and nothing else lifts it.
 *
 * isSessionLength() exists because a 60-minute cardio build once returned
 * two different weeks of the same couch-to-5K programme stacked on top of
 * each other (DATA-1). It is right, and it is why every machine cardio
 * block -- all of them 15 to 30 minutes -- is invisible to this builder.
 *
 * A gym session is the one shape where a single long block is the point
 * rather than an accident: you get on the cross trainer for twenty
 * minutes, then you lift. So the exemption is passed in per call, by the
 * one slot that asks for it, rather than the rule being softened where
 * everything can reach it.
 */
function _filterCandidates(categories, section, equipSet, conditionSet, sectionRules, opts = {}) {
  const ceiling = _difficultyCeiling();
  const allows  = personFilter();

  // CON-6: candidates now come from the shared 461-entry database, not from
  // this file's own EXERCISE_POOL. Section comes from which SESSION_TYPES
  // list the category appeared in, rather than being stored per entry --
  // section was never really a property of an exercise, and storing it was
  // why the pool had to duplicate hip-mobility drills to use them in two
  // places.
  let matched = [];
  const seen = new Set();
  for (const category of categories) {
    for (const ex of matchCategory(EXERCISES, category, section)) {
      if (seen.has(ex.id)) continue;
      seen.add(ex.id);
      // Tag the entry with the category and section it was selected FOR, so
      // the selection loops below can still reason about variety across
      // categories. Non-destructive -- the database entry is not mutated.
      // C2, 13 Aug 2026. `category` here is the SESSION category the
      // exercise was selected for ("squat-pattern"), and it overwrites
      // the entry's own library category ("rehabilitation"). That
      // overwrite is deliberate and load-bearing for variety, but it
      // means any later filter reading ex.category sees the wrong thing
      // -- the first C2 filter was written that way, ran on every
      // candidate, and excluded nothing at all while reading as correct.
      //
      // sourceLibrary preserves the original. Named for what it is
      // rather than "originalCategory", so nobody assumes it is
      // interchangeable with the reassigned field.
      matched.push({ ...ex, sourceLibrary: ex.category, category, section });
    }
  }

  // PERSONA TRACE FINDING (11 Aug 2026, persona 2.10 -- Dad, 76, frail,
  // sedentary). The difficulty ceiling used to apply to "main" only, and
  // warmups were exempt on the reasoning that they are structurally gentle
  // and that capping them could empty the section and break the warmup
  // safety floor.
  //
  // That reasoning held while warmups came from a curated 70-entry pool
  // where every warmup had been hand-written as a warmup. It stopped
  // holding at CON-6, when warmups began coming from all 497 shared
  // exercises. Traced live: a sedentary 76-year-old was served "High
  // Knees" as his opening pulse-raiser -- inside session-categories.js's
  // absolute warmup ceiling (difficulty 4, energy 5), but nowhere near
  // appropriate for him, because that ceiling is fixed rather than
  // relative to the person.
  //
  // The ceiling now applies to warmups too, and the floor is protected by
  // relaxing rather than by exempting: if applying it would leave nothing,
  // the unfiltered set is used, so the warmup safety floor cannot be
  // starved. Cooldowns stay exempt -- they are genuinely low-demand by
  // construction and a stretch has no meaningful difficulty ceiling.
  // PERSONA TRACE FINDING (11 Aug 2026, persona 2.11 -- Mum, 76,
  // mindfulness-led, low confidence). She was served Warrior III, a
  // demanding single-leg balance pose and a genuine fall risk for her.
  //
  // Root cause: 30 entries carry no difficultyLevel at all, and every
  // read in the codebase is `(ex.difficultyLevel || 1)` -- so an
  // untagged exercise is treated as the EASIEST possible. That default
  // is backwards for safety: an unknown difficulty should be assumed
  // demanding until somebody says otherwise, not assumed trivial.
  //
  // _difficulty() inverts it, falling back to energyRequired when
  // difficultyLevel is absent, since energy is present on all 497 and
  // correlates well. Warrior III (energy 6) now reads as difficulty 6
  // rather than 1 and is correctly out of reach for a sedentary user.
  //
  // The 30 untagged entries should still be tagged properly -- this is
  // a safe default, not a substitute for the data.

  const withinCeiling = ex => _difficulty(ex) <= ceiling;
  const warmupPool = section === "warmup" ? matched.filter(withinCeiling) : null;
  const useCeilingOnWarmup = warmupPool !== null && warmupPool.length > 0;

  // ── W2-1 (14 Aug 2026, persona trace Wave 2) ──────────────────────────
  //
  // Cooldown was exempt from the ceiling on the reasoning that "a stretch
  // has no meaningful difficulty ceiling." True while cooldowns came from
  // a curated stretch pool. It stopped being true at CON-6, when every
  // section began drawing from the shared database.
  //
  // Traced live: a sedentary user (ceiling 2) was offered Tree Pose,
  // Chair Pose, Half Moon, Boat Pose and WARRIOR III in cooldown -- the
  // same pose, and the same fall risk, that caused the ceiling to be
  // extended to warmup for persona 2.11 on 11 Aug. That fix closed main
  // and warmup and left the third door open. Reproduced on HEAD f107cfc.
  //
  // Third instance of one pattern: a filter correct against a curated
  // pool, left in place after the pool became the whole database.
  //
  // Protected by relaxing rather than exempting, exactly as warmup is.
  const cooldownPool = section === "cooldown" ? matched.filter(withinCeiling) : null;
  const useCeilingOnCooldown = cooldownPool !== null && cooldownPool.length > 0;

  // SECTION-RULES. Applied to `matched` before the per-section pools are
  // read, so the ceiling relaxations below see the same list the caller
  // will. Applying it after would have let a warm-up relax its ceiling
  // against exercises the rules had already excluded.
  matched = _applySectionRules(matched, sectionRules);

  // ZONE-1. Only the main section: a warm-up and a cool-down should not
  // narrow to the zone being worked, and a cool-down that did would end
  // the session on the tightest thing in it.
  if (section === "main") {
    matched = _applyZoneFocus(matched, store.get("sessionZoneFocus"));
  }

  return matched.filter(ex => {
    // ── C2, 13 Aug 2026 ──────────────────────────────────────────────
    // The rehabilitation library is not general content and was never
    // meant to be. Nothing here read `category`, so every rehab entry
    // tagged movementPattern 'squat' was a valid squat candidate for
    // anybody: 30 of 186 Full Body main candidates (16%) and 31 of 108
    // warm-up candidates (29%). Persona 2.12 -- 33, desk job, no injury,
    // male -- was served "Squat with Pelvic Floor Awareness" four times
    // in seven sessions, and read coaching copy telling him to check
    // with whoever was treating him. Nobody was treating him.
    //
    // A blanket exclusion would over-correct: clamshells, glute bridges,
    // dead bugs, doorway chest stretches and calf stretches all live in
    // this file and are ordinary training. So all 94 were triaged
    // individually and 61 carry generalPurpose: true (approved by
    // Graeme, 13 Aug 2026 -- see alongside_c2_triage_13aug2026_v1.md).
    //
    // ABSENT MEANS FALSE, deliberately. A new rehabilitation entry stays
    // condition-only until somebody decides otherwise, which is the
    // right direction to be wrong in.
    //
    // Condition-specific work is NOT lost by this: it is delivered
    // through conditionProgrammes.js, which selects on the declared
    // condition and its phase. This filter governs the GENERAL session
    // pool only.
    if (ex.sourceLibrary === "rehabilitation" && ex.generalPurpose !== true) return false;

    // EXERCISE PREFERENCES (11 Aug 2026). conditionProgrammes.js has
    // honoured these since 04 Aug; this file never has, so telling the
    // coach you were not a fan of something changed your prescribed
    // programme and did nothing at all to your generated sessions.
    // Same two-places-to-fix pattern the private pool caused.
    //
    // 'avoid' removes the exercise. 'less' leaves it in the pool and is
    // handled as a de-prioritisation at selection, not a removal --
    // "not a fan" is not "never again", and treating it as such would
    // quietly shrink somebody's world every time they were honest.
    // ── C2 (12 Aug 2026, third-pass persona trace) ────────────────────────
    // A practice IS a session, not one of N components inside another one.
    // Traced: a single 60-minute cardio build returned C25K Week 1 AND
    // Week 2 AND a 20-minute easy run — two different weeks of the same
    // couch-to-5K programme, stacked, plus a separate run.
    //
    // 140 of 556 entries carry contentType 'practice' — complete standalone
    // sessions (C25K weeks, 20-minute rows, 30-minute yin yoga sequences,
    // 5-minute breathing practices). Nothing in this file had ever read
    // contentType. Tenth instance of the written-never-read pattern, and the
    // second one CON-6 did not close: moving to the shared database brought
    // the practices in with everything else.
    //
    // These are not lost — practices are the natural content for "Coach
    // decides", the Library and Mobility & Conditioning, where a person
    // picks one whole thing. Confirming those routes reach them is logged.
    //
    // KNOWN, DELIBERATELY NOT FIXED HERE: roughly ten entries are genuinely
    // components mis-tagged as practices (Corpse Pose/Savasana, General
    // Pre-Sport Warm-Up, Post-Run Cool-Down). Excluding them is correct for
    // this mixed builder — a 15-minute warm-up routine is not one of five
    // warmup items — but re-tagging is exercise-data work. Touch-once.
    // DATA-1 / DATA-1b, 12 Aug 2026. Whole sessions are not components.
    //
    // The original rule was `contentType === "practice"` alone, and it
    // FAILED OPEN: 158 of 526 entries carry no contentType at all, so a
    // missing value passed. 28 of those are 10-30 minute pieces of whole
    // content -- Brisk Walk (30 min), Steady Cycling (30), HIIT 30:30
    // (15), swim drill sets -- every one eligible to be picked as ONE OF
    // FIVE components. Eleven more are tagged 'exercise', correctly, and
    // were still wrong, which is why the rule is structural rather than a
    // tagging job.
    //
    // Now shared with workoutGenerator.js via exercises/index.js, which
    // had NO exclusion at all. Two engines, one definition -- a second
    // copy here is how the two would drift, and drift is the fault this
    // whole rule exists to catch.
    if (isSessionLength(ex) && !opts.allowSessionLength) return false;

    // P17. The person's own gates -- partner, not-again, impact, floor,
    // balance, seated, legs -- are personFilter(), shared with the core
    // and yoga sessions so a rule cannot hold here and not there.
    if (!allows(ex)) return false;

    // ── CARDIAC-1 (14 Aug 2026) ──────────────────────────────────────
    //
    // Somebody who declared a condition where it matters and has NOT been
    // told by a professional that unsupervised exercise is fine.
    //
    // Withholds loaded strength work and nothing else. Mobility, walking,
    // breathing, seated and bodyweight movement all stay, because the
    // harm of withholding those from somebody frightened of their own
    // heart is real and immediate, and the risk of providing them is not.
    // Persona 2.5 is that person: three years post-cardiac-event, never
    // exercised, and what she needs first is permission to move at all.
    //
    // null is NOT a gate. It means the question was never asked, which is
    // true of everyone who declared no relevant condition. Reading it as
    // 'not-yet' would quietly restrict the whole userbase.

    if (section === "main" && !withinCeiling(ex)) return false;
    if (section === "warmup" && useCeilingOnWarmup && !withinCeiling(ex)) return false;
    // W2-1. See the cooldown pool note above.
    if (section === "cooldown" && useCeilingOnCooldown && !withinCeiling(ex)) return false;
    // Equipment check: exercise needs no equipment, or user has it.
    // CON-2: equipSet is now a resolved capability set, not the raw ticks.
    if (!exerciseIsAvailable(ex, equipSet)) return false;
    // Condition check — only filter on acute/subacute pain levels.
    // Base condition IDs (no suffix) do not filter exercises — the user
    // has a condition but may have no pain today. Only pain score >= 4
    // (subacute) or >= 7 (acute) triggers exercise exclusion.
    if (ex.contraindications && ex.contraindications.length > 0) {
      const acuteContraindicated = ex.contraindications.some(c =>
        (c.endsWith("-acute") || c.endsWith("-subacute")) && conditionSet.has(c)
      );
      if (acuteContraindicated) return false;
    }
    // S3. Quite sore: the harder of the moves marked for Bad.
    if (quiteSoreLeavesOut(ex, conditionSet)) return false;
    return true;
  });
}

/**
 * P17, 29 Sep 2026. The person's own gates, as one predicate: partner
 * drills, "not again", impact, floor, balance, seated-only, and legs.
 * Lifted out of _filterCandidates unchanged so the core session and the
 * yoga session apply exactly the rules the builder does (they had their
 * own pools and read none of them: a foam roller for somebody with no
 * kit, floor work for somebody who cannot get down). `equipment`, when
 * given, also holds the pool to what the person has.
 *
 * @param {{ equipment?: string[]|null }} [opts]
 * @returns {(ex: object) => boolean}
 */
export function personFilter({ equipment = null } = {}) {
  const prefs = store.get("exercisePreferences") || {};
  // ── IMPACT GATE (11 Aug 2026) ─────────────────────────────────────────
  //
  // Graeme's question: should some exercises be naturally avoided for
  // certain age groups -- his 76-year-old parents are unlikely to do
  // burpees or star jumps.
  //
  // Age is the wrong variable and a worse one. There are 76-year-olds who
  // do burpees and 35-year-olds who cannot squat, so filtering on birth
  // year is wrong in both directions -- and "we have decided what you can
  // do because of your age" is precisely the shame architecture this
  // product refuses. Capability is both more accurate and more dignified.
  //
  // But he was right that something was missing, and raising the
  // difficulty ceilings proved it: at ceiling 2, a frail sedentary
  // 76-year-old was served Lateral Hops and Wall Drive sprint mechanics,
  // and a blank-slate beginner was served Explosive Press-Ups. Twenty-six
  // of the twenty-seven impact-class exercises in the database are tagged
  // difficulty 3 or lower.
  //
  // That is not mis-tagging. For a conditioned person a jump squat IS
  // easy. Difficulty and impact are different axes: the risk in a
  // plyometric is not that it is hard, it is landing force and fall risk,
  // and neither scales with how hard the movement feels.
  //
  // So impact is gated separately from difficulty. Anyone who has told us
  // they are sedentary, lightly active, or returning after a break does
  // not get jumping, bounding, sprinting or landing work -- not because
  // of their age, but because impact loading is the one thing that should
  // be earned rather than defaulted into.

  const LOW_IMPACT_ONLY = new Set(["sedentary", "light", "returning"]);
  // Unknown counts as gated, matching the same safe-default reasoning
  // applied to untagged difficulty: someone who has told us nothing has
  // not told us they can absorb landing forces. Persona 2.12 (blank
  // slate, sedentary desk job, nothing to personalise against) was
  // served a Jump Squat in her very first session on the old default.
  const declaredLevel = store.declaredLevel();   // P-46 (store v132)

  // CAP-1. The capability screen measures what a person CAN do; the
  // activity level measures how often they move. They answer different
  // questions and the first one wins where they disagree, because
  // frequency is a poor proxy for capacity -- somebody can garden daily
  // and still not get off the floor unaided.
  const cap = store.capabilityProfile();


  const impactGated =
    (cap.asked && !cap.impactSafe) ||
    (!cap.asked && (declaredLevel === null || LOW_IMPACT_ONLY.has(declaredLevel)));

  // Floor access. Without it every supine, prone and kneeling movement
  // is not merely hard but unusable, and being handed them repeatedly is
  // how somebody decides the app is not for them.
  // CAP-2 RESOLVED (11 Aug 2026). These gates read real tags now.
  //
  // They used to match on exercise NAMES, because the database carried
  // no position, impact or balance data and movementPattern could not
  // stand in -- Depth Jump is tagged "squat" and "locomotion" covers
  // both a treadmill walk and carioca. Name matching missed things, and
  // it was verified missing them: a wheelchair user who answered "no"
  // to the chair question was still served McGill Curl-Ups, and a man
  // who cannot jump was still served Drop Steps.
  //
  // All 497 entries now carry position ('floor' | 'standing' | 'seated'
  // | 'any'), impact (boolean) and balanceDemand (boolean). Same lesson
  // as the 30 untagged difficulties: a derived fallback buys time and
  // the data is what actually solves it.
  //
  // 'any' means the exercise imposes no position requirement -- most
  // breathing and meditation practice, and the recovery protocols. It
  // passes every position gate deliberately, because there is nothing
  // to gate.
  const isFloor   = ex => ex.position === "floor";
  // Any exercise whose named effect is in the legs. 'limited' leg power
  // still allows unloaded movement -- ankle circles, gentle range work --
  // because keeping what function exists is worth more than protecting it
  // into disuse. Only loaded leg work is withheld.
  const LEG_AREAS = ["quadriceps", "hamstring", "calves", "glutes",
                     "ankle-foot", "knee", "hip", "adductors", "hip-flexor"];
  const _needsLegs = ex => {
    const areas = ex.affectsAreas || [];
    return LEG_AREAS.some(a => areas.includes(a)) &&
           !areas.includes("full-body");
  };
  // C1 (12 Aug 2026, third-pass gate). This previously proxied "loads the
  // legs" as "has equipment OR is difficulty 3+". The gate caught it:
  // Seated Leg Extension is bodyweight and low-difficulty, so it passed —
  // and it is the exact exercise the CAP-5 note exists to prevent. Loading
  // the quadriceps IS that movement; the proxy measured the wrong thing.
  //
  // A leg pattern is now leg-loading on its own account. Unloaded range
  // work — ankle circles, gentle mobility — still passes, which is the
  // stated intent above: keeping what function exists is worth more than
  // protecting it into disuse.
  const LEG_PATTERNS = ["squat", "hinge", "lunge", "locomotion", "step"];
  // P0 (29 Sep): the exercise-clearance gate went with the medical conditions
  // that asked it. The scope statement sends anyone unsure to a professional.

  // S1-LEGS (30 Sep). A hold standing on bent legs -- Wall Sit, Wall
  // Squat Hold -- is a squat that does not move. Its pattern is
  // "isometric" and its difficulty 2, so the proxy above let it through
  // to somebody who cannot rise from a chair easily: the C1 lesson again.
  // Lying and seated holds (Glute Squeeze, Hamstring Isometric Hold) are
  // not weight through the legs and still pass.
  // W3-6 (Wave 3, persona 2.11). Held bent-knee or wide stances -- Warrior
  // I and II, Triangle, a standing adductor stretch, a kneeling lunge --
  // are flagged in the library (heldStance) and count the same, until
  // the physio answers pack section 4.
  const _heldOnLegs = ex => (ex.movementPattern === "isometric" && ex.position === "standing") || ex.heldStance === true;
  const _loadsLegs = ex =>
    _needsLegs(ex) && (
      LEG_PATTERNS.includes(ex.movementPattern) ||
      _heldOnLegs(ex) ||
      (ex.equipment || []).length > 0 ||
      (ex.difficultyLevel || 1) >= 3
    );

  const isBalance = ex => ex.balanceDemand === true;
  const isImpact = ex => ex.impact === true;

  const equipSet = equipment ? resolveEquipment(equipment) : null;

  return ex => {
    if (prefs[ex.id]?.preference === "avoid") return false;
    // P16. Alongside is used alone: a drill that needs another person is
    // never proposed (Mirror Drill, Partner Chase, Resisted Sprint...).
    if (ex.partner === true) return false;
    if (impactGated && isImpact(ex)) return false;
    if (cap.asked && !cap.floorSafe   && isFloor(ex))   return false;
    if (cap.asked && !cap.balanceSafe && isBalance(ex)) return false;
    // CAP-4: somebody who cannot rise from a chair needs seated and
    // supported work, not a gentler standing programme.
    if (cap.asked && cap.needsSeated &&
        ex.position !== "seated" && ex.position !== "any") return false;

    // CAP-5. Legs are a separate axis from standing. An 8-week trace of a
    // wheelchair user found him correctly given seated work and then
    // handed Seated Leg Extension and Seated Hamstring Curl -- because
    // "can you rise from a chair" and "do your legs work" are different
    // questions and only the first was being asked.
    //
    // Derived from affectsAreas rather than a new tag: an exercise that
    // works the quadriceps needs quadriceps, and the data already says so
    // on all 518 entries.
    if (cap.asked && !cap.legsUsable && _needsLegs(ex)) return false;
    if (cap.asked && !cap.legsLoadable && _loadsLegs(ex)) return false;
    // W5-7 CHAIR-LEGS. Graeme, 02 Oct: getting up from a chair is hard, so
    // no squat or lunge of any kind, whatever the legs answer or the
    // difficulty (Deep Squat Hold is difficulty 1). Sit to Stand stays.
    if (cap.asked && cap.chairHard && isSquatOrLunge(ex)) return false;
    if (equipSet && !exerciseIsAvailable(ex, equipSet)) return false;
    return true;
  };
}

/**
 * Wider-than-auto-pick candidate lists per section, for "coach
 * recommends" / "build your own" modes. Each candidate carries
 * recommended:true for the same picks buildSession()'s auto-select
 * would have chosen (one per category first, deterministic order —
 * not the same random pick every call, but a sensible, stable
 * starting selection for the UI to pre-check), recommended:false for
 * the rest of the wider pool. "Coach recommends" pre-checks the
 * recommended:true items; "build your own" shows the identical list
 * with nothing pre-checked — one function, two presentations.
 */
export function buildCandidatePools({ sessionType, durationMins, equipmentOverride, preset }) {
  const type = SESSION_TYPES.find(t => t.id === sessionType);
  if (!type) return null;

  const userEquipment = equipmentOverride || store.get("equipment") || [];
  const equipSet       = resolveEquipment(userEquipment);
  const conditionSet   = buildActiveConditionSet();
  const baseCounts     = _baseCounts(durationMins, sessionType) || EXERCISE_COUNT[30];
  const counts         = _applyPreset(baseCounts, preset);

  function poolFor(categories, section, count) {
    // GYM-MIX-1. The main pool carries the feature candidates too.
    //
    // SWAP-1's gate proves every built exercise is in its own section's
    // candidate pool (0 of 1,101 absent). buildSession() puts the feature
    // block in `main`, so if this pool did not hold it, that proof would
    // break the day a gym session was built -- and the swap sheet would
    // offer no way to change the longest item in the session.
    const featureCandidates = (section === "main" && type.featureSlot)
      ? _filterCandidates(
          type.featureSlot.categories, "main", equipSet, conditionSet,
          type.sectionRules?.main,
          { allowSessionLength: type.featureSlot.allowSessionLength === true }
        ).filter(ex => isSessionLength(ex) &&
                       (!type.featureSlot.requiresEquipment || isCardioMachine(ex)))
      : [];

    const candidates = [
      ...featureCandidates,
      ..._filterCandidates(categories, section, equipSet, conditionSet, type.sectionRules?.[section])
        .filter(ex => !featureCandidates.some(f => f.id === ex.id))
    ];
    const recommendedIds = new Set();

    // ARC-3. The focused slots are claimed BEFORE one-per-category, or
    // breadth takes every seat and the focus never lands. Main only: a
    // warm-up should not chase the zone, and a cool-down that did would
    // end the session on the tightest thing in it.
    if (section === "main") {
      const matcher = zoneMatcher(store.get("sessionZoneFocus"));
      const focused = fillFocusedSlots({
        candidates, categories,
        budget:  focusBudget(count),
        matcher,
        taken:   recommendedIds,
        pick:    pool => pool[0],   // deterministic: a candidate list must be stable if shown twice
      });
      for (const ex of focused) recommendedIds.add(ex.id);
    }

    for (const cat of categories) {
      if (recommendedIds.size >= count) break;
      const fromCat = candidates.find(e => e.category === cat && !recommendedIds.has(e.id));
      if (fromCat) recommendedIds.add(fromCat.id);
    }
    // Fill remaining recommended slots deterministically (first match),
    // not randomly — a candidate list should be stable if shown twice.
    for (const ex of candidates) {
      if (recommendedIds.size >= count) break;
      recommendedIds.add(ex.id);
    }
    // W3-18. The same shape the coach's build keeps: a strength hinge,
    // pushing and pulling in balance. Deterministic, like the rest.
    if (section === "main") {
      const seen = new Set();
      const rec = candidates.filter(ex => recommendedIds.has(ex.id) && !seen.has(ex.id) && seen.add(ex.id));
      _shapeMain(rec, type.id, candidates);
      recommendedIds.clear();
      for (const ex of rec) recommendedIds.add(ex.id);
    }
    return candidates.map(ex => ({ ...ex, recommended: recommendedIds.has(ex.id) }));
  }

  return {
    warmup:   poolFor(type.warmupCategories,   "warmup",   counts.warmup),
    main:     poolFor(type.mainCategories,     "main",     counts.main),
    cooldown: poolFor(type.cooldownCategories, "cooldown", counts.cooldown)
  };
}

/**
 * Assembles a session from exercise IDs a person actually chose (from
 * buildCandidatePools()'s lists), in the same shape buildSession()
 * produces, so gym-programme.js renders either identically. Hard
 * safety floor: if the chosen warmup selection is empty, one warmup
 * exercise is added automatically — the safety rule (never skip a
 * warmup) holds even in "build your own" mode, it isn't optional.
 */
/**
 * ROLE-1, 08 Sep 2026. Stamps the structural role onto each exercise at
 * assembly, where the grouping is already known.
 *
 * Both builders below compose their output from separately-built warm-up,
 * main and cool-down arrays and then flatten them. The role was therefore
 * knowable at every call site and stamped at none, so every exercise in
 * every coach-built session reached the views with `role` undefined --
 * and workout.js renders exactly that field as the badge above the
 * exercise name. `formatRole()` ended `roles[role] || role`, so an absent
 * role fell through and printed the literal string "undefined",
 * uppercased by CSS. On the visible badge, in the class attribute, and in
 * the aria-label.
 *
 * Ten of ten exercises in a Glute Focus build, so not an edge case: the
 * whole One to one route, every card, since the badge was added.
 *
 * Spreads rather than mutates. These objects come from the shared
 * library and are handed out by reference; writing a role onto them in
 * place would stamp the library itself, and the next session built from
 * a different grouping would inherit last session's roles.
 */
function _withRole(list, role) {
  return (list || []).map(ex => (ex && typeof ex === "object") ? { ...ex, role } : ex);
}

/**
 * SAVED-2, 08 Sep 2026. Assembles a session from a saved one, KEEPING
 * EVERY MOVEMENT.
 *
 * ── WHY NOT buildSessionFromSelection() ─────────────────────────────
 *
 * That function intersects the chosen ids with the candidate pool for
 * the session type, and the pool is filtered by categories, equipment
 * and conditions AS THEY ARE NOW. Round-tripping a saved session through
 * it silently drops anything that no longer matches: measured on a
 * four-movement fixture, four went in and two came back -- and the save
 * that followed reported "Saved. Your changes are in."
 *
 * Opening a session to change one thing and losing half of it, while
 * being told it worked, is worse than not being able to edit at all.
 *
 * ── WHY KEEPING EVERYTHING IS RIGHT, NOT MERELY EASIER ──────────────
 *
 * STARTING a saved session already keeps every movement. today.js and
 * views/saved-sessions.js both resolve the ids against the library and
 * drop only what has genuinely gone, with no category, equipment or
 * condition filter applied. Editing must not enforce a rule that
 * starting does not: a movement good enough to hand somebody on Start
 * cannot quietly vanish on Edit.
 *
 * If re-filtering saved sessions against current conditions is the right
 * safety behaviour, it belongs on the START path where it would actually
 * protect someone, argued on its own terms and applied to both. Adding
 * it here alone would be the strictest possible rule in the least
 * useful place.
 *
 * ── SECTIONS ────────────────────────────────────────────────────────
 *
 * Library exercises carry no `section` -- it is assigned at assembly by
 * whichever of the type's three category lists claims it. Anything
 * matching none goes to main: it is the person's own choice and has to
 * live somewhere, and dropping it would be the same fault by another
 * route.
 */
/**
 * LOCATION-1, 08 Sep 2026. The one answer to "what kit is available
 * where this person is".
 *
 * buildSession() has no location parameter and never has. Location
 * exists ONLY as a selector for which equipment list is used, which is
 * why this belongs here, beside the thing that consumes it, rather than
 * in whichever view happened to need it first.
 *
 * WHAT IT REPLACES. coach-proposal.js passed equipmentOverride: null,
 * falling back to the flat `equipment` field -- and
 * onboarding/equipment.js writes that field as the UNION of home and gym
 * kit. So One to one built against both lists at once. Measured with a
 * resistance band at home and a rack at the gym, it proposed a Barbell
 * Back Squat and a Barbell Deadlift to somebody who might be standing in
 * their kitchen.
 *
 * "OUTSIDE" IS BODYWEIGHT, not the home list. checkin-mini.js has
 * offered outside since it was written and nothing that builds a session
 * has ever had to answer it. Falling through to home would put your
 * dumbbells in the park.
 *
 * NULL IS TREATED AS HOME. The safe direction: a session built for home
 * can be done at a gym, and one built for a gym cannot be done at home.
 *
 * THE FALLBACK IS DELIBERATE AND ONLY FROM GYM TO HOME. If the gym list
 * is empty and the home list has something, the home list is used at the
 * gym -- home kit can be taken to a gym, so that is the safe direction.
 * Outside never falls back: empty there is a fact, not a gap.
 *
 * N9 PHYSIO-WALK (c) HOME-KIT, 17 Dec 2026 (Graeme, 16 Dec). Home NEVER
 * borrows the gym list. Getting started's "A mix" writes a full gym and an
 * empty home list, so Graeme's first session at home had a Seated Cable
 * Row and bands in it, with nothing said. With no home kit, home is
 * bodyweight only, and `noHomeKit` is true when there is gym kit that was
 * not borrowed, so the screen can say one line: what's at home goes in
 * Settings › Sessions › Equipment.
 */
export function equipmentForLocation(location) {
  const home = store.get("homeEquipment") || [];
  const gym  = store.get("gymEquipment")  || [];

  if (location === "outside") {
    return { list: [], usingFallback: false, location: "outside" };
  }

  const where    = location === "gym" ? "gym" : "home";
  const matching = where === "gym" ? gym : home;
  const other    = where === "gym" ? home : gym;
  const usingFallback = where === "gym" && matching.length === 0 && other.length > 0;

  return {
    list: usingFallback ? other : matching,
    usingFallback,
    noHomeKit: where === "home" && home.length === 0 && gym.length > 0,
    location: where
  };
}

export function buildSessionFromSaved({ sessionType, durationMins, exercises, title }) {
  const type = SESSION_TYPES.find(t => t.id === sessionType) || SESSION_TYPES[0];
  const list = (exercises || []).filter(Boolean);
  if (list.length === 0) return null;

  const inList = (cats, ex) => Array.isArray(cats) && cats.includes(ex.category);
  // W3-16. A saved section is the person's, and wins; only a move saved
  // without one is placed by category, as before.
  const said = (ex, sec) => ex.section === sec;
  const has = ex => ["warmup", "main", "cooldown"].includes(ex.section);

  const warmup   = list.filter(ex => has(ex) ? said(ex, "warmup") : inList(type.warmupCategories, ex));
  const cooldown = list.filter(ex => !warmup.includes(ex) && (has(ex) ? said(ex, "cooldown") : inList(type.cooldownCategories, ex)));
  const main     = list.filter(ex => !warmup.includes(ex) && !cooldown.includes(ex));

  const allExercises = [
    ..._withRole(warmup.map(ex => ({ ...ex, section: "warmup" })),     "warmup"),
    ..._withRole(main.map(ex => ({ ...ex, section: "main" })),         "main"),
    ..._withRole(cooldown.map(ex => ({ ...ex, section: "cooldown" })), "cooldown")
  ];

  return {
    id:        `${sessionType || "own"}-${Date.now()}`,
    sessionType: type.id,
    title:     title || type.label,
    subtitle:  durationMins ? `Yours — ${durationMins} mins` : "Yours",
    duration:  durationMins ? `${durationMins} mins` : null,
    coachLine: "This is the one you saved. Change anything you want to.",
    exercises: allExercises
  };
}

export function buildSessionFromSelection({ sessionType, durationMins, selectedIds, equipmentOverride, ignoreSevere, recommended = false }) {
  // CR-2. The self-directed route gets the same answer, and gets it
  // first, for the same reason SEVERE-1 is on both entry points: a safety
  // rule honoured by one of two routes is not a safety rule.
  //
  // DELIBERATELY NOT GATED ON ignoreSevere. Today's pain is a thing the
  // person can reasonably overrule about themselves. Whether this app has
  // a pacing model is not -- that is a fact about the product, and no
  // answer the person gives can change it. There is no override.

  // SEVERE-1. The self-directed route gets the same answer. Putting the
  // bypass only on buildSession() would have made it a safety rule that
  // one of two entry points honoured -- the exact shape of every
  // reachability fault found this week.
  if (SEVERE_BYPASS_ENABLED && !ignoreSevere) {
    const zone = severeZoneToday();
    if (zone) return _storeGentle(gentleCareSession(zone, durationMins), sessionType, durationMins);
  }

  const type = SESSION_TYPES.find(t => t.id === sessionType);
  if (!type) return null;

  const userEquipment = equipmentOverride || store.get("equipment") || [];
  const equipSet       = resolveEquipment(userEquipment);
  const conditionSet   = buildActiveConditionSet();
  const idSet          = new Set(selectedIds || []);

  // P0 (29 Sep): My exercises are the person's own session, not folded
  // into the coach's. See buildSession().
  const prescribed = [];


  // DUPE-SECTION, 05 Sep 2026. ONE EXERCISE, ONE APPEARANCE.
  //
  // Each section used to filter the selected ids INDEPENDENTLY, so an
  // exercise matching two sections' categories satisfied both filters
  // and was placed twice. Hip Flexor Stretch is a warm-up mobility
  // entry AND a cool-down stretch; Inchworm is all three. Measured
  // before the fix: 28 of 32 type x duration combinations affected,
  // worst stretch/60 at 13 duplicates in 28 exercises, and mobility/15
  // showing Hip Flexor Stretch three times in eight.
  //
  // This is NOT a new rule. buildSession() has carried `alreadyChosen`
  // across all three sections since it was written, and says why:
  // "a duplicate between warmup and main is just as wrong as one within
  // a section." The rule was stated and never applied here. Same shape
  // as ARC-3 -- the fault was one policy living in two places, one of
  // which only implied it.
  //
  // `claimed` is seeded with prescribed ids so a specialist's
  // instruction is never also shown as an engine pick.
  const claimed = new Set(prescribed.map(ex => ex.id).filter(Boolean));

  function chosenFrom(categories, section) {
    const picked = _filterCandidates(categories, section, equipSet, conditionSet, type.sectionRules?.[section])
      .filter(ex => idSet.has(ex.id) && !claimed.has(ex.id));
    picked.forEach(ex => claimed.add(ex.id));
    return picked;
  }

  // MAIN CLAIMS FIRST, and only here.
  //
  // Main is the constrained section: on an upper-body session at
  // shoulder 7 the main pool held 9 candidates against warm-up's 39, so
  // a warm-up taking a scarce main-eligible entry starves the section
  // that matters most while warm-up absorbs the loss easily.
  //
  // buildSession()'s order is deliberately NOT changed to match.
  // Measured 05 Sep 2026 over 280 builds with a constrained persona:
  // warm-up-first fills 6.31 main slots on average, main-first fills
  // 6.32, and neither ever produced a short session. Reordering there
  // would change every coach-built session in the app for a hundredth
  // of an exercise. verify-dupesection section 6b holds that decision.
  //
  // Nothing is lost by claiming in this order. Sections here take EVERY
  // selected id that passes their filter and _trimToDuration() sets the
  // final length, so dropping a second copy leaves the trim more room
  // for the person's other picks rather than shortening the session.
  // SMOOTH-P2b. The person's own picks get the same default dose.
  const mainExercises     = chosenFrom(type.mainCategories,     "main").map(ex => withDefaultDose(ex));
  let   warmupExercises   = chosenFrom(type.warmupCategories,   "warmup");
  const cooldownExercises = chosenFrom(type.cooldownCategories, "cooldown");

  // Safety floor — never ship a session with zero warmup, regardless
  // of what was (or wasn't) selected.
  //
  // This used to take candidate [0] unconditionally, which could hand
  // back an exercise main had already taken -- the floor creating the
  // very duplicate the rest of this function now forbids.
  if (warmupExercises.length === 0) {
    const fallback = _filterCandidates(type.warmupCategories, "warmup", equipSet, conditionSet, type.sectionRules?.warmup)
      .find(ex => !claimed.has(ex.id));
    if (fallback) {
      warmupExercises = [fallback];
      claimed.add(fallback.id);
    }
  }

  // C4 trim. PRESCRIBED EXERCISES ARE NEVER TRIMMED and are never passed to
  // _trimToDuration() — this file's own rule is that "the engine never
  // removes or overrides prescribed exercises", and a specialist's
  // instruction outranks a time target. They are counted toward the total
  // (so the trim makes room for them by removing engine-chosen work
  // instead), then re-inserted in their original position.
  _trimToDuration(warmupExercises, [...prescribed], mainExercises, cooldownExercises, durationMins);
  // ROLE-1. Prescribed work is a specialist's instruction sitting in the
  // main body of the session; "main" is what it is structurally, and the
  // prescribed views badge it separately by their own route.
  const allExercises = [
    ..._withRole(warmupExercises,   "warmup"),
    ..._withRole(prescribed,        "main"),
    ..._withRole(mainExercises,     "main"),
    ..._withRole(cooldownExercises, "cooldown")
  ];

  // P6. The one sum -- exerciseSeconds(), the same the plan screen, the
  // trim and the player use -- and a label that says it. Was an inline
  // sum that multiplied `duration` by `sets` even where `duration` is the
  // whole exercise, widened to a ten-minute range: "66–76 mins" on a
  // 30-minute session.
  const estMins     = Math.max(1, Math.round(allExercises.reduce((n, ex) => n + exerciseSeconds(ex), 0) / 60));
  const durationStr = `About ${estMins} mins`;

  const session = {
    id:       `${sessionType}-${Date.now()}`,
    sessionType: type.id,
    title:    type.label,
    // W3-20. The coach's picks are not "yours".
    subtitle: recommended ? `Suggested for you today — about ${estMins} mins` : `Built by you today — about ${estMins} mins`,
    duration: durationStr,
    coachLine: recommended ? "These are the ones I'd suggest. Change any you like." : "You picked this one yourself — here's what you chose.",
    exercises: allExercises
  };

  store.set("generatedSession", {
    session,
    builtAt: new Date().toISOString(),
    inputs:  { sessionType, durationMins, equipment: userEquipment, selectedIds: Array.from(idSet) }
  });

  return session;
}

/**
 * SEVERE-1, 16 Aug 2026. The Gentle Care bypass.
 *
 * ── ROLLBACK: set this to false. That is the whole switch. ──────────
 *
 * WHY IT EXISTS. workoutGenerator.js v1.3's changelog has claimed since
 * August that "any severe pain zone bypasses the full workout pool and
 * returns a single Gentle Care card", and four files reference Gentle
 * Care in comments. Executed on 16 Aug, it did not: somebody with a
 * knee at 9/10 was built a full nine-exercise session including
 * Single-Leg Glute Bridge, Bear Hug Carry and Inchworm. The severity was
 * detected correctly and then consulted by almost nothing --
 * getZoneStatus() had exactly one caller in the whole app, and it was
 * morning-session.js.
 *
 * WHAT THIS IS NOT. It is not a clinical judgement, and it must not be
 * read as one. No physiotherapist has reviewed it. The threshold is not
 * mine either: it is getZoneStatus()'s own existing definition of a
 * severe zone, which is pain >= 7.
 *
 * A KNOWN INCONSISTENCY, surfaced rather than silently resolved:
 * getPainBand() calls 8+ severe while getZoneStatus() calls 7+ severe.
 * Both are live and they disagree. This uses the zone function, because
 * this is a zone decision -- but the disagreement is real and belongs in
 * the clinical review rather than being quietly picked by me.
 *
 * WHAT IT DOES NOT DO. It does not lock anybody out. It changes what the
 * coach BUILDS, not what the person may reach; the doors on Home are
 * untouched, and `ignoreSevere` exists so a deliberate override can be
 * wired to a control later without touching this logic.
 */
const SEVERE_BYPASS_ENABLED = true;

/**
 * The zone the person has severe pain in, or null.
 * Reads the store so every route through buildSession() gets the same
 * answer -- the alternative is each view deciding for itself, which is
 * how a safety rule ends up living in one view of thirteen.
 */
export function severeZoneToday() {
  // W5-4. Body areas only: a score kept for stress is never a Bad day.
  const ids    = bodyAreasOf(store.get("conditions") || []);
  const scores = store.get("conditionPainScores") || {};

  // THRESHOLD: 8+, via getPainBand. Graeme, 17 Aug: "7 is the top of
  // moderate and 8 is severe."
  //
  // This deliberately does NOT use getZoneStatus(), which calls 7+
  // severe, and it deliberately does not change getZoneStatus either.
  // That function's 7 is the same number getActiveConditionIds() uses to
  // switch somebody onto ACUTE exercise variants, and that filter is
  // protective. Moving it would have quietly stopped somebody at 7 being
  // served acute-safe work -- a loosening far beyond the decision that
  // was actually taken.
  //
  // So the two thresholds now mean two different things, on purpose:
  //   pain 7  -> a real session, built from acute-safe variants
  //   pain 8+ -> no session; the Gentle Care card
  //
  // That is the shape Graeme described: the top of moderate still gets
  // to train, protected. Severe does not.
  //
  // STILL A LOOSENING, and recorded as one. Somebody at 7 who would have
  // been handed a Gentle Care card an hour ago now gets a session. The
  // decision removes a live contradiction between two definitions of
  // "severe", which is worth having -- but it is a founder's judgement,
  // not a clinician's, and it belongs in the physio pack as a change
  // made rather than a question still open.
  for (const id of ids) {
    const score = scores[id];
    if (typeof score !== "number") continue;      // silence is not severity
    if (getPainBand(score).id !== "severe") continue;
    const cond = getCondition(id);
    if (cond && cond.zone) return cond.zone;
  }
  return null;
}

/**
 * The Gentle Care card itself.
 *
 * Three things, and deliberately not a workout: something to breathe
 * with, something to settle with, and the option of a walk. Chosen by id
 * with a category fallback, so a renamed entry degrades to something
 * sensible rather than to an empty card.
 *
 * A side effect worth naming: all three of these were among the 28
 * exercises the reachability audit found that no session type can
 * serve. This is the route they were always supposed to have.
 *
 * THE COACH DOES NOT DIAGNOSE. It says what it has noticed -- the pain
 * score the person themselves entered -- and what it is doing about it.
 * It does not name a condition, does not say what is wrong, and does not
 * tell anybody to see somebody. That last part is the red-flag screen's
 * job and it is not built yet.
 */
// W5-1 BAD-DAY-BUILDER. The gentle plan is stored as every built plan is:
// "Let's go" plays what is stored, and on a Bad day that was yesterday's
// half-done plan (Pistol Squat on a Bad knee) or nothing at all.
function _storeGentle(session, sessionType, durationMins) {
  store.set("generatedSession", {
    session,
    builtAt: new Date().toISOString(),
    inputs:  { sessionType, durationMins, gentleCare: true }
  });
  return session;
}

function gentleCareSession(zone, durationMins) {
  const pick = (id, category) =>
    EXERCISES.find(e => e.id === id) ||
    EXERCISES.find(e => e.category === category) ||
    null;

  let items = [
    pick("box-breathing", "recovery"),
    pick("body-scan-short", "mindfulness"),
    pick("mindful-walk", "recovery")
  ].filter(Boolean).map((e, i) => ({
    ...e,
    section: i === 2 ? "main" : "warmup",
    _gentleCare: true
  }));

  // W4-7. Fits the minutes chosen (10 chosen gave About 30 min): each part
  // shortened in proportion, never below a minute.
  // W5-21. One gentle plan a day, whichever door: today's length (a pick
  // for today, else the usual), not each door's own default (the builder
  // gave 20 minutes and the coach 30, the same morning).
  const minutes = AVAILABLE_TIME_WINDOW_MINUTES[lengthCatForToday()] || durationMins || 20;
  const total = items.reduce((n, e) => n + exerciseSeconds(e), 0);
  if (total > minutes * 60) {
    const f = (minutes * 60) / total;
    items = items.map(e => ({ ...e, sets: 1, duration: Math.max(60, Math.floor(exerciseSeconds(e) * f / 30) * 30) }));
  }

  // W4-7. The person's area and word; nothing about not building a session
  // (on the coach's screen they have just chosen this).
  const ids    = store.get("conditions") || [];
  const scores = store.get("conditionPainScores") || {};
  const bad    = ids.filter(id => isBad(scores[id]));
  const names  = bad.map(areaWords);
  const areas  = names.length < 2 ? (names[0] || "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

  return {
    id: "gentle-care",
    // W6-7 (v86). Logged as what it was, and never learned as the usual.
    sessionType: "gentle-care",
    gentleReason: "bad-day",
    title: "Something gentler today",
    subtitle: "",
    duration: minutes,
    gentleCare: true,
    severeZone: zone,
    severeAreas: areas,
    coachLine:
      (areas ? `Your ${areas} ${bad.length > 1 ? "are" : "is"} bad today, so this is something gentler: ` : "This is something gentler: ") +
      "breathing, a few quiet minutes, and a walk if you feel like moving at all. None of it is required.",
    exercises: items,
    rationale: []
  };
}


// W3-12. "Mostly the same": the session this person learned, of this kind.
// The last completed, non-gentle session of the same sessionType within
// CONTINUITY (three weeks), split by the section each move was done in.
const LEARNED_WINDOW_DAYS = 21;
const LEARNED_CHANGE_AFTER = 4;   // a move is established once done this often
function _learnedSession(sessionType) {
  if ((store.get("sessionVariety") || "balanced") !== "familiar") return null;
  const log = store.get("activityLog") || [];
  const h = store.get("exerciseHistory") || {};
  for (let i = log.length - 1; i >= 0; i--) {
    const e = log[i];
    if (!e || e.sessionType !== sessionType || e.status === "partial" || e.gentle === true) continue;
    const ids = Array.isArray(e.exerciseIds) ? e.exerciseIds.filter(Boolean) : [];
    if (!ids.length) continue;
    const when = new Date(e.completedAt || e.date || 0).getTime();
    if (!(when > 0) || Date.now() - when > LEARNED_WINDOW_DAYS * 864e5) return null;
    const out = { warmup: [], main: [], cooldown: [] };
    for (const id of ids) (out[(h[id] && h[id].section)] || out.main).push(id);
    return out;
  }
  return null;
}
/** W3-12. The one established move that changes today: cool-down first, from the end. */
function _learnedRelease(learned) {
  if (!learned) return null;
  const c = [...learned.cooldown.map((id, pos) => ({ id, rank: 2, pos })),
             ...learned.main.map((id, pos) => ({ id, rank: 1, pos }))];
  let best = null, bn = -1;
  for (const x of c) {
    const n = store.exerciseStats(x.id).n || 0;
    if (n < LEARNED_CHANGE_AFTER) continue;
    if (n > bn || (n === bn && (x.rank > best.rank || (x.rank === best.rank && x.pos > best.pos)))) { best = x; bn = n; }
  }
  return best ? best.id : null;
}

export function buildSession({ sessionType, durationMins, equipmentOverride, preset, ignoreSevere, inputs }) {

  // SEVERE-1. Before anything else, and before any pool is built.
  if (SEVERE_BYPASS_ENABLED && !ignoreSevere) {
    const zone = severeZoneToday();
    if (zone) return _storeGentle(gentleCareSession(zone, durationMins), sessionType, durationMins);
  }

  const type = SESSION_TYPES.find(t => t.id === sessionType);
  if (!type) return null;

  const userEquipment  = equipmentOverride || store.get("equipment") || [];
  const equipSet       = resolveEquipment(userEquipment);
  const conditionSet   = buildActiveConditionSet();
  // PROPOSAL-3. The intensity step runs AFTER the preset. The two are
  // multiplicative, so they commute almost everywhere and the order looks
  // arbitrary -- the reversal of this line passed the first draft of
  // verify-proposal3 for exactly that reason. What the order actually buys
  // is the FLOOR: _applyTodayIntensity's Math.max(2, ...) is the last word,
  // so "mostly mobility" at 15 minutes cannot take a low day down to a
  // single working movement, which the other order allows through
  // _applyPreset's own floor of one. verify-proposal3 test 6a holds it.
  const counts         = _applyTodayIntensity(_applyPreset(_baseCounts(durationMins, sessionType) || EXERCISE_COUNT[30], preset));

  // ── My exercises (P0, 29 Sep 2026) ─────────────────────────────────────────
  // Previously every active entry in prescribedExercises was injected into
  // every session "as prescribed, not mine to change" -- a Cardio request
  // came back with no cardio (persona 2.1). The list is now the person's
  // own session, started from My exercises or the check-in; the coach's
  // session is the coach's.
  const prescribed = [];


  const hasPrescribed = prescribed.length > 0;

  // PT-19 — decided once per session, used by selectFromCategories() below
  // and surfaced on the session object so the coach line can say why the
  // warm-up looks different when it does.
  const pulseRaiser = pulseRaiserDecision(sessionType);

  /**
   * GYM-MIX-1. One long block for a type that declares a featureSlot.
   *
   * Returns [] for every other session type, so nothing else in the app
   * changes shape. Returns [] too when the person has no machine: a gym
   * session without a machine is a lifting session, which is what the
   * lifts section already builds, rather than an error or an empty slot.
   */
  function _selectFeature(sessionTypeDef, equipSetIn, conditionSetIn, alreadyChosen) {
    const slot = sessionTypeDef.featureSlot;
    if (!slot) return [];

    const candidates = _filterCandidates(
      slot.categories, "main", equipSetIn, conditionSetIn,
      sessionTypeDef.sectionRules?.main,
      { allowSessionLength: slot.allowSessionLength === true }
    ).filter(ex => !alreadyChosen.has(ex.id));

    // The long ones are the point. A five-minute warm-up entry technically
    // matches these categories, and picking it would give a gym session a
    // pulse-raiser where its machine block should be.
    // Long AND on a machine. Both halves are load-bearing, and the first
    // draft had neither: a Gym session opened with HIIT 30:30, Run Strides
    // and -- with no machine at all -- Dance Freestyle. All three are real
    // cardio and none of them is a gym floor.
    const longEnough = candidates.filter(ex => isSessionLength(ex));
    const onMachine  = longEnough.filter(ex => isCardioMachine(ex));

    // requiresEquipment: a long block that needs no kit is a thing you
    // could do in a park, so it does not open a session built for a gym.
    // If the person has no machine there is simply no feature block, and
    // the session is the lifting -- which is the honest answer rather than
    // a substitute nobody asked for.
    const machinesOk = slot.requiresEquipment ? onMachine : longEnough;
    // GYM-REACH-1. A slot that says how much room to leave takes only a
    // block that fits: a 25-minute treadmill run is not a 20-minute
    // session. None fits -> no block, and the session is built as usual.
    const pool = slot.leaveMins
      ? machinesOk.filter(ex => _exerciseMins(ex) <= Number(durationMins) - slot.leaveMins)
      : machinesOk;
    if (!pool.length) return [];

    // 'less' is honoured here by hand, because pickFrom() -- which does
    // continuity, mastery and preference weighting properly -- is declared
    // inside selectFromCategories() and is not reachable from this scope.
    //
    // STATED RATHER THAN HIDDEN: this slot therefore gets preference
    // handling and nothing else. It is the same gap SEL-1 already records
    // against the reserved pulse-raiser slot, and the right fix for both is
    // to lift pickFrom() out, which is not this session's job. 'avoid' is
    // already gone: _filterCandidates() removes it above.
    const prefs   = store.get("exercisePreferences") || {};
    const wanted  = pool.filter(ex => prefs[ex.id]?.preference !== "less");
    const choices = wanted.length ? wanted : pool;

    const picked = choices[Math.floor(Math.random() * choices.length)];
    if (!picked) return [];
    alreadyChosen.add(picked.id);
    // _feature marks it for _trimToDuration, which would otherwise remove
    // it first -- see the note there. Spread, never mutated: these objects
    // come from the shared library by reference.
    return [{ ...picked, _feature: true }];
  }

  // PATH-LIKES BEGIN. STAGE PATH P-3 (v91). The person's liked movements,
  // and what was in the last two sessions. No tier check (TIER-D, 13 Aug:
  // payment never decides selection): only the Plan's finish writes likes,
  // so on Free there are none, nothing below runs, and no random number is
  // drawn: every session without likes is built exactly as before
  // (verify-path-engine 3h compares against this file with these lines out).
  const _liked = store.get("likedMovements") || {};
  const _hasLikes = Object.keys(_liked).length > 0;
  const _recent = _hasLikes ? recentIds(store.get("activityLog") || []) : new Set();
  // PATH-LIKES END

  // W3-12. The session learned, and the one move that changes today.
  const _learned = _learnedSession(sessionType);
  const _releaseToday = _learnedRelease(_learned);
  const _learnedUsed = new Set();   // each learned move is placed once, across top-up calls too

  // P19. Decided once per session (first section to ask), used by every
  // section: which mastered moves "mostly the same" lets go of today.
  let _familiarRelease;
  let _familiarLatest;

  function selectFromCategories(categories, section, count, alreadyChosen) {
    const chosen = alreadyChosen || new Set();
    const prefs  = store.get("exercisePreferences") || {};
    let candidates = _filterCandidates(categories, section, equipSet, conditionSet, type.sectionRules?.[section])
      .filter(ex => !chosen.has(ex.id));
    // W3-14. Warm-up and cool-down moves that fit their share of the time
    // (a fifth, 15%; at least two minutes), when enough of them do: a
    // five-minute march is half of a ten-minute session.
    if (section === "warmup" || section === "cooldown") {
      const cap = Math.max(2, Number(durationMins) * (section === "warmup" ? 0.2 : 0.15));
      const fit = candidates.filter(e => _exerciseMins(section === "main" ? withDefaultDose(e) : e) <= cap);
      if (fit.length >= Math.max(1, count)) candidates = fit;
    }

    // Prioritise variety across categories — one from each category first
    const selected = [];
    const usedCategories = new Set();

    // PULSE-RAISER RESERVED SLOT (PT-19). The warm-up's first slot belongs
    // to cardio-warmup unless pulseRaiserDecision() names a reason it
    // should not. Reserved rather than reordered: reordering the category
    // array would only change which category gets dropped when slots run
    // out, and the point is that this one never should. Same shape as the
    // existing warmup floor -- a rule, not a preference.
    // W3-12. With a learned warm-up, its own opening is replayed below.
    if (section === "warmup" && pulseRaiser.include && count > 0 && !(_learned && _learned.warmup.length)) {
      // Must respect `chosen` like every other pick. Found by regression
      // after the duplicate fix: the reserved slot ran before the guard
      // was consulted, so the same machine warm-up could be selected
      // twice within one warm-up section.
      const cardio = candidates.filter(e => e.category === "cardio-warmup" && !chosen.has(e.id));
      if (cardio.length > 0) {
        // Prefer a machine when the person has one. Found in testing: the
        // reserved slot picked at random, so a gym user with a treadmill,
        // a bike and a cross trainer ticked was being handed jumping jacks
        // -- which is exactly the complaint that started this. Bodyweight
        // is right at home and wrong standing next to a cross trainer.
        // Falls back to bodyweight whenever no machine is available.
        const machine = cardio.filter(e => (e.equipment || []).length > 0);
        let pulsePool = machine.length > 0 ? machine : cardio;

        // CAP-6 (C3), 13 Aug 2026. This reserved slot picked at random
        // from its own pool and never consulted a single one of the
        // preference rules in pickFrom() below -- not 'less', not
        // adapted content, not continuity. It is why persona 2.15 kept
        // opening sessions with Seated Arm Cycling even after the
        // adaptive de-prioritisation went in: 16 non-adaptive
        // cardio-warmup options existed and this path could not see them.
        //
        // The local `const pickFrom` also SHADOWED the function of the
        // same name, so the bypass was invisible at the call site and
        // read as though it were using it. Renamed to pulsePool.
        //
        // Logged, not fixed here: 'less' preferences are still ignored
        // by this slot. Same root cause, wider blast radius than C3's
        // file scope -- see the master schedule.
        if (_capabilityUnrestricted()) {
          const notAdapted = pulsePool.filter(e => e.adaptive !== true);
          if (notAdapted.length > 0) pulsePool = notAdapted;
          // W7-2: and standing, for someone who does not need a chair.
          const standing = pulsePool.filter(e => e.position !== "seated");
          if (standing.length > 0) pulsePool = standing;
        }

        // SEL-1, 13 Aug 2026. Logged when CAP-6 shipped, fixed here.
        // This slot ignored 'less' preferences entirely, so somebody
        // could tell the coach "not a fan of this" and keep receiving it
        // as the first thing in every session -- the single most
        // prominent position in the whole workout. Telling the coach
        // something and watching nothing change is worse than never
        // being asked.
        const pulseNotLess = pulsePool.filter(
          e => prefs[e.id]?.preference !== "less");
        if (pulseNotLess.length > 0) pulsePool = pulseNotLess;

        // And cross-discipline fit, for the same reason it applies in
        // pickFrom: a yoga pose is a strange way to open a barbell
        // session.
        // GYM_SESSION_TYPES.has(sessionType) inline rather than the
        // `wantsGymDiscipline` local: that local is declared ~120 lines
        // below, and this slot runs first. The temporal-dead-zone error
        // it caused was invisible in review and immediate at runtime.
        if (GYM_SESSION_TYPES.has(sessionType)) {
          const onDiscipline = pulsePool.filter(e => !_offDisciplineForGym(e));
          if (onDiscipline.length > 0) pulsePool = onDiscipline;
        }

        // P19. "Mostly the same" opens as last time did: the pulse-raiser
        // done most recently, if it is still in reach. Read directly --
        // `variety` and isAnchor() are declared below this slot.
        if ((store.get("sessionVariety") || "balanced") === "familiar") {
          const recent = pulsePool.filter(e => {
            const q = store.exerciseStats(e.id);
            return q.seen && q.daysSince !== null && q.daysSince <= 21 && (!q.section || q.section === "warmup");
          });
          if (recent.length > 0) {
            const latest = recent.reduce((m, e) => (store.exerciseStats(e.id).last || "") > m ? store.exerciseStats(e.id).last : m, "");
            pulsePool = recent.filter(e => store.exerciseStats(e.id).last === latest);
          }
        }

        const chosenPulse = pulsePool[Math.floor(Math.random() * pulsePool.length)];
        selected.push(chosenPulse);
        chosen.add(chosenPulse.id);
        usedCategories.add("cardio-warmup");
      }
    }

    // CON-8 — EQUIPMENT PREFERENCE, NOT JUST PERMISSION.
    //
    // Until now equipment was only ever a permission check: an exercise
    // needing a barbell was allowed if you had one, and an exercise needing
    // nothing was allowed always. Nothing ever PREFERRED the barbell when
    // the person was standing next to it. Because bodyweight is the large
    // majority of the database, random selection handed a gym user a
    // session they could have done in their living room -- which is exactly
    // what Graeme reported, twice.
    //
    // When the person has meaningful equipment available, equipment-using
    // exercises are picked first within each category. The bodyweight
    // fallback is untouched: if a category has no equipment option, or the
    // person has no kit, behaviour is identical to before.
    //
    // Deliberately a preference and not a rule. A gym session that refused
    // to include a press-up or a plank because they need no equipment would
    // be worse, not better.
    const preferEquipment = equipSet.size > 2;

    // ── CONT-1: CONTINUITY ────────────────────────────────────────────────
    //
    // Selection used to be Math.random() over the candidate pool, every
    // session, from 497 exercises. A person doing a goblet squat on Monday
    // would very likely not meet it again for weeks.
    //
    // That is what an app does when it has nothing else to offer, and it
    // breaks three things at once. There is no progressive overload,
    // because you cannot get stronger at an exercise you meet once. There
    // is no skill acquisition, because you cannot correct a fault you never
    // repeat -- which made the entire watchOut library decorative. And
    // there is no familiarity, which matters most for exactly the people
    // this product is for: the person who is nervous about the gym needs to
    // recognise the session, and constant novelty is exciting only for the
    // already-confident.
    //
    // A coach does the opposite of variety. They give you the same four
    // movements for several weeks and change what you do with them.
    //
    // So: within a category, an exercise the person has met before and
    // recently is strongly preferred. Three deliberate limits stop that
    // becoming a rut:
    //
    //   RECENCY   Familiarity decays. Past CONTINUITY_WINDOW_DAYS an
    //             exercise is no longer an anchor, so a long absence
    //             produces a fresh start rather than resurrecting a
    //             programme from months ago.
    //
    //   MASTERY   Past MASTERY_THRESHOLD completions an exercise stops
    //             being preferred, mirroring a coach rotating a lift out
    //             after a block rather than running it forever.
    //
    //   NOVELTY   A fixed share of slots ignore history entirely, so the
    //             database does not collapse to the handful of exercises
    //             that happened to be picked in week one.
    const CONTINUITY_WINDOW_DAYS = 21;
    const MASTERY_THRESHOLD      = 8;

    // CONT-2 -- the person's own answer, never inferred from behaviour.
    // W2-6, 14 Aug 2026: familiar 0.10 -> 0.05, alongside SECTION_SCALE
    // below. Measured over 96 session-to-session transitions per setting,
    // 12 independent runs: mean overlap with the previous session went
    // 40% -> 62% for 'familiar', with 'balanced' and 'varied' unmoved at
    // 30% and 16%. The floor still dips on individual transitions, which
    // is inherent to a probabilistic pick and is not worth tuning away --
    // driving it higher starts producing identical sessions, which is a
    // different failure and a worse one.
    const VARIETY_NOVELTY = { familiar: 0.05, balanced: 0.25, varied: 0.55 };
    const variety = store.get("sessionVariety") || "balanced";
    const baseNovelty = VARIETY_NOVELTY[variety] ?? VARIETY_NOVELTY.balanced;

    // SLOT-WEIGHTED ANCHORING (persona trace 2.15).
    //
    // CONT-1 anchored every slot equally, and the result was exactly
    // backwards. Traced over eight weeks of gym training, her top eight
    // most-repeated exercises were three cardio warm-ups and five
    // accessories -- not one barbell lift. Her nine barbell lifts
    // averaged 2.7 exposures in eight weeks, nowhere near enough to
    // progress on anything.
    //
    // The cause is pool depth, not intent: warm-up categories are thin so
    // they repeat, main-lift categories are deep (32 hinge, 21 squat) so
    // they rotate. Uniform anchoring therefore anchors the thing that
    // does not matter and rotates the thing that does.
    //
    // A coach does the opposite. Your squat and your press stay for six
    // weeks; nobody needs to master a hip flexor stretch. So the main
    // section anchors hard and warm-ups and cool-downs rotate freely.
    const SECTION_NOVELTY = { warmup: 0.55, main: 0.0, cooldown: 0.55 };

    // ── W2-6 (14 Aug 2026, persona trace Wave 2) ─────────────────────
    //
    // The section weighting above was a FLAT addition, so it overrode the
    // person's own answer in exactly the section they notice first.
    // Persona 2.14 -- autistic, predictability-seeking -- chose "something
    // like last time" nine sessions running and got a mean 40% overlap
    // with a range of 11-70%. Traced: main anchored at 90% repeat while
    // his warm-up changed almost every session.
    //
    // That is backwards for him and it is the opposite of 2.15's problem.
    // For a lifter the main lift is the thing to hold; for him the OPENING
    // is, because the first two minutes are what tell his nervous system
    // what kind of thing this is going to be. And the variance is worse
    // than the mean: for somebody whose whole ask is the removal of
    // surprise, an unpredictable AMOUNT of surprise is the surprise.
    //
    // So the section weighting now scales with what the person asked for
    // rather than being added on top of it. 'familiar' keeps roughly a
    // third of the section rotation; 'balanced' and 'varied' are
    // unchanged, so 2.15's slot anchoring and 2.13's novelty are both
    // untouched -- she chose neither of those settings.
    // P19, 29 Sep 2026: familiar 0.15 -> 0. "Mostly the same" measured the
    // warm-up as last time's in 0 of 72 transitions; the opening is what
    // persona 2.14 notices first.
    const SECTION_SCALE = { familiar: 0, balanced: 1.0, varied: 1.0 };
    const sectionScale = SECTION_SCALE[variety] ?? 1.0;
    // P19. "Mostly the same" opens exactly as last time: no novel slot in
    // the warm-up. Warm-ups still rotate, gradually, through mastery.
    const noveltyRate = (variety === "familiar" && section === "warmup") ? 0 : Math.min(
      1,
      baseNovelty + (SECTION_NOVELTY[section] ?? 0) * sectionScale
    );

    // ── FIX-1 (C4-1), 13 Aug 2026: discipline fit ────────────────────
    // Persona 2.15 -- barbell, rack, four gym sessions a week -- was
    // served Tree Pose and Half Moon Pose in a Lower Body session, and
    // Tree Pose again in Core. They arrive legitimately: both are
    // movementPattern 'yoga-pose' with balance in affectsAreas, so
    // `balance-work` matches them, and nothing has ever read the
    // pattern to ask whether a yoga pose belongs in a barbell session.
    //
    // The markers already exist and were simply never used --
    // 'yoga-pose' and 'pilates-move' are distinct patterns in the
    // database. Same finding shape as C2 and C3: the data was right and
    // nothing read it.
    //
    // Preference, not exclusion, for the third time in this file and
    // for the same reason: the Yoga & Pilates door must keep working,
    // thin categories must not starve, and somebody whose only balance
    // option IS a yoga pose should still get one.
    // Declared at module scope (see CROSS_DISCIPLINE above): the
    // reserved cardio-warmup slot runs BEFORE this point and needs them
    // too. Declaring them here threw "Cannot access before
    // initialization" the moment SEL-1 used them -- caught by building a
    // session, not by reading the file.
    const wantsGymDiscipline = GYM_SESSION_TYPES.has(sessionType);

    // P19. "Mostly the same": mastery rotates at most TWO moves out per
    // session -- the two done most often among last time's -- instead of
    // every move that reached the threshold together (measured: a 10%
    // session after a run of 90% ones). A mastered move that was not in
    // last time's session has already rotated out and stays out.
    if (_familiarRelease === undefined) {
      _familiarRelease = null;
      if (variety === "familiar") {
        const h = store.get("exerciseHistory") || {};
        const latest = Object.values(h).reduce((m, v) => (v.last || "") > m ? v.last : m, "");
        _familiarLatest = latest;
        _familiarRelease = new Set(Object.entries(h)
          .filter(([, v]) => (v.n || 0) >= MASTERY_THRESHOLD && v.last === latest)
          .sort((a, b) => (b[1].n || 0) - (a[1].n || 0) || String(a[1].first).localeCompare(String(b[1].first)) || a[0].localeCompare(b[0]))
          .slice(0, 2).map(([id]) => id));
      }
    }
    const _mastered = (ex, s) => {
      if (s.n < MASTERY_THRESHOLD) return false;
      if (variety !== "familiar") return true;
      return s.last !== _familiarLatest || _familiarRelease.has(ex.id);
    };

    function isAnchor(ex) {
      const s = store.exerciseStats(ex.id);
      if (!s.seen) return false;
      if (_mastered(ex, s)) return false;
      if (s.daysSince !== null && s.daysSince > CONTINUITY_WINDOW_DAYS) return false;
      return true;
    }

    function pickFrom(pool) {
      if (pool.length === 0) return null;

      // ── DEDUPE-1, 13 Aug 2026: no two exercises with the same NAME ──
      //
      // `chosen` is a Set of IDS, so nothing stopped both members of a
      // same-named pair being selected into one session. Somebody could
      // read "Burpee" twice on one screen and reasonably conclude the
      // app was broken.
      //
      // The fourteen duplicate names in the database were cleaned the
      // same day, so this guards nothing today. It stays because the
      // fault was never the specific pairs -- it was that identity was
      // checked by id when the person reads the name. A future import,
      // or a legitimate pair kept apart on purpose (Pigeon Pose and
      // Pigeon Pose — Yoga are deliberately two entries), brings it back.
      //
      // Same shape as the 11 Aug fix for duplicate OBJECTS, which
      // `matched.push({ ...ex })` created by spreading one entry into
      // several per-category copies. That one was invisible to an
      // identity check; this one is invisible to an id check.
      // P19: the whole session so far, not only this section.
      const usedNames = new Set([...selected.map(e => e.name),
        ...[...chosen].map(id => (EXERCISES.find(x => x.id === id) || {}).name).filter(Boolean)]);
      // P19. Nor a move beside its own suffixed twin: "Clamshell" and
      // "Clamshell — Glute Activation" are one movement to the person.
      // Two suffixed variants (Leg Swing — Lateral / — Forward and Back)
      // are different movements and stay allowed.
      const _plain = n => String(n).toLowerCase().trim();
      const _stem  = n => _plain(n).split(/\s+[—–-]\s+/)[0].trim();
      const usedPlain = new Set([...usedNames].map(_plain));
      const usedStems = new Set([...usedNames].map(_stem));
      const distinct = pool.filter(e => !usedNames.has(e.name) &&
        !usedPlain.has(_stem(e.name)) && !usedStems.has(_plain(e.name)));
      if (distinct.length > 0) pool = distinct;

      // P19. A move the person has done keeps its section: a warm-up
      // stretch is not tomorrow's cool-down with a different dose.
      // Preference, never emptying the pool.
      const inSection = pool.filter(e => { const q = store.exerciseStats(e.id).section; return !q || q === section; });
      if (inSection.length > 0) pool = inSection;

      // Equipment preference (CON-8) decides WHICH pool we choose from,
      // continuity decides which member of it.
      //
      // MIN_CHOICE found by simulation, not assumed: with a hard
      // equipment filter, a category holding a single equipment-using
      // exercise handed the same one every single session -- one
      // exercise appeared in 24 of 24 sessions across a simulated eight
      // weeks. Preference had quietly become compulsion. When the
      // equipment-using pool is too thin to offer real choice, the
      // bodyweight options come back in, which is also what a coach
      // would do rather than repeat one movement forever.
      const MIN_CHOICE = 3;
      let candidates = pool;
      if (preferEquipment) {
        const withKit = pool.filter(e => (e.equipment || []).length > 0);
        if (withKit.length >= MIN_CHOICE) candidates = withKit;
        // SMOOTH-P2b GYM-KIT. A band is "equipment" to CON-8, so a full
        // gym built band rows beside an unused rack. In a strength
        // session's main block, weights and machines lead when there are
        // enough of them to still be a choice. Preferred, not compulsory:
        // about one pick in seven still comes from the wider pool, so a
        // band face pull can turn up at a gym (spec 4.3: "bands remain
        // possible") -- the MIN_CHOICE lesson again, a preference that
        // never yields becomes a rule.
        //
        // NOT ON A GENTLE DAY. Narrowing to loaded moves narrows away the
        // low-energy ones, so ENERGY-1's preference had nothing to choose
        // from: verify-energy1 2b measured a low day asking MORE energy
        // than an ordinary one in 7 of 16 runs after v544. A gentle day
        // keeps ENERGY-1's pool.
        if (section === "main" && GYM_SESSION_TYPES.has(sessionType) &&
            _sessionIntensity() !== "low" && Math.random() < GYM_KIT_PREFERENCE) {
          const withLoad = pool.filter(_usesLoad);
          if (withLoad.length >= MIN_CHOICE) candidates = withLoad;
        }
      }

      // Mastery escape: if every candidate here is past the ceiling and
      // wider options exist, widen rather than repeat something the
      // person has already worked through.
      if (candidates !== pool && candidates.every(e => store.exerciseStats(e.id).n >= MASTERY_THRESHOLD)) {
        candidates = pool;
      }

      // ── W2-7 (14 Aug 2026) ───────────────────────────────────────────
      //
      // CORRECTION to my own Wave 2 finding. I reported that
      // session-builder never read exercisePreferences. It did — this
      // rule, right here, has read 'less' since it was written. What it
      // never read was 'avoid', which is handled in _filterCandidates()
      // now. Reading the grep and not the code is exactly the mistake
      // this project keeps paying for.
      //
      // The rule as written was "never chosen while something else
      // exists", and in a pool of fifty that means never. Measured: an
      // exercise served 24 times in 60 sessions dropped to 0 — identical
      // to an avoided one. So a deliberately two-level signal had
      // collapsed to one level, and the gentler option was doing the
      // harsher thing.
      //
      // "Offer this less often" is not "never offer this". Now
      // probabilistic: LESS_SUPPRESSION is the share of picks that step
      // past a 'less' item, so it stays in rotation at roughly a fifth of
      // its previous rate. Somebody who wanted it gone had the other
      // button, and that button now works.
      const LESS_SUPPRESSION = 0.8;
      if (Math.random() < LESS_SUPPRESSION) {
        const notLess = candidates.filter(e => prefs[e.id]?.preference !== "less");
        if (notLess.length > 0) candidates = notLess;
      }

      // ── FEED-1 READER, 13 Sep 2026 ──────────────────────────────────
      // "That was too hard", twice in the last five, offers the exercise
      // less often. It is NEVER dropped: same probabilistic shape as
      // 'less' above, and for the same reason -- somebody who wants it
      // gone has the other button. A trainer does not stop giving you side
      // planks because one was hard; she keeps your knee down for a while,
      // which is what exercise-card.js now does with the same signal.
      //
      // FEED-READER proved on 12 Sep that this button reached no live
      // decision at all: its only reader sat behind workoutGenerator.js,
      // which nothing has called since TWO-ENGINE.
      if (Math.random() < LESS_SUPPRESSION) {
        const notHard = candidates.filter(e => !tooHardRecently(e.id));
        if (notHard.length > 0) candidates = notHard;
      }

      // ── ENERGY-1, 13 Sep 2026 ───────────────────────────────────────
      // On a low-energy day, prefer the movements that ask less.
      //
      // NOT a difficulty ceiling, which was the obvious move and the wrong
      // one: difficultyLevel mostly measures coordination and technique,
      // so a difficulty-5 movement can be easy work done precisely, and
      // capping it on a tired day filters the wrong axis. energyRequired
      // is the field that means what this wants.
      //
      // A preference, not a filter -- it drops to the lower half of what
      // is actually available rather than to an absolute number, so a
      // section can never be emptied by it. PROPOSAL-3 already shortened
      // the working part; this is about which movements fill what is left.
      // v90 SHORT-BARBELL. A heavy barbell lift carries its warm-up sets
      // (v88, three minutes), and in fifteen minutes or less that does not
      // fit: a 10-minute plan came to 13 to 16. A preference, not a
      // filter -- the lift comes back when nothing else fits the slot.
      if (section === "main" && Number(durationMins) <= SHORT_BARBELL_MINS) {
        const noWarmupSets = candidates.filter(e => !_isHeavyBarbell(e));
        if (noWarmupSets.length > 0) candidates = noWarmupSets;
      }

      if (_sessionIntensity() === "low") {
        const levels = candidates.map(e => e.energyRequired || 0).sort((a, b) => a - b);
        const median = levels[Math.floor(levels.length / 2)];
        const easier = candidates.filter(e => (e.energyRequired || 0) <= median);
        if (easier.length > 0) candidates = easier;
      }

      // ── CAP-6 (C3), 13 Aug 2026 ──────────────────────────────────────
      // Adapted content is de-prioritised for somebody who does not need
      // it. Same shape as the 'less' rule directly above, deliberately:
      // available when a category has nothing else, never chosen while
      // something else exists.
      //
      // THE GENERAL LESSON, because this is a class of bug and not one
      // instance. The capability screen answers "what CAN this person
      // do?" and every gate built on it subtracts. Nothing ever asked
      // "what does this person NEED?" -- so an engine that only
      // subtracts hands adapted work to everybody able to perform it.
      // Seated arm cycling is not unsafe for a powerlifter. It is
      // simply not for her, and receiving it nine times in three weeks
      // is how somebody decides the app has not understood them.
      //
      // Traced 13 Aug, persona 2.15 (capability all yes, full rack,
      // four sessions a week): Seated Arm Cycling x9, Seated Shoulder
      // Rolls x6, Seated Punches x5 -- against Barbell Bench Press x5.
      // Three of her last four sessions opened with shoulder rolls.
      //
      // EXCLUSION WOULD BE WRONG. A hard filter starves thin categories
      // and would break the warm-up floor the CAP-4 work established.
      // This is the same correction CON-8 made for equipment, in the
      // opposite direction: a preference in selection, not a permission.
      //
      // Only applies when the capability screen was actually ANSWERED
      // and cleared. Somebody who was never asked, or who reported any
      // limitation, keeps the adapted pool at full weight -- silence is
      // never read as capability.
      if (_capabilityUnrestricted()) {
        const notAdapted = candidates.filter(e => e.adaptive !== true);
        if (notAdapted.length > 0) candidates = notAdapted;
        // W7-2 (Wave 7, 24 Nov 2026). A warm-up for someone with no limits
        // prefers standing moves: seated versions exist for people who
        // need a chair, and an active lifter was opening on Seated
        // Punches. A preference, not a rule (a slot with only seated
        // options still fills). Warm-up only: a seated cable row or leg
        // curl in the main part is the right move.
        if (section === "warmup") {
          const standing = candidates.filter(e => e.position !== "seated");
          if (standing.length > 0) candidates = standing;
        }
      }

      // FIX-1. Yoga and Pilates movements sort behind everything else in
      // a gym-shaped session. They remain reachable when nothing else
      // fits the slot.
      if (wantsGymDiscipline) {
        const onDiscipline = candidates.filter(e => !_offDisciplineForGym(e));
        if (onDiscipline.length > 0) candidates = onDiscipline;
      }

      // Intent tilt, applied before continuity so that a maintenance user
      // builds familiarity WITH the capacities that matter to them rather
      // than around them.
      if ((store.get("trainingIntent") || "improve") !== "improve" && section === "main") {
        const priority = candidates.filter(intentPriority);
        if (priority.length >= 2) candidates = priority;
      }

      // PATH-LIKES BEGIN. STAGE PATH P-3 (blueprint E3). Liked movements first when they
      // fit this slot (type, place and sore rules have already filtered
      // the pool), at most two a session, not when done in either of the
      // last two sessions. Placed after every safety and suitability rule
      // above and before continuity, so a like outranks familiarity and
      // nothing else.
      if (_hasLikes) {
        const likedSoFar = [...chosen, ...selected.map(e => e.id)].filter(id => _liked[id]).length;
        const loved = applyPrefs(candidates, { liked: _liked, recent: _recent, likedSoFar });
        if (loved !== candidates) return loved[Math.floor(Math.random() * loved.length)];
      }
      // PATH-LIKES END

      if (Math.random() >= noveltyRate) {
        const anchors = candidates.filter(isAnchor);
        // P19. "Mostly the same": last time's moves first.
        if (anchors.length > 0 && variety === "familiar") {
          const lastOf = e => store.exerciseStats(e.id).last || "";
          const latest = anchors.reduce((m, e) => lastOf(e) > m ? lastOf(e) : m, "");
          const recent = anchors.filter(e => lastOf(e) === latest);
          return recent[Math.floor(Math.random() * recent.length)];
        }
        if (anchors.length > 0) {
          // Among anchors, prefer the one met least often, so a person
          // building familiarity across several movements does not get
          // stuck repeating whichever one came up first.
          const fewest = Math.min(...anchors.map(e => store.exerciseStats(e.id).n));
          const tier = anchors.filter(e => store.exerciseStats(e.id).n === fewest);
          return tier[Math.floor(Math.random() * tier.length)];
        }
      }

      // No anchor available, or this slot is deliberately novel: prefer
      // something never met before over something met and dropped.
      const unseen = candidates.filter(e => !store.exerciseStats(e.id).seen);
      let from = unseen.length > 0 ? unseen : candidates;

      // ── FIX-2 (C4-3), 13 Aug 2026: the opening pick ─────────────────
      // The anchor mechanism is NOT the problem here and was nearly
      // rebuilt on that mistaken reading. SECTION_NOVELTY.main is 0.0,
      // so once a main lift is chosen it holds -- which is exactly
      // right, and it worked: persona 2.15 kept Paused Goblet Squat for
      // three weeks straight.
      //
      // The fault is one line earlier. Her FIRST session picked at
      // uniform random from everything unseen, so a goblet squat and a
      // barbell front squat were equally likely -- and continuity then
      // faithfully preserved the coin toss for three weeks. She has a
      // barbell, a rack, and a goal of getting stronger, and never met
      // a barbell squat once.
      //
      // So: on a first-ever main-slot pick, for somebody whose goal is
      // strength, prefer the option that can actually be loaded and
      // that they own the kit for. Deliberately narrow --
      //   main section only (warm-ups should stay varied),
      //   strength goals only (nobody else asked to add weight),
      //   equipment they have declared,
      //   and only when a real choice exists.
      // Everything after this point is untouched, because everything
      // after this point was already correct.
      if (section === "main" && unseen.length > 0) {
        const goals = store.get("goals") || [];
        const wantsLoad = goals.includes("get-stronger") || goals.includes("build-muscle");
        if (wantsLoad) {
          const loadable = from.filter(e =>
            (e.equipment || []).length > 0 &&
            (e.equipment || []).every(eq => equipSet.has(eq)));
          if (loadable.length > 0) {
            // Heaviest-capable first: a barbell squat over a goblet
            // squat, by difficulty as the available proxy for load.
            const top = Math.max(...loadable.map(e => e.difficultyLevel || 1));
            const heaviest = loadable.filter(e => (e.difficultyLevel || 1) === top);
            // W5-22. For a main lift (squat, hinge, push, pull, lunge) the
            // heaviest. For an accessory (a carry, a throw, balance work)
            // the two heaviest tiers, so the same one does not come every
            // session (2.15: the same four accessories in 40 of 40).
            const lift = heaviest.every(e => _HEAVY_PATTERNS.has(e.movementPattern));
            from = lift ? heaviest
              : loadable.filter(e => (e.difficultyLevel || 1) >= top - 1);
          }
        }
      }

      return from[Math.floor(Math.random() * from.length)];
    }

    // W3-12. "Mostly the same": the learned session's moves, in its order.
    // Each still passes every filter (it must be in `candidates`); one
    // that no longer does, or the one changing today, is replaced in its
    // own place, from its own category where possible.
    if (_learned && _learned[section] && _learned[section].length) {
      const byId = new Map();
      for (const c of candidates) if (!byId.has(c.id)) byId.set(c.id, c);
      // The whole learned section, not today's slot count: the session
      // learned already fitted its time. A lighter day keeps today's
      // (smaller) count, so it is the learned moves, fewer, in order.
      const want = (section === "main" && _sessionIntensity() === "low") ? count
                 : Math.max(count, _learned[section].length);
      const slots = [];
      for (const id of _learned[section]) {
        if (selected.length + slots.length >= want) break;
        if (_learnedUsed.has(id)) continue;
        _learnedUsed.add(id);
        if (id !== _releaseToday && chosen.has(id)) continue;
        if (id !== _releaseToday && byId.has(id)) { slots.push(byId.get(id)); chosen.add(id); }
        else slots.push({ _gap: true, was: id, category: byId.get(id)?.category || (EXERCISES.find(x => x.id === id) || {}).category });
      }
      for (let i = 0; i < slots.length; i++) {
        if (!slots[i]._gap) continue;
        const pool = candidates.filter(c => !chosen.has(c.id) && c.id !== slots[i].was);
        const same = pool.filter(c => c.category === slots[i].category);
        // No longer than the move it replaces, so fitting the time does
        // not then take a second move out.
        const mins = e => _exerciseMins(section === "main" ? withDefaultDose(e) : e);
        const wasEx = EXERCISES.find(x => x.id === slots[i].was);
        const limit = wasEx ? mins(wasEx) : Infinity;
        const fitsSame = same.filter(c => mins(c) <= limit);
        const fitsAny  = pool.filter(c => mins(c) <= limit);
        // Nothing that fits: the move changing today stays (no change is
        // better than a longer one, which the time step would answer by
        // dropping another); a move no longer allowed is left out.
        const pick = pickFrom(fitsSame.length ? fitsSame : fitsAny)
                  || (slots[i].was === _releaseToday ? byId.get(slots[i].was) || null : null);
        if (pick) chosen.add(pick.id);
        slots[i] = pick || null;
      }
      for (const x of slots) if (x) { selected.push(x); usedCategories.add(x.category); }
      // The move changing today stays out of the rest of the session,
      // top-up too -- once its own place has been dealt with.
      if (_releaseToday && _learned[section].includes(_releaseToday) && !selected.some(x => x.id === _releaseToday)) chosen.add(_releaseToday);
      // The learned section stands as it is (it already fitted its time;
      // the top-up adds only if today is genuinely short). Only when most
      // of it is no longer allowed does the usual selection fill in.
      if (selected.length >= Math.min(count, Math.ceil(_learned[section].length / 2))) return selected.slice(0, want);
    }

    // ARC-3. Same policy, same order of operations as poolFor(). The two
    // paths must agree: one honouring zones while the other ignored them
    // is worse than neither doing so, because it is invisible.
    if (section === "main") {
      const matcher = zoneMatcher(store.get("sessionZoneFocus"));
      const focused = fillFocusedSlots({
        candidates, categories,
        budget:  focusBudget(count),
        matcher,
        taken:   chosen,
        pick:    pickFrom,   // weighted by preferences and continuity, unlike poolFor
      });
      for (const ex of focused) {
        selected.push(ex);
        chosen.add(ex.id);
        usedCategories.add(ex.category);
      }
    }

    // Second pass: one from each category, for breadth
    for (const cat of categories) {
      if (selected.length >= count) break;
      const fromCat = candidates.filter(e => e.category === cat && !selected.includes(e));
      const pick = pickFrom(fromCat.filter(e => !chosen.has(e.id)));
      if (pick) {
        selected.push(pick);
        chosen.add(pick.id);
        usedCategories.add(cat);
      }
    }

    // Second pass: fill remaining slots.
    //
    // RAT-1 (11 Aug 2026, found in the 8-week persona trace). A
    // 76-year-old's Mobility session opened with FIVE breathing practices
    // in a row -- Extended Exhale, Standing Spinal Wave, Pranayama,
    // Three-Part Breath, Alternate Nostril. Not a session, a queue.
    //
    // Cause: Mobility declares two warm-up categories for up to five
    // slots, and one of them ("breathing-warmup") holds 21 entries. The
    // first pass took one per category, then the fill loop drained the
    // deepest category for everything left.
    //
    // A category may now supply at most a third of a section, rounded up,
    // and always at least two. Deep categories no longer crowd out
    // shallow ones simply for being deep, and the constraint relaxes
    // rather than starving a section when there is genuinely nothing
    // else -- a short session is better than a monotonous one, but an
    // empty one is worse than both.
    const maxPerCategory = Math.max(2, Math.ceil(count / 3));
    const categoryCount = {};
    for (const e of selected) {
      categoryCount[e.category] = (categoryCount[e.category] || 0) + 1;
    }

    let remaining = candidates.filter(e => !chosen.has(e.id));
    while (selected.length < count && remaining.length > 0) {
      const under = remaining.filter(
        e => (categoryCount[e.category] || 0) < maxPerCategory
      );
      const pick = pickFrom(under.length > 0 ? under : remaining);
      if (!pick) break;
      selected.push(pick);
      chosen.add(pick.id);
      categoryCount[pick.category] = (categoryCount[pick.category] || 0) + 1;
      remaining = remaining.filter(e => e.id !== pick.id);
    }

    return selected.slice(0, count);
  }

  // Reduce main slot count to make room for prescribed exercises
  const prescribedCount = prescribed.length;
  const adjustedCounts  = {
    warmup:   counts.warmup,
    main:     Math.max(1, counts.main - prescribedCount),
    cooldown: counts.cooldown
  };

  // PERSONA TRACE FINDING (11 Aug 2026, persona 2.11). A session could
  // contain the same exercise twice -- "Standing Spinal Wave" appeared
  // twice in one traced session, and measurement put the rate at 12% of
  // all sessions.
  //
  // Cause, introduced by CON-6: _filterCandidates() tags each match with
  // the category it was selected FOR, via `matched.push({ ...ex, category,
  // section })`. That spread creates a NEW object per category, so an
  // exercise matching two categories (Warrior II matches both hip-mobility
  // and shoulder-mobility) produced two distinct objects, and the
  // `!selected.includes(e)` guard -- which compares object identity --
  // could not see they were the same exercise. The old private pool had
  // one object per entry, so identity comparison happened to work.
  //
  // alreadyChosen carries ids across all three sections, since a duplicate
  // between warmup and main is just as wrong as one within a section.
  const alreadyChosen = new Set(prescribed.map(p => p.exerciseId || p.id).filter(Boolean));

  const warmupExercises   = selectFromCategories(type.warmupCategories,   "warmup",   adjustedCounts.warmup,   alreadyChosen);
  // CHAP-1 step 4. The weekly focus leads the MAIN section's categories.
  //
  // selectFromCategories() takes one from each category in turn and
  // drops the tail when slots run out, so category ORDER decides what
  // actually gets a slot. Reordering is therefore a real preference --
  // and it is a reorder, never a filter, so nothing is starved.
  //
  // Main only. A weekly focus should not reshape somebody's warm-up or
  // cool-down; the warm-up floor and the reserved pulse-raiser slot are
  // rules, and a preference must not disturb a rule.
  const mainCategories    = focusOrderedCategories(type.mainCategories);

  // GYM-MIX-1. The feature block, if this type has one. Exactly one item,
  // exempt from the ten-minute rule, and it LEADS the main section: you
  // get on the machine, then you lift.
  //
  // It is claimed before the lifts so it cannot lose its slot to them, and
  // its id goes into alreadyChosen so nothing picks it twice.
  const featureExercises = _selectFeature(type, equipSet, conditionSet, alreadyChosen);

  // W3-18. The pool the shape draws on: this section's candidates, with
  // every filter the selection used (kit, capability, sore areas).
  const _mainPool = () => {
    const pool = _filterCandidates(mainCategories, "main", equipSet, conditionSet, type.sectionRules?.main)
      .filter(ex => !alreadyChosen.has(ex.id));
    // v90 SHORT-BARBELL, for the shape's swaps too.
    if (Number(durationMins) > SHORT_BARBELL_MINS) return pool;
    const light = pool.filter(e => !_isHeavyBarbell(e));
    return light.length ? light : pool;
  };
  const _picked = selectFromCategories(mainCategories, "main", adjustedCounts.main, alreadyChosen);
  // A replayed learned session carries its shape already; reshaping it
  // would change a second move (verify-learned-session 4a).
  if (!_learned) _shapeMain(_picked, type.id, _mainPool(), { balance: false });
  for (const ex of _picked) alreadyChosen.add(ex.id);
  const mainExercises     = [...prescribed, ...featureExercises, ..._picked]
                             .map(ex => withDefaultDose(ex));
  const cooldownExercises = selectFromCategories(type.cooldownCategories, "cooldown", adjustedCounts.cooldown, alreadyChosen);

  // If equipment mismatch is severe, add a coach note
  let equipNote = null;
  if (mainExercises.length < counts.main * 0.6) {
    equipNote = "With your equipment today I've built the best session I can. Some categories have limited options — focus on the movements you have.";
  }

  // PROPOSAL-3. P1: the coach never withholds what it can see. A session
  // quietly made smaller is the same fault as an exclusion applied
  // silently -- the person told us something and is owed the connection.
  // WORDING NOT YET APPROVED BY GRAEME. Voice is the product and coach
  // lines are his; this follows the pattern of equipNote and
  // prescribedNote, which are written in this file, but it should be read
  // before beta.
  // ENERGY-1, 13 Sep 2026. Rewritten, and shorter.
  //
  // The first version explained the machinery ("less of the working part")
  // and then argued with a thought the person may not have had ("not a
  // compromise"), which is a way of planting it. Graeme approved this
  // wording on 13 Sep; the previous line shipped unapproved and said so in
  // its own comment.
  // GENTLE-SIGNALS. One reason, one sentence. Replaces the separate
  // low-energy and burnout notes, which could otherwise both fire.
  const gentle = _gentleReason();
  const gentleNote = gentle ? GENTLE_LINES[gentle.id](gentle) : null;

  const prescribedNote = null;   // P0: nothing is "prescribed"

  // P9: the coach line is chosen below, from the finished list.

  // Calculate estimated duration
  // SMOOTH-P2b. A gentle day is "shorter than usual" (GENTLE_LINES), so
  // it is trimmed to three quarters of the time asked for, and never
  // topped up. Before the counts table interpolated, this happened by
  // accident at 40 and 50 minutes; now it is a rule.
  const trimTarget = _sessionIntensity() === "low" ? Math.round(durationMins * 0.75) : durationMins;
  _trimToDuration(warmupExercises, [], mainExercises, cooldownExercises, trimTarget);
  _topUpToDuration(warmupExercises, mainExercises, cooldownExercises, durationMins,
                   () => selectFromCategories(mainCategories, "main", 1, alreadyChosen),
                   () => selectFromCategories(type.cooldownCategories, "cooldown", 1, alreadyChosen));
  // W3-18. After the time step: explosive hinges after the strength one,
  // pushing and pulling in balance -- replacing in place, never adding.
  if (!_learned) _shapeMain(mainExercises, type.id, _mainPool().filter(ex => !mainExercises.some(m => m.id === ex.id)), { hinge: true, balance: true });
  // v85 STANDING-FLOOR (CAP-7). After every other step, so nothing undoes it.
  if (!_learned) _standingFloor(mainExercises, type.id, _mainPool().filter(ex => !mainExercises.some(m => m.id === ex.id)));
  // W6-11 (v88). Ordered by demand, after everything that adds or swaps.
  if (!_learned) _orderByDemand(mainExercises);
  // ROLE-1. See _withRole above. This is the coach route -- One to one,
  // quick build, the four doors -- and the one the screenshots came from.
  const allExercises = [
    ..._withRole(warmupExercises,   "warmup"),
    ..._withRole(mainExercises,     "main"),
    ..._withRole(cooldownExercises, "cooldown")
  ];

  // P6. The one sum -- exerciseSeconds(), the same the plan screen, the
  // trim and the player use -- and a label that says it. Was an inline
  // sum that multiplied `duration` by `sets` even where `duration` is the
  // whole exercise, widened to a ten-minute range: "66–76 mins" on a
  // 30-minute session.
  const estMins     = Math.max(1, Math.round(allExercises.reduce((n, ex) => n + exerciseSeconds(ex), 0) / 60));
  const durationStr = `About ${estMins} mins`;

  // PT-19 — when the pulse-raiser is deliberately left out for a reason the
  // person gave us (unwell, acute pain), say so. An exclusion applied
  // silently is exactly what Locked Principle P1 forbids: the coach never
  // withholds what it can see. The structural exemptions (cardio, mobility)
  // carry no reason and add nothing here, correctly.
  // P9. Chosen from the finished list, so it can only name what is in it.
  const conditionNote = buildConditionNote(sessionType, allExercises);
  // W5-12. The lines say the minutes built (a low day trims to three
  // quarters, and some plans come out shorter): "30 minutes across the
  // whole body" sat over About 21.
  const coachLine = generateCoachLine(
    sessionType,
    estMins,
    allExercises,
    [conditionNote, gentleNote, equipNote, prescribedNote].filter(Boolean).join(" ") || null
  );
  const coachLineWithWarmupNote = pulseRaiser.reason
    ? `${coachLine} ${pulseRaiser.reason}`
    : coachLine;

  const session = {
    id:       `${sessionType}-${Date.now()}`,
    sessionType: type.id,
    title:    `${type.label}`,
    subtitle: `Built for you today — about ${estMins} mins`,
    duration: durationStr,
    coachLine: coachLineWithWarmupNote,
    // W4-9. The sore-area sentence on its own, for a screen that says the
    // request back instead of the coach line.
    conditionNote: conditionNote || null,
    exercises: allExercises,
    // W3-10. Which gentle reason, if any, shaped this plan.
    gentleReason: gentle ? gentle.id : null
  };

  // The coach explaining its own reasoning. Attached to the session so the
  // views render it rather than recompute it, and so it is captured with
  // the session it describes.
  session.rationale = buildRationale(session, { excludedReason: pulseRaiser.reason });

  // EMP-2. Did the coach VISIBLY adapt today? Recorded on the session
  // itself rather than as a new top-level store field: generatedSession
  // is already persisted, and this is a fact about one session, not a
  // standing property of the person.
  //
  // Empathy Transfer Stage 2 Prompt B is written for exactly this moment
  // -- "the coach adjusts based on what's actually going on for you, not
  // what should be going on, not what was planned" -- and until now the
  // condition could not be evaluated at all, because nothing recorded
  // that an adjustment had happened.
  //
  // Two triggers, both meaning the person could SEE the adaptation:
  //   1. Something was left out and explained (pulseRaiser.reason is the
  //      coach saying so in its own words).
  //   2. A condition was flagged at 4+ today, which constrains selection
  //      and makes progressionInvitation() speak to the sore area by
  //      name. 4 matches the threshold used there, not a new number.
  //
  // Deliberately NOT counting silent adaptation. A prompt about noticing
  // someone else should only follow a moment the person actually
  // witnessed, or it praises them for something invisible.
  const _adjPain = store.get("conditionPainScores") || {};
  const _adjFlagged = (store.get("conditions") || []).some(id => isSore(_adjPain[id]));
  session.rationale.adjusted = Boolean(pulseRaiser.reason) || _adjFlagged;

  // Store in store.js
  // QUICK-INPUTS, 06 Sep 2026. `inputs` is an OPTIONAL merge, for a
  // caller where the COACH chose the type rather than the person.
  //
  // Quick build is the case. chooseSessionType() consults the class you
  // are in, then what the arc says is thin, then what has not come up
  // lately -- and until now none of that reached the stored record, so
  // Quick build had the same empty `inputs` that TWO-ENGINE fixed on
  // the One to one route. FAULTLESS: every input the coach implies it
  // used, it demonstrably used.
  //
  // MERGED UNDER, not over. sessionType, durationMins and equipment are
  // what THIS function actually used, and a caller must not be able to
  // overwrite the record of that with something it merely intended.
  store.set("generatedSession", {
    session,
    builtAt: new Date().toISOString(),
    inputs:  { ...(inputs || {}), sessionType, durationMins, equipment: userEquipment }
  });

  return session;
}
