import type { TrainingExercise } from '../../types/training.ts'

/**
 * The exercises used by the workout plans, the plan generator and the
 * starting-weight calculator. Keys are catalog slugs, so every entry links to
 * `/exercises/<slug>`; `scripts/guide-media.mjs` fetches the photo for each.
 */
export const TRAINING_EXERCISES = {
  // Legs and glutes
  'standard-leg-press': {
    name: { en: 'Leg press', sk: 'Leg press' },
    cue: { en: 'Lower the platform only as far as your lower back stays flat on the pad.', sk: 'Platformu spúšťaj len tak hlboko, aby ti spodný chrbát ostal pevne na operadle.' },
    gear: 'machine', muscles: ['quadriceps', 'glutes', 'hamstrings'],
  },
  'seated-leg-press': {
    name: { en: 'Seated leg press', sk: 'Leg press v sede' },
    cue: { en: 'Set the seat so your knees start at about a right angle, then push through the whole foot.', sk: 'Sedadlo nastav tak, aby boli kolená na začiatku približne v pravom uhle, a tlač celým chodidlom.' },
    gear: 'machine', muscles: ['quadriceps', 'glutes', 'hamstrings'],
  },
  'machine-leg-extension': {
    name: { en: 'Leg extension', sk: 'Predkopávanie na stroji' },
    cue: { en: 'Line your knees up with the pivot of the machine and lower the weight slowly.', sk: 'Kolená zarovnaj s osou otáčania stroja a váhu spúšťaj pomaly.' },
    gear: 'machine', muscles: ['quadriceps'],
  },
  'machine-seated-leg-curl': {
    name: { en: 'Seated leg curl', sk: 'Zakopávanie v sede' },
    cue: { en: 'Keep your thighs pressed under the pad while you pull your heels back.', sk: 'Stehná drž pevne pod oporou a päty ťahaj dozadu pod sedadlo.' },
    gear: 'machine', muscles: ['hamstrings', 'calves'],
  },
  'machine-lying-leg-curl': {
    name: { en: 'Lying leg curl', sk: 'Zakopávanie v ľahu' },
    cue: { en: 'Keep your hips on the bench; if they lift, the weight is too heavy.', sk: 'Boky nechaj na lavičke. Ak sa dvíhajú, váha je priveľká.' },
    gear: 'machine', muscles: ['hamstrings', 'calves'],
  },
  'seated-machine-hip-abduction': {
    name: { en: 'Hip abduction machine', sk: 'Abduktor v sede' },
    cue: { en: 'Push your knees apart, pause for a second, then return without letting the stack slam.', sk: 'Kolená tlač od seba, na sekundu zastav a vracaj sa tak, aby závažie nebuchlo.' },
    gear: 'machine', muscles: ['glutes'],
  },
  'seated-machine-hip-adduction': {
    name: { en: 'Hip adduction machine', sk: 'Adduktor v sede' },
    cue: { en: 'Start with a comfortable width and squeeze your thighs together under control.', sk: 'Začni v pohodlnej šírke a stehná pritláčaj k sebe plynulo.' },
    gear: 'machine', muscles: ['adductors'],
  },
  'machine-hip-thrust': {
    name: { en: 'Hip thrust machine', sk: 'Hip thrust na stroji' },
    cue: { en: 'Drive through your heels and finish with your ribs down, not with your back arched.', sk: 'Tlač cez päty. V hornej polohe drž rebrá stiahnuté a neprehýbaj sa v chrbte.' },
    gear: 'machine', muscles: ['glutes', 'hamstrings'],
  },
  'barbell-hip-thrust': {
    name: { en: 'Barbell hip thrust', sk: 'Hip thrust s veľkou činkou' },
    cue: { en: 'Pad the bar, keep your chin tucked and stop when your body forms a straight line.', sk: 'Na činku daj penový chránič, bradu drž pri hrudi a zastav, keď je telo v jednej línii.' },
    gear: 'barbell', muscles: ['glutes', 'hamstrings'],
  },
  'cable-glute-kickback': {
    name: { en: 'Cable glute kickback', sk: 'Zanožovanie na kladke' },
    cue: { en: 'Move from the hip and stop before your lower back starts to arch.', sk: 'Pohyb vychádza z bedra. Zastav skôr, než sa začneš prehýbať v chrbte.' },
    gear: 'cable', muscles: ['glutes', 'hamstrings'],
  },
  'cable-pull-through': {
    name: { en: 'Cable pull-through', sk: 'Pull-through na kladke' },
    cue: { en: 'Push your hips back towards the machine with only a small bend in the knees.', sk: 'Boky posúvaj dozadu k stroju a kolená ohni len mierne.' },
    gear: 'cable', muscles: ['glutes', 'hamstrings'],
  },
  'smith-machine-squat': {
    name: { en: 'Smith machine squat', sk: 'Drep na multipresse' },
    cue: { en: 'Set the safety stops first and keep your whole foot on the floor.', sk: 'Najprv nastav bezpečnostné dorazy a drž celé chodidlá na zemi.' },
    gear: 'smith', muscles: ['quadriceps', 'glutes', 'hamstrings'],
  },
  'machine-hack-squat': {
    name: { en: 'Hack squat', sk: 'Hacken drep' },
    cue: { en: 'Keep your back on the pad and go only as deep as your heels stay down.', sk: 'Chrbát drž na opore a choď len tak hlboko, aby ti päty ostali dole.' },
    gear: 'machine', muscles: ['quadriceps', 'glutes'],
  },
  'barbell-back-squat': {
    name: { en: 'Back squat', sk: 'Drep s veľkou činkou' },
    cue: { en: 'Set the safety pins just below your lowest position and practise with the empty bar first.', sk: 'Bezpečnostné tyče nastav tesne pod najnižšiu polohu a najprv trénuj s prázdnou osou.' },
    gear: 'barbell', muscles: ['quadriceps', 'glutes', 'hamstrings'],
  },
  'dumbbell-goblet-squat': {
    name: { en: 'Goblet squat', sk: 'Goblet drep' },
    cue: { en: 'Hold the dumbbell against your chest and sit down between your knees.', sk: 'Jednoručku drž pri hrudi a sadaj si medzi kolená.' },
    gear: 'dumbbell', muscles: ['quadriceps', 'glutes'],
  },
  'dumbbell-romanian-deadlift': {
    name: { en: 'Dumbbell Romanian deadlift', sk: 'Rumunský mŕtvy ťah s jednoručkami' },
    cue: { en: 'Slide the dumbbells down your thighs, push your hips back and keep your back straight.', sk: 'Jednoručky veď po stehnách, boky tlač dozadu a chrbát drž rovný.' },
    gear: 'dumbbell', muscles: ['hamstrings', 'glutes', 'back'],
  },
  'barbell-romanian-deadlift-rdl': {
    name: { en: 'Barbell Romanian deadlift', sk: 'Rumunský mŕtvy ťah s veľkou činkou' },
    cue: { en: 'Keep the bar close to your legs and stop when you feel a strong hamstring stretch.', sk: 'Činku drž pri nohách a zastav, keď cítiš výrazné natiahnutie zadných stehien.' },
    gear: 'barbell', muscles: ['hamstrings', 'glutes', 'back'],
  },
  'conventional-deadlift': {
    name: { en: 'Deadlift', sk: 'Mŕtvy ťah' },
    cue: { en: 'Brace before the bar leaves the floor and keep it against your shins.', sk: 'Pred zdvihom spevni trup a činku veď tesne pri holeniach.' },
    gear: 'barbell', muscles: ['back', 'glutes', 'hamstrings'],
  },
  'dumbbell-reverse-lunge': {
    name: { en: 'Dumbbell reverse lunge', sk: 'Výpady vzad s jednoručkami' },
    cue: { en: 'Step back, not down, and push up through the front heel.', sk: 'Urob dlhší krok vzad a hore sa tlač cez pätu prednej nohy.' },
    gear: 'dumbbell', muscles: ['quadriceps', 'glutes', 'hamstrings'],
  },
  'dumbbell-step-up': {
    name: { en: 'Dumbbell step-up', sk: 'Výstupy na lavičku s jednoručkami' },
    cue: { en: 'Put the whole foot on the bench and avoid pushing off the floor with the other leg.', sk: 'Na lavičku polož celé chodidlo a druhou nohou sa od zeme neodrážaj.' },
    gear: 'dumbbell', muscles: ['quadriceps', 'glutes'],
  },
  'dumbbell-bulgarian-split-squat': {
    name: { en: 'Bulgarian split squat', sk: 'Bulharský drep' },
    cue: { en: 'Start without weight; the back foot is only there for balance.', sk: 'Začni bez váhy. Zadná noha slúži len na rovnováhu.' },
    gear: 'dumbbell', muscles: ['quadriceps', 'glutes'],
  },
  'bodyweight-squat': {
    name: { en: 'Bodyweight squat', sk: 'Drep s vlastnou váhou' },
    cue: { en: 'Keep your heels down and use a chair behind you as a depth guide if you need one.', sk: 'Päty drž na zemi. Ak si nevieš ustrážiť hĺbku, postav si za seba stoličku.' },
    gear: 'bodyweight', muscles: ['quadriceps', 'glutes'],
  },
  'bodyweight-reverse-lunge': {
    name: { en: 'Reverse lunge', sk: 'Výpady vzad' },
    cue: { en: 'Hold a wall or a rack if balance, not strength, is what limits you.', sk: 'Ak ťa brzdí rovnováha a nie sila, pridrž sa steny alebo stojana.' },
    gear: 'bodyweight', muscles: ['quadriceps', 'glutes'],
  },
  'glute-bridge': {
    name: { en: 'Glute bridge', sk: 'Glute bridge (dvíhanie panvy)' },
    cue: { en: 'Squeeze your glutes at the top for a second before you lower.', sk: 'Hore na sekundu stiahni zadok a až potom spúšťaj.' },
    gear: 'bodyweight', muscles: ['glutes', 'hamstrings'],
  },
  'single-leg-glute-bridge': {
    name: { en: 'Single-leg glute bridge', sk: 'Glute bridge na jednej nohe' },
    cue: { en: 'Keep both hips level; go back to two legs if one side drops.', sk: 'Boky drž v rovine. Ak jedna strana padá, vráť sa k obom nohám.' },
    gear: 'bodyweight', muscles: ['glutes', 'hamstrings'],
  },
  'hamstring-walkout': {
    name: { en: 'Hamstring walkout', sk: 'Hamstring walkout' },
    cue: { en: 'From a glute bridge, walk your heels out in small steps without dropping your hips.', sk: 'Z polohy glute bridge posúvaj päty malými krokmi dopredu a boky drž hore.' },
    gear: 'bodyweight', muscles: ['hamstrings', 'glutes'],
  },
  'machine-standing-calf-raise': {
    name: { en: 'Standing calf raise machine', sk: 'Výpony v stoji na stroji' },
    cue: { en: 'Pause at the bottom stretch instead of bouncing.', sk: 'Dole v natiahnutí na chvíľu zastav, neodrážaj sa.' },
    gear: 'machine', muscles: ['calves'],
  },
  'seated-calf-raise': {
    name: { en: 'Seated calf raise', sk: 'Výpony v sede' },
    cue: { en: 'Put the balls of your feet on the edge and use the full range.', sk: 'Na hranu polož prednú časť chodidiel a využi celý rozsah.' },
    gear: 'machine', muscles: ['calves'],
  },
  'standing-dumbbell-calf-raise': {
    name: { en: 'Dumbbell calf raise', sk: 'Výpony s jednoručkami' },
    cue: { en: 'Stand on a step so your heels can drop below your toes.', sk: 'Postav sa na schodík, aby päty mohli klesnúť pod úroveň prstov.' },
    gear: 'dumbbell', muscles: ['calves'],
  },
  'bodyweight-calf-raise': {
    name: { en: 'Bodyweight calf raise', sk: 'Výpony s vlastnou váhou' },
    cue: { en: 'Rise tall, pause, and lower slower than you went up.', sk: 'Vytiahni sa hore, zastav a dole choď pomalšie než hore.' },
    gear: 'bodyweight', muscles: ['calves'],
  },

  // Chest
  'machine-chest-press': {
    name: { en: 'Chest press machine', sk: 'Tlaky na hrudník na stroji' },
    cue: { en: 'Set the seat so the handles are level with the middle of your chest.', sk: 'Sedadlo nastav tak, aby boli rukoväte v úrovni stredu hrudníka.' },
    gear: 'machine', muscles: ['chest', 'triceps', 'shoulders'],
  },
  'machine-incline-chest-press': {
    name: { en: 'Incline chest press machine', sk: 'Tlaky na vrchný hrudník na stroji' },
    cue: { en: 'Keep your shoulder blades against the pad for the whole set.', sk: 'Lopatky drž pri opore počas celej série.' },
    gear: 'machine', muscles: ['chest', 'shoulders', 'triceps'],
  },
  'pec-deck-flys': {
    name: { en: 'Pec deck fly', sk: 'Rozpažovanie na stroji (pec deck)' },
    cue: { en: 'Keep a soft bend in your elbows and stop before your shoulders roll forward.', sk: 'Lakte nechaj mierne ohnuté a zastav skôr, než sa ramená vytočia dopredu.' },
    gear: 'machine', muscles: ['chest', 'shoulders'],
  },
  'barbell-bench-press': {
    name: { en: 'Bench press', sk: 'Bench press' },
    cue: { en: 'Ask for a spotter or use safety arms, and lower the bar to your lower chest.', sk: 'Požiadaj o istenie alebo použi dorazy a činku spúšťaj na spodnú časť hrudníka.' },
    gear: 'barbell', muscles: ['chest', 'triceps', 'shoulders'],
  },
  'flat-dumbbell-bench-press': {
    name: { en: 'Dumbbell bench press', sk: 'Tlaky s jednoručkami na rovnej lavičke' },
    cue: { en: 'Start with the dumbbells on your thighs and use your knees to help them up.', sk: 'Jednoručky si najprv polož na stehná a do východiskovej polohy si pomôž kolenami.' },
    gear: 'dumbbell', muscles: ['chest', 'triceps', 'shoulders'],
  },
  'incline-dumbbell-press': {
    name: { en: 'Incline dumbbell press', sk: 'Tlaky s jednoručkami hlavou hore' },
    cue: { en: 'A low incline is enough; a steep bench turns it into a shoulder press.', sk: 'Stačí mierny sklon. Príliš strmá lavička z cviku spraví tlak na ramená.' },
    gear: 'dumbbell', muscles: ['chest', 'shoulders', 'triceps'],
  },
  'dumbbell-floor-press': {
    name: { en: 'Dumbbell floor press', sk: 'Tlaky s jednoručkami na zemi' },
    cue: { en: 'Let your upper arms touch the floor softly before you press again.', sk: 'Nadlaktiami sa zľahka dotkni zeme a až potom znova tlač.' },
    gear: 'dumbbell', muscles: ['chest', 'triceps'],
  },
  'push-up': {
    name: { en: 'Push-up', sk: 'Kľuky' },
    cue: { en: 'Move your whole body as one line and stop when your hips start to sag.', sk: 'Telo drž v jednej línii a skonči, keď ti začnú klesať boky.' },
    gear: 'bodyweight', muscles: ['chest', 'triceps', 'shoulders'],
  },
  'incline-push-up': {
    name: { en: 'Incline push-up', sk: 'Kľuky s rukami na lavičke' },
    cue: { en: 'The higher your hands, the easier it gets: start on a table or a bench.', sk: 'Čím vyššie máš ruky, tým je cvik ľahší. Začni pri stole alebo lavičke.' },
    gear: 'bodyweight', muscles: ['chest', 'triceps', 'shoulders'],
  },

  // Back
  'lat-pulldown': {
    name: { en: 'Lat pulldown', sk: 'Sťahovanie hornej kladky' },
    cue: { en: 'Pull the bar to your upper chest without leaning far back.', sk: 'Tyč ťahaj k hornej časti hrudníka a výrazne sa nezakláňaj.' },
    gear: 'machine', muscles: ['back', 'biceps'],
  },
  'machine-seated-row': {
    name: { en: 'Seated row machine', sk: 'Príťahy na stroji v sede' },
    cue: { en: 'Keep your chest on the pad and pull your elbows back, not your hands.', sk: 'Hrudník nechaj na opore a dozadu ťahaj lakte, nie ruky.' },
    gear: 'machine', muscles: ['back', 'biceps'],
  },
  'seated-cable-row': {
    name: { en: 'Seated cable row', sk: 'Príťahy spodnej kladky v sede' },
    cue: { en: 'Sit tall and let your shoulder blades move, but not your lower back.', sk: 'Seď vzpriamene. Pohybujú sa lopatky, spodný chrbát nie.' },
    gear: 'cable', muscles: ['back', 'biceps'],
  },
  'assisted-pull-up': {
    name: { en: 'Assisted pull-up', sk: 'Zhyby s dopomocou' },
    cue: { en: 'More weight on the stack means more help, so progress by lowering it.', sk: 'Väčšia váha na stroji znamená väčšiu pomoc. Zlepšuješ sa tým, že ju znižuješ.' },
    gear: 'machine', muscles: ['back', 'biceps'],
  },
  'pull-up': {
    name: { en: 'Pull-up', sk: 'Zhyby' },
    cue: { en: 'Start from straight arms and pull your chest towards the bar.', sk: 'Začni s vystretými rukami a hrudník priťahuj k hrazde.' },
    gear: 'bodyweight', muscles: ['back', 'biceps'],
  },
  'inverted-row': {
    name: { en: 'Inverted row', sk: 'Príťahy pod hrazdou' },
    cue: { en: 'Raise the bar or bend your knees to make it easier.', sk: 'Cvik si uľahčíš vyššou hrazdou alebo pokrčenými kolenami.' },
    gear: 'bodyweight', muscles: ['back', 'biceps'],
  },
  'superman': {
    name: { en: 'Superman', sk: 'Superman' },
    cue: { en: 'Lift your arms and legs a few centimetres and look at the floor.', sk: 'Ruky aj nohy zdvihni len o pár centimetrov a pozeraj do zeme.' },
    gear: 'bodyweight', muscles: ['back', 'glutes'],
  },
  'barbell-bent-over-row': {
    name: { en: 'Barbell row', sk: 'Príťahy veľkej činky v predklone' },
    cue: { en: 'Hold the same torso angle for every rep; if you stand up, lower the weight.', sk: 'Predklon drž pri každom opakovaní rovnaký. Ak sa vystieraš, uber váhu.' },
    gear: 'barbell', muscles: ['back', 'biceps'],
  },
  'single-arm-dumbbell-row': {
    name: { en: 'One-arm dumbbell row', sk: 'Príťahy jednoručky v predklone' },
    cue: { en: 'Support yourself on a bench and pull the elbow towards your hip.', sk: 'Opri sa o lavičku a lakeť ťahaj smerom k boku.' },
    gear: 'dumbbell', muscles: ['back', 'biceps'],
  },
  'back-extension-hyperextension': {
    name: { en: 'Back extension', sk: 'Hyperextenzia' },
    cue: { en: 'Stop when your body is straight; there is no need to bend backwards.', sk: 'Zastav, keď je telo rovné. Zakláňať sa netreba.' },
    gear: 'bodyweight', muscles: ['back', 'glutes', 'hamstrings'],
  },

  // Shoulders
  'machine-shoulder-press': {
    name: { en: 'Shoulder press machine', sk: 'Tlaky na ramená na stroji' },
    cue: { en: 'Start with the handles at about ear height and keep your back on the pad.', sk: 'Rukoväte začínajú približne vo výške uší, chrbát ostáva na opore.' },
    gear: 'machine', muscles: ['shoulders', 'triceps'],
  },
  'machine-lateral-raise': {
    name: { en: 'Lateral raise machine', sk: 'Upažovanie na stroji' },
    cue: { en: 'Push out with your elbows and stop at shoulder height.', sk: 'Tlač do strán lakťami a zastav vo výške ramien.' },
    gear: 'machine', muscles: ['shoulders'],
  },
  'machine-rear-delt-fly': {
    name: { en: 'Rear delt fly machine', sk: 'Rozpažovanie na zadné ramená na stroji' },
    cue: { en: 'Use a light weight and open your arms without shrugging.', sk: 'Použi ľahkú váhu a ruky otváraj bez dvíhania ramien k ušiam.' },
    gear: 'machine', muscles: ['shoulders', 'back'],
  },
  'shoulder-facepulls': {
    name: { en: 'Face pull', sk: 'Face pull' },
    cue: { en: 'Pull the rope towards your forehead and finish with your elbows high.', sk: 'Lano ťahaj k čelu a skonči s lakťami vysoko.' },
    gear: 'cable', muscles: ['shoulders', 'back'],
  },
  'standing-barbell-overhead-press': {
    name: { en: 'Overhead press', sk: 'Tlak s veľkou činkou nad hlavu' },
    cue: { en: 'Squeeze your glutes and move your head back so the bar can go straight up.', sk: 'Stiahni zadok a hlavu posuň mierne dozadu, aby činka išla rovno hore.' },
    gear: 'barbell', muscles: ['shoulders', 'triceps'],
  },
  'seated-dumbbell-shoulder-press': {
    name: { en: 'Seated dumbbell shoulder press', sk: 'Tlaky s jednoručkami na ramená v sede' },
    cue: { en: 'Keep your forearms vertical and your lower back on the pad.', sk: 'Predlaktia drž zvislo a spodný chrbát na opore.' },
    gear: 'dumbbell', muscles: ['shoulders', 'triceps'],
  },
  'standing-dumbbell-lateral-raise': {
    name: { en: 'Dumbbell lateral raise', sk: 'Upažovanie s jednoručkami' },
    cue: { en: 'Go lighter than you think and lift only to shoulder height.', sk: 'Zober ľahšiu váhu, než čakáš, a dvíhaj len do výšky ramien.' },
    gear: 'dumbbell', muscles: ['shoulders'],
  },
  'bent-over-dumbbell-reverse-fly': {
    name: { en: 'Bent-over reverse fly', sk: 'Rozpažovanie v predklone' },
    cue: { en: 'Keep your neck long and let the dumbbells hang still between reps.', sk: 'Krk drž uvoľnený a jednoručky nechaj medzi opakovaniami pokojne visieť.' },
    gear: 'dumbbell', muscles: ['shoulders', 'back'],
  },
  'pike-push-up': {
    name: { en: 'Pike push-up', sk: 'Pike kľuky' },
    cue: { en: 'Lift your hips high and lower the top of your head towards the floor.', sk: 'Boky zdvihni vysoko a temeno hlavy spúšťaj k zemi.' },
    gear: 'bodyweight', muscles: ['shoulders', 'triceps'],
  },

  // Arms
  'cable-triceps-pushdown': {
    name: { en: 'Triceps pushdown', sk: 'Sťahovanie kladky na triceps' },
    cue: { en: 'Pin your elbows to your sides; only your forearms move.', sk: 'Lakte drž pri tele, pohybujú sa len predlaktia.' },
    gear: 'cable', muscles: ['triceps'],
  },
  'machine-dip': {
    name: { en: 'Seated dip machine', sk: 'Tlak na triceps na stroji v sede' },
    cue: { en: 'Keep your shoulders down and stop when your elbows reach a right angle.', sk: 'Ramená drž dole a zastav, keď majú lakte pravý uhol.' },
    gear: 'machine', muscles: ['triceps', 'chest'],
  },
  'bench-triceps-dip': {
    name: { en: 'Bench dip', sk: 'Tricepsové kľuky na lavičke' },
    cue: { en: 'Keep your hips close to the bench and skip it if your shoulders complain.', sk: 'Boky drž pri lavičke. Ak ti cvik nerobí dobre na ramená, vynechaj ho.' },
    gear: 'bodyweight', muscles: ['triceps', 'chest'],
  },
  'seated-overhead-dumbbell-triceps-extension': {
    name: { en: 'Overhead triceps extension', sk: 'Tricepsový tlak s jednoručkou za hlavou' },
    cue: { en: 'Hold one dumbbell with both hands and keep your elbows pointing forward.', sk: 'Jednoručku drž oboma rukami a lakte smeruj dopredu.' },
    gear: 'dumbbell', muscles: ['triceps'],
  },
  'machine-preacher-curl': {
    name: { en: 'Preacher curl machine', sk: 'Bicepsový zdvih na Scottovej lavici (stroj)' },
    cue: { en: 'Keep your upper arms flat on the pad all the way down.', sk: 'Nadlaktia nechaj na opore aj počas celého spúšťania.' },
    gear: 'machine', muscles: ['biceps'],
  },
  'standing-cable-bicep-curl': {
    name: { en: 'Cable curl', sk: 'Bicepsový zdvih na kladke' },
    cue: { en: 'Stand still; if your body swings, take one plate off.', sk: 'Stoj pevne. Ak sa hojdáš, uber jednu platničku.' },
    gear: 'cable', muscles: ['biceps'],
  },
  'standing-dumbbell-bicep-curl': {
    name: { en: 'Dumbbell curl', sk: 'Bicepsový zdvih s jednoručkami' },
    cue: { en: 'Turn your palms up as you lift and lower for two to three seconds.', sk: 'Pri zdvihu vytáčaj dlane nahor a spúšťaj dve až tri sekundy.' },
    gear: 'dumbbell', muscles: ['biceps'],
  },
  'hammer-curls': {
    name: { en: 'Hammer curl', sk: 'Kladivový zdvih' },
    cue: { en: 'Keep your thumbs up for the whole movement.', sk: 'Palce smerujú nahor počas celého pohybu.' },
    gear: 'dumbbell', muscles: ['biceps', 'forearms'],
  },
  'barbell-curl': {
    name: { en: 'Barbell curl', sk: 'Bicepsový zdvih s veľkou činkou' },
    cue: { en: 'Keep your elbows by your ribs and avoid leaning back.', sk: 'Lakte drž pri rebrách a nezakláňaj sa.' },
    gear: 'barbell', muscles: ['biceps'],
  },

  // Core
  'machine-ab-crunch': {
    name: { en: 'Ab crunch machine', sk: 'Skracovačky na stroji' },
    cue: { en: 'Curl your ribs towards your hips instead of pulling with your arms.', sk: 'Rebrá približuj k panve, neťahaj rukami.' },
    gear: 'machine', muscles: ['abs'],
  },
  'kneeling-cable-crunch': {
    name: { en: 'Kneeling cable crunch', sk: 'Skracovačky na kladke v kľaku' },
    cue: { en: 'Keep your hips still and round your upper back towards the floor.', sk: 'Bokmi nehýb a horný chrbát zaobľuj smerom k zemi.' },
    gear: 'cable', muscles: ['abs'],
  },
  'cable-pallof-press': {
    name: { en: 'Pallof press', sk: 'Pallof press' },
    cue: { en: 'Press the handle straight out and resist the pull to the side.', sk: 'Rukoväť vytlač rovno pred seba a odolávaj ťahu do strany.' },
    gear: 'cable', muscles: ['abs'],
  },
  'hanging-knee-raise': {
    name: { en: 'Captain’s chair knee raise', sk: 'Prednožovanie pokrčmo na opierkach' },
    cue: { en: 'Lift your knees slowly and avoid swinging.', sk: 'Kolená dvíhaj pomaly a nehojdaj sa.' },
    gear: 'bodyweight', muscles: ['abs'],
  },
  'plank': {
    name: { en: 'Plank', sk: 'Plank' },
    cue: { en: 'Tighten your glutes and end the set when your lower back starts to sink.', sk: 'Stiahni zadok a sériu ukonči, keď sa začneš prehýbať v spodnom chrbte.' },
    gear: 'bodyweight', muscles: ['abs'],
  },
  'side-plank': {
    name: { en: 'Side plank', sk: 'Bočný plank' },
    cue: { en: 'Bend your knees if a full side plank is too hard.', sk: 'Ak je bočný plank na vystretých nohách príliš ťažký, pokrč kolená.' },
    gear: 'bodyweight', muscles: ['abs'],
  },
  'dead-bug': {
    name: { en: 'Dead bug', sk: 'Dead bug' },
    cue: { en: 'Press your lower back into the floor and move the opposite arm and leg slowly.', sk: 'Spodný chrbát tlač do podložky a pomaly spúšťaj protiľahlú ruku a nohu.' },
    gear: 'bodyweight', muscles: ['abs'],
  },

  // Cardio
  'treadmill-running-incline-walking': {
    name: { en: 'Treadmill walk or run', sk: 'Chôdza alebo beh na páse' },
    cue: { en: 'Clip on the safety key and use incline before you add speed.', sk: 'Pripni si bezpečnostný kľúč a skôr než rýchlosť zvyšuj sklon.' },
    gear: 'cardio', muscles: ['cardio'],
  },
  'stationary-bike-cycling': {
    name: { en: 'Stationary bike', sk: 'Stacionárny bicykel' },
    cue: { en: 'Set the saddle so your knee stays slightly bent at the bottom.', sk: 'Sedlo nastav tak, aby koleno ostalo dole mierne pokrčené.' },
    gear: 'cardio', muscles: ['cardio', 'quadriceps'],
  },
  'elliptical-trainer': {
    name: { en: 'Elliptical', sk: 'Eliptický trenažér' },
    cue: { en: 'Stand tall and keep your whole foot on the pedal.', sk: 'Stoj vzpriamene a celé chodidlo nechaj na pedáli.' },
    gear: 'cardio', muscles: ['cardio'],
  },
  'rowing-machine-cardio': {
    name: { en: 'Rowing machine', sk: 'Veslársky trenažér' },
    cue: { en: 'Push with your legs first, then lean back, then pull with your arms.', sk: 'Najprv zatlač nohami, potom sa mierne zakloň a až nakoniec ťahaj rukami.' },
    gear: 'cardio', muscles: ['cardio', 'back'],
  },
  'stair-climber-cardio': {
    name: { en: 'Stair climber', sk: 'Schody (stairmaster)' },
    cue: { en: 'Rest your hands lightly; leaning on the rails makes the steps easier than they look.', sk: 'Rukami sa pridŕžaj len zľahka. Keď sa opieraš, cvik je oveľa ľahší.' },
    gear: 'cardio', muscles: ['cardio', 'glutes'],
  },
} as const satisfies Record<string, TrainingExercise>

export type TrainingExerciseSlug = keyof typeof TRAINING_EXERCISES

export function trainingExercise(slug: TrainingExerciseSlug): TrainingExercise {
  return TRAINING_EXERCISES[slug]
}
