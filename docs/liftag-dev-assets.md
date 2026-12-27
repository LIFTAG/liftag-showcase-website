# LIFTAG Dev artwork and recordings

## What the visitor sees

River Club is a fictional gym. The [Blender scene](../tools/liftag-dev/render-club.py) combines LIFTAG’s own [gym equipment models](../new_app/public/assets/gym3d) with a new building, stations, class studio, reception desk and entry lanes. The member, staff, API and entry examples use sample data. The separate LIFTAG app, dashboard and coaching recordings show real work by the team on demo accounts. Keep these distinctions in captions and sales materials.

| File under `new_app/public/` | Role |
| --- | --- |
| [river-club.webp](../new_app/public/images/dev/river-club.webp) and [river-plan.webp](../new_app/public/images/dev/river-plan.webp) | Cutaway and floor plan with the same desk, studio and entrance |
| [river-orbit.webp](../new_app/public/images/dev/river-orbit.webp) | Sixteen camera poses packed into one 4 × 4 image. The studio loads this on intent and skips it for reduced motion, data saver or slow connections. |
| `images/dev/club-{desk,entry,floor,studio}-detail.webp` | Four close-ups from the same scene for the site, link cards and campaigns |
| [strength-class.webp](../new_app/public/images/dev/strength-class.webp) and [club-entry.webp](../new_app/public/images/dev/club-entry.webp) | Class and gate illustrations for the sample phone screens |
| [overhead.webp](../new_app/public/images/dev/overhead.webp) | Illustrated gym floor used in the project process, buyer campaign and film |
| `images/dev/{ops,member,access}-{en,sk}.webp` | Bilingual [concept screens](../new_app/scripts/dev-screens.mjs) used in the film |
| [gym-scan-flow.mp4](../new_app/public/assets/videos/gym-scan-flow.mp4) | Existing app scan recording |
| [dashboard.mp4](../new_app/public/images/dev/dashboard.mp4), [coach.mp4](../new_app/public/images/dev/coach.mp4) | Cropped product recordings. The matching WebP files are video posters. |
| [social-en.jpg](../new_app/public/images/dev/social-en.jpg), [social-sk.jpg](../new_app/public/images/dev/social-sk.jpg) | Studio link cards |
| [guide-en.jpg](../new_app/public/images/dev/guide-en.jpg), [guide-sk.jpg](../new_app/public/images/dev/guide-sk.jpg) | Buyer’s guide link cards |
| [api-en.jpg](../new_app/public/images/dev/api-en.jpg), [api-sk.jpg](../new_app/public/images/dev/api-sk.jpg) | API link cards |

## Reproduce the model

The optimized WebPs are checked in. Building the website needs neither Blender nor a GPU. To edit the model, run Blender 5 with Cycles from the repository root. Respect the workstation render queue. Put intermediate PNGs outside the checkout. The commands below use the workstation’s CUDA device. Omit the final `CUDA` on both Blender invocations to render on CPU.

```powershell
$frames = 'D:\T3\Temp\river-club'
blender -b --factory-startup -t 2 --python-exit-code 1 --python tools/liftag-dev/render-club.py -- $frames 1984 38 club plan entry floor desk studio CUDA
node new_app/scripts/dev-model.mjs $frames
blender -b --factory-startup -t 2 --python-exit-code 1 --python tools/liftag-dev/render-club.py -- $frames 768 8 orbit CUDA
node new_app/scripts/dev-model.mjs $frames --orbit
```

When a room or camera moves, use the `PIN` coordinates in the Blender log to update both projections and check the room outlines in [DevClubModel.vue](../new_app/components/dev/DevClubModel.vue). The [camera controller](../new_app/composables/useClubCamera.ts) uses the same 16 intermediate views in both directions. Check the transition, switch back mid-turn, and try the floor plan with motion disabled. The initial render must work without the intermediate views. The local Archivo subsets use the [SIL Open Font License](../new_app/public/assets/fonts/archivo-OFL.txt).

## Take the demo to a meeting

Run this from the repository root with the usual site dependencies and Playwright engines installed.

```powershell
$workspace = 'D:\T3\LIFTAG-Dev'
pnpm.cmd dev:demo --workspace $workspace
node new_app/tests/devDemo.integration.mjs "$workspace\river-club.html"
```

Open `river-club.html` in a browser. This one file contains the model, camera movement, booking and retry controls, and three pass examples. The language switch preserves the current demonstration. A saved link can end in `#en` or `#sk`. Pick a service, then select the project link to see an example brief for that service. The address opens the visitor’s email app only if selected. No submission takes place inside the demo.

The [exporter](../new_app/scripts/dev-demo.mjs) compiles the actual Vue components into the [meeting view](../tools/liftag-dev/RiverClub.vue), including the local fonts and artwork. It does not read any lead files. The app has no tracker, remote imports, form or backend. The API panel displays embedded sample responses. Use the public API sandbox to demonstrate HTTP requests after launch.

Regenerate after changing the shared components, messages, assets or examples. The integration check blocks external requests and exercises the booking, retry, entry and language controls. Run `dev:reach` again to show current local materials in the review desk. Keep the desk and the rest of the private workspace out of any materials sent to a potential customer.

## Reproduce the campaign kit

From the repository root with dependencies installed under `new_app`, use the bundled Playwright version and Chromium. [The renderer](../new_app/scripts/dev-creative.mjs) loads local fonts, the SVG logo, real screenshots and WebP files in memory. It neither visits the public site nor publishes anything.

```powershell
pnpm.cmd --dir new_app exec playwright install chromium
pnpm.cmd dev:creative --social
pnpm.cmd dev:creative --workspace D:\T3\LIFTAG-Dev
pnpm.cmd dev:reel --workspace D:\T3\LIFTAG-Dev
```

The first rendering option regenerates six concept screens and six 1200 × 630 JPEG link cards in the site. The second writes ten 1080 × 1350 PNGs to the private workspace’s `creative` folder, named `{en,sk}-{decision,member,staff,sync,access}.png`. Use the queue’s `artwork` field to pair a post with its image. Keep the link with its approved campaign parameters from the draft. Inspect both languages after a font or copy change.

The [video renderer](../new_app/scripts/dev-reel.mjs) needs FFmpeg with libx264 on the system path. It writes `en-studio.mp4` and `sk-studio.mp4` in the same private folder. Each file is a 21-second vertical 1080 × 1920 clip at 30 frames per second with a locally synthesized instrumental. Check that the River Club scenes are marked as examples, the coach recording as demo data, and the final link as the localized LIFTAG Dev address. The video and campaign images are for review until their destinations are live.

## Recut the product recordings

Run from `new_app/public` with FFmpeg. These are demo accounts. The crop excludes browser controls and the local development toolbar. Review the source for changes in personal information, branding or product state before reusing a recording.

```sh
ffmpeg -i assets/videos/macbook-dashboard.mp4 -vf "select='between(t,6.95,13)+between(t,16,22)+between(t,39,48.5)',setpts=N/30/TB,crop=1440:772:0:84" -an -map_metadata -1 -c:v libx264 -pix_fmt yuv420p -crf 20 -preset medium -threads 3 -movflags +faststart images/dev/dashboard.mp4
ffmpeg -ss 0.3 -i assets/videos/macbook-coach.mp4 -t 18.3 -vf crop=1440:772:0:84 -an -map_metadata -1 -c:v libx264 -pix_fmt yuv420p -crf 20 -preset medium -threads 3 -movflags +faststart images/dev/coach.mp4
ffmpeg -ss 7.47 -i assets/videos/macbook-dashboard.mp4 -vf crop=1440:772:0:84 -frames:v 1 -quality 91 images/dev/dashboard.webp
ffmpeg -ss 4.86 -i assets/videos/macbook-coach.mp4 -vf crop=1440:772:0:84 -frames:v 1 -quality 91 images/dev/coach.webp
```

## ImageGen prompts

The original illustrations were produced with ChatGPT ImageGen. Their PNGs are kept outside the website in the workspace’s `source-images` directory. The old gym-floor handset is retained there only as a source reference. The current studio uses the rendered River Club model above.

### gym-floor.png

> Create a single photorealistic premium sports technology campaign photograph for a custom gym software studio website. Landscape 16:9 edge-to-edge hero shot. NO text, NO logos or graphics anywhere, NO UI. Specifically a practical phone screen replacement plate for a real app compositor.
> On the RIGHT side of the composition, close to the camera, a strong athletic adult's right hand with real pores, traces of white chalk, veins, no jewelry, and part of a defined forearm entering from the lower RIGHT corner, casually holds ONE modern slim black graphite titanium flagship smartphone in portrait orientation. We see its FRONT displaying a completely BLANK flat dark charcoal gray unlit screen with rounded corners and a crisp thin black bezel. No icons, no reflections over the display, no camera cutout, no text, no status bars. The entire screen and all four corners of the phone must be clearly visible, no fingers touching or covering any screen pixels. Wrap the fingers naturally behind the phone. Phone is very large, spans about 72 percent of the photograph's HEIGHT, centered at x=74 percent, y=49 percent. Top of phone leans 10 degrees to the right, almost square to camera with mild natural perspective, lens at chest level. Crisp side button and a glint of cold silver along its left edge. An extremely subtle reflected electric yellow-green light kisses ONLY the palm at the right edge of the phone.
> Background is a real high-end industrial strength training gym, in atmospheric shallow focus, with multiple heavy dark weight plates on a squat rack, steel uprights and ceiling lighting receding diagonally into the distance. A strong shaft of natural silver window light from high up in the back illuminates the haze and wraps around the hand, distinct background detail predominantly in the center and right. Left 46 percent remains dark near-black with very soft barely visible out-of-focus gym texture only, negative space reserved for typography we will add later. No visible faces or other humans. Moody, contemporary documentary sports photography like a luxury hardware launch shot in a weight room. Deep rich blacks, metallic silver high contrast rim lighting grazing textured skin, nearly monochrome desaturated film stock, restrained grain, razor-sharp hero with convincing optical depth. Real photography, avoid sci-fi, neon decor, effects, mist overlays, double phones, watermark, illegible lettering, text or UI.

### strength-class.png

> A wide 16:9 horizontal black and white sports photograph for the strength training class detail on a curated gym software demo. A cinematic, super tactile editorial sports still, side view. Cropped just below the neck to focus on the torso and strong arms of an adult female athlete wearing a dark sleeveless high-neck gym top as she tightens her right wrist wrap before lifting a barbell. In foreground on the left, a heavy round black bumper plate in very shallow focus supplies dark weight to the composition; the sharp centre-right subject is the hands and knurled bar. Chalk dust flecks catch a shaft of white light from off-frame upper right, one sharp diagonal light, authentic working gym with hints of steel and rubber, deep charcoal blacks, high-contrast silver highlights. Confident, quiet moment, extraordinary detail in hands, textured wrist wraps, grainy film aesthetic of a premium athletic campaign, no grinning or posing. Image should read at small size; generous dark lower left for overlay and dark edges. No words, no letters, no watermark, no numbers, no brand markings, no digital effects or UI.

### overhead.png

> Create a single 3:2 landscape editorial photograph, exquisitely realistic, for a high-end gym operator's buying guide about systems. A powerful graphic overhead architectural study: looking straight DOWN from the high ceiling of a premium dark strength and conditioning club, an immaculate organized grid of black rubber floor tiles, black squat racks, steel barbells with round plates on storage pegs, flat benches, a dark sled lane with a pair of distinctive thin chartreuse yellow-green painted lines running down it, and one small adult coach in a light grey tee walking down the lane. Strong long hard-edged shadows cast by gridded high windows. Keep the central character and some recognisable racks close to the center so the photo can also be cropped to a square. Gym floor edge-to-edge without boundaries. Physically credible equipment, asymmetrical and calm, subtle chalk and rubber texture, striking composition of rectangles and circles. Moody silver-on-black coarse-grain sports documentary photography, realistic raking white daylight, desaturated monochrome except the two razor-thin acid yellow lines. No signs, no letters, no words, no numbers, no lettering of any sort, no branding, no graphic overlays. No typography on this photograph. Intended for a photographic panel next to text.

### club-entry.png

> Create one cinematic high-end sports technology advertising photograph. A realistic automated glass speed gate at the entrance to a modern independent strength gym in Central Europe. Landscape 3:2 aspect ratio, full bleed. Street-level industrial gym, not an airport. Art directed, moody, graphite-coated rectangular waist-high gate units and two simple gates with clear tempered glass flaps, stainless edges, dark brushed metal. An oblique close-up from just above a single waist-high scanner. Crisp hero detail is a palm-size, black glass optical reader window integrated flush in the angled metal top of the nearest gate, with a precise thin acid lime yellow-green light outlining the reader. A few subtle fingerprints, controlled reflections. No graphics on the reader. The details of the reader must be sharp. Compose the main scanner around x=47%, y=54%. In the background, slightly out of focus, an athletic adult dressed in a plain charcoal t-shirt and black workout shorts is seen from behind walking through the adjacent open lane towards a moody gym with recognizable black dumbbells, racks, and window light. Adult in background is small, far from the camera, no visible face. Soft diagonal daylight, dark grey interior with deep shadows, contrast, believable reflections. Authentic editorial sports photography, 35mm, slightly grainy, daylight mixed with one small green accent. Unbranded equipment with no typography, no graphics, no legible signs, no logos, NO QR code visible, no watermarks, no floating overlays, no UI, no neon laser beams, no foreground hands or phones. No split screen. Camera photography, not a 3D render.
