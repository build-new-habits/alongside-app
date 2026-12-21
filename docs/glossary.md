# Alongside: Move — Glossary
## 21 Dec 2026 v17

v17 - START-BACK (Graeme, 21 Dec). *Finish setting up your Plan*: the way back to *Start your Plan* when it was closed before it was finished.

v16 - N9 PHYSIO-WALK (Graeme, 16 Dec). A pasted plan's parts are **lists**, not days. *Start your Plan*: your physio's lists before *Plan your week*.

v15 - P-46 Free and first (Graeme, 24 Nov: *"no one needs a lecture or a sermon"*). Getting started's words, Free Home's ways in, Part of the Plan, the one-screen player, and decision 8: about 15 words before the first button.

v14 - P-45 the live link.

v13 - P-44 the physio link: Send a link to change, What your physio or trainer changed, Put back my old list, the edit page's words.

v12 - P-39 S6. Home's question on an in-between day; the twelve-week question. It's a hard day moves into Change today.

v11 - P-39 S5. Start your Plan, Close this list.

v10 - P-39 (Graeme, 23 Nov: *"Making My Move"*). Making my Move, Change what Alongside is for, a hard day, It's a hard day, Show my usual Home, Try it first.

v9 - P-25 (Graeme, 11 and 12 Nov: spec v3 §10.6). Help, How do I…?, Guide me through it, Did that work?, Not quite, Still stuck?.

v8 - P-34 (Graeme, 15 Nov). Decision 6: Home is what to do; how it is going is on Progress.

v7 - P-33 (Graeme, 15 Nov). Share your plan, Change what's in it, What works towards it.

v6 - P-32 (Graeme, 15 Nov). Stretch for stiffness: How does it feel today? and its four choices, Anywhere in particular?, It hurts, Put this on Home.

v5 - P-31 (Graeme, 14 Nov: "new words go in the glossary"). Little and often, On Home and its four choices, Change today and its five choices.

A-9 ONE-NAME (Stage AWARD). One name for each thing, across the app, the website and the policies. A screen, a page or a policy that names one of these uses the name in the **Use** column. Names in **Not** are retired or wrong for it; `tools/verify-one-name.mjs` fails if a retired one reaches a string in `js/`.

Taken from the words on every screen (`node tools/chromium-words.mjs`, 95 screens, both tiers, 12 Oct).

| Thing | Use | Not | Notes |
|---|---|---|---|
| The paid tier | **the Plan** | Premium, Pro, subscription (in the app) | Capital P. "Free" for the other tier |
| The list of moves the coach builds for today | **today's plan** | your plan, the session plan | "Your plan" reads as the tier on the Plan. Home's *Tell me what to do* line changes with A-1 |
| What someone does in one go | **session** | workout (on screen) | Breathing and quiet practices are **practices**; a guided group session is a **class** |
| Logging moves while you do them (capture) | **Make it up as I go** | I'll just log what I do, Freestyle | The Plan's. Freestyle remains the swimming stroke |
| Recording something already done | **Log what I did** | — | Library, both tiers. A different thing from Make it up as I go |
| The person's own exercise list (from a physio, a PT or anywhere) | **My exercises** | Prescribed, your own list | "Your own list" is its description on the Library tile, not a second name |
| Sessions the person saved to repeat | **Saved sessions** | Your own sessions, Keep this one (as the name) | Graeme, 13 Oct. The finish's button is **Keep to repeat**; the empty list says *Nothing kept yet*. "Your own sessions" stays only as Progress's name for the *kind* of session someone built themselves |
| The Plan's week | **Your week** | weekly plan, Plan my week | "Plan your week" is the action that opens it |
| Free's week | **Your week** | — | The older weekly plan, Free only since A-3 |
| Where the Plan is heading | **your arc** | programme, goal (for the arc) | *My programme* is the twelve-week programme, a separate thing |
| What hurts | **sore area** | condition, injury (as a label) | The scope statement and policies may say "medical condition" and "minor injuries" because that is their point |
| The three morning questions | **check-in** | check in (noun), checkin | "Check in" is the verb |
| The browsable list of everything | **Library** | — | *At home* / *At the gym* are its two places |
| Wellbeing tab | **Wellbeing** | Mind, mental health | *Something for the mind* is a door into it on Free. Stage PATH takes it off Plan Home |
| The Plan's four ways in by purpose (Stage PATH) | **Get stronger**, **Keep moving**, **Stretch**, **Move to feel better** | Tell me what to do, I know what I want, Make it up as I go (as Plan Home doors), rooms | Graeme, 27 Oct. Collectively *doors* in the code and these papers; on screen, *Or choose for yourself*. Store words: `stronger`, `moving`, `stretch`, `feel` |
| How someone feels, in Move to feel better | **Grounded**, **Calmer**, **Worn out**, **Wake up**, **Ready for sleep**, **Surprise me** | Energise | *Wake up*'s description says *feel energised*. Store words: `ground`, `calm`, `worn`, `wake`, `sleep` |
| The Plan's screen the first time the app opens each day | **first open of the day** | morning screen, splash | A name for papers and code; the screen itself is headed by its check-in |
| The coach's choice when somebody does not check in | **Just pick something for me** | Not sure today | A pill in the check-in, not a door |
| The suggestion at the top of Plan Home | **Today card** | — | Its list is **What I've adjusted for today** |
| A movement somebody loved | **Loved it** | Like, thumbs up, favourite | Stored as `likedMovements` |
| A movement somebody would rather have less of | **Less often** | Not a fan, skip (as a name) | One store record with Skip's: `exercisePreferences` `'less'` |
| A movement somebody never wants again | **Not again** | Never show me this | Decision 2, settled. Settings › How you like things says it and undoes it. One store record: `exercisePreferences` `'avoid'` |
| The Plan Home row of short lists from My exercises | **Little and often** | snack, routine (as its name) | P-31. "Snack" stays the word for the trend's 10-minute snack (P-20); a person's own list may be called anything |
| A named part of a plan pasted into Add a plan you already have (Coffee Snack, Session A) | **list** | day (for a part of a plan) | N9. *Here's what I read* says *56 exercises in 8 lists* and *Name for this list*. A day is a day of Your week, which holds one thing; a list done every day goes **On Home** |
| The choice on a list in My exercises | **On Home**: **Not on Home**, **Any time**, **Mornings**, **Evenings** | Pin, Show on Home | P-31. Store: `myExercisesOnHome` |
| The link under the Today card, and its screen | **Change today** | Edit today, Swap day | P-31. This week only; Your week stays as planned. Store: `weekChanges` |
| Change today's choices | **Do it another day**, **Catch up**, **Little and often instead**, **Rest today**, **Something else** | Swap or Move as choices | P-31. *Which day instead?* says per day "Swaps with …" or "Rest day · moves here". Home's line after a change has **Undo** |
| Stretch's question after the area | **How does it feel today?**: **Fine, just a stretch**, **A little stiff**, **Quite stiff**, **Very stiff** | Pain level, sore (as a choice) | P-32. A sore area never sets it (W5-14). Nothing stored |
| Stretch's finer spots | **Anywhere in particular?** | Target, focus area | P-32. A routine that works one says **Works your …** |
| The way out when it is pain, not stiffness | **It hurts** | Injured, treat | P-32. Goes to the check-in, never to a stretch |
| What the person says Alongside: Move is for, on good and hard days | **Making my Move** | Make it yours, Creating my Move, onboarding (on screen) | P-39. Step 1 of *Start your Plan*. Store: `myMove` |
| Going back into it | **Making my Move** (Settings › Your plan) | Change what Alongside is for (retired from Home, S6), Edit preferences, Customise | P-39. Also Help A3, and Home's twelve-week question |
| Home's question on an in-between day (mood Low) | **Keep today to what you chose for hard days?** **Yes** / **No, as planned** | Are you sure, Feeling down? | P-39 S6. Once a day at most; never decides for them |
| Home's question at each twelve weeks of an arc | **Still what you want Alongside for?** **Have a look** / **Yes, still right** | Review, Check-in, Reflect | P-39 S6. Once per twelve weeks |
| Sending your lists for a professional to change | **Send a link to change** (Share your plan) | Share with physio, Invite, Collaborate, Sync | P-44. Makes a link; the app sends nothing |
| The screen when their link comes back | **What your physio or trainer changed** | Review changes, Import, Merge | P-44. **Use all of it** / **Use the n ticked** / **Keep my list** |
| Changes coming straight back | **Send their changes straight to this phone**; a **live link** | Sync, Connect, Real-time, Collaborate | P-45. Switched off until the relay is set up. **Stop this live link** ends it |
| Home's question when they arrive | **Your physio or trainer sent changes to your exercises.** **Look at them** / **Later** | New message, Notification | P-45 |
| Undoing their changes | **Put back my old list** | Undo, Revert, Restore | P-44. 30 days, asked once |
| On the edit page, the professional's button | **Send back** | Submit, Save, Done | P-44. Makes the link to return |
| On the edit page, removing one | **Take it out** / **Put it back** | Delete, Remove | P-44 |
| What to do first on a new Plan, under Today on Home | **Start your Plan** | Getting started, Setup, Checklist, Onboarding | P-39 S5 (P-35 folded in). *Making my Move*, *Set what you're working towards*, *Add exercises from your physio or trainer*, *Plan your week* (N9: the week can only use lists that exist). Done ones ticked; never on a hard day. Closed before it is finished, Home keeps **Finish setting up your Plan**, which opens it again |
| Putting the list away | **Close this list** | Dismiss, Hide, Done | P-39 S5. The list does not come back. Making my Move, the arc and the week stay in Settings › Your plan; own exercises in My exercises |
| A day the check-in or the person says is hard | **a hard day** | bad day (for this), low day | P-39. *Bad* stays the sore-area word. In Change today: **It's a hard day** (S6; no longer a standing button on Home); its way out, on Home: **Show my usual Home** |
| A short taste of a purpose before choosing it | **Try it first** | Preview, demo | P-39. A figure and one coach line |
| The button on every screen that opens the guides | **Help** | — | P-25. The word with a line icon, never the icon alone. Both tiers; hidden while a session runs |
| The page of guides | **How do I…?** | — | P-25. *On this screen*, search, the groups, **Still stuck?** |
| A guide's main way: help over the live app | **Guide me through it** | Tutorial, walkthrough (on screen) | P-25. A ring on the real button and a box with the step; **Back a step**, **Stop the guide**, **Make this smaller**, **Carry on from here** |
| The question at the end of a guide | **Did that work?** | Was this helpful | P-25. **Yes, back to where I was**, or **Not quite** (a few likely answers, one level deep). Nothing is recorded |
| Help's last part | **Still stuck?** | Contact support | P-25. The email address with **Copy** (the app sends nothing), and the support lines |
| The finish's offer after an easier stretch | **Put this on Home** | Pin, Save to Home | P-32. Adds the routine to My exercises, On Home any time (P-31) |
| The Plan's page of the person's plan, for a physio or trainer | **Share your plan** (beside **Share your progress**) | Export, Download my plan, My plan PDF | P-33. Made on the phone; **Save as a file**, **Copy as text**; the choices are behind **Change what's in it** |
| The section linking the person's exercises to the arc | **What works towards it** | Recommended for you, Best for your arc | P-33. The arc's own rule; the person's own exercises only; never a suggestion |
| The first open, after the age and consent screens | **Getting started** (in docs; the screens just ask) | Onboarding (on screen), Setup | P-46 S2. Name, anything sore, where, then **Show me my session** or **Not now, take me Home**. About a minute |
| A question kept for later, asked once on Home | **asked later** (in docs) | Survey, Profile questions | P-46 S3. One a day at most; **Not now** is an answer. Activity, what you most want, how often |
| Free Home's card | **How are you today?** · **Check in** | — | P-46 S4. Then **Show me my session**; then *Done today* |
| Free's gentle way in | **Something gentler** | Easy mode, Recovery | P-46 S4. Today's plan, easy moving, about ten minutes |
| Free's six | **Ready-made sessions** | Templates, Workouts | P-46 S4. Each starts with a warm-up and ends with a stretch |
| What Free taps for the Plan | **Want more choice? See what the Plan adds** | Upgrade now, Go Premium | P-46 S4. One line at the bottom of Free Home |
| The page for a Free route that moved to the Plan | **Part of the Plan** | Locked, Premium only | P-46 S4. What it is in one line, then **See what the Plan adds** |
| The player's folded part | **More about this move** | Details, Info, Learn more | P-46 S5. Why, Watch out, How, Easier or harder |
| The player's three controls (both tiers) | **Swap** · **Do this one later** · **What's left** | Replace, Postpone, Queue | P-46 S5 (the Plan's since P-22 to P-24) |
| The player's all-sets button | **Finish this one** | Complete, Mark done | P-46 S5. Beside **Set n done** |

## Decided

1. **Saved sessions** (Graeme, 13 Oct): one name for the screen and the policies; *Keep to repeat* on the finish.

2. **Keep to repeat** and **Not again** on the Plan's new finish (Graeme, 28 Oct: agreed): the button and the list that undoes it say the same thing. The Stage PATH spec's *Save this session* and *Never show me this* are not used.

3. **Little and often**, **On Home** and **Change today** (Graeme, 14 Nov: "new words go in the glossary"), with catching up a missed session allowed as a choice, never a reminder.

4. **Stretch for stiffness** words (Graeme, 15 Nov: mock-up v2, "The full range"): the person chooses it inside Stretch; It hurts goes to the check-in.

5. **Share your plan** (Graeme, 15 Nov: mock-up v2, and a PDF made on the phone): what goes in it is the person's choice; the journal, check-in answers and weight are never in it.

6. **Home is what to do; Progress is how it is going** (Graeme, 15 Nov: *"exercise routes from home and progress in progress, so lately in progress"*). Home's *Lately* is retired; the same reading is **Before and after**, near the top of Progress.

7. **Help, on both tiers** (Graeme, 11 Nov; mock-up v2 approved 12 Nov: *"Perfect"*). One **Help** button in the same place on every screen that shows it; hidden while a session runs. Guides say how to use the app, never what exercise to do; their safety lines are the app's own, word for word.

8. **About 15 words before the first button** (Graeme, 24 Nov: *"no one needs a lecture or a sermon"*). Every screen, both tiers (`tools/chromium-word-budget.mjs`). Safety and scope words are not counted and are never cut to fit.
