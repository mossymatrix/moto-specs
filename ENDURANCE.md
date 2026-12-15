# Endurance

Use Oswald Bold for headings and Inter for values and controls. The local font subsets include OFL notices. Navy #062448 anchors the header, with sky blue, white and orange racing stripes. Use blue, orange, teal and violet in selection order. Always include model names and units.

The initial example is separate from user selections. Typing replaces the example. Clearing an empty selection restores it. “Use these bikes” starts an editable comparison. Select one to four bikes. Show the chart summary from two bikes onward. Bars start at zero with a shared maximum per metric. Small screens use two rows of cards for four bikes and stack each key label above its values. Place All Specs below the key table and its legend. Open additional groups directly beneath the button. Expanded technical tables scroll independently.

Highlight the highest power, torque, ground clearance, fuel capacity and comparable wet-based power/weight. Highlight the lowest weight separately for wet/curb, dry and without-fuel rows. Never rank different weight definitions against one another. Use canonical values, include ties and require complete comparable groups. Leave preference-dependent metrics neutral. Mark missing data with a dash. Keep reported without-fuel values and label ratios that use them. Review manufacturer definitions during evidence checks.

## Photography

**Proportional resizing is the only permitted visual change.** Apply this rule to private previews, public pages, thumbnails and portfolio images. It supersedes all previous cropping instructions.

- Preserve the original file and its JPEG, PNG or WebP format. Keep the full composition, margins, aspect ratio, background, transparency, shadows, colors, orientation and markings.
- Do not crop, stretch, flip, rotate, retouch, recolor, sharpen, filter, remove backgrounds, add overlays or reconstruct any portion of a photograph. This applies both to file processing and on-screen framing.
- Center the complete image with `object-fit: contain`. Use consistent card dimensions and allow empty space when aspect ratios differ. Avoid `cover`, clipping, zoom and per-bike crop offsets.
- Prefer licensed side profiles of the correct year and trim, facing right when available. Choose another source if the original framing is unsuitable. Never hotlink.
- Check the full image against the original at desktop and phone widths with one to four bikes. Confirm that controls do not cover the motorcycle and no edges are lost.

Only real licensed photographs are eligible. Do not publish AI imagery, renders or silhouettes. Private review may display unapproved candidate photos with a review notice. Missing candidates show “Photo pending”. See [photo sourcing](PHOTO_SOURCING.md) for leads and outreach.

Store only cleared JPEG, PNG or WebP originals at public/bikes/<slug>.<extension>. Record the filename including extension in the file field. In src/data/photos.json key the review by catalog slug. Include kind (photograph), creator, license, source, permissionEvidence (non-sensitive reference only), reviewedOn (YYYY-MM-DD), sha256 of the approved file, variantConfirmed, portfolioWebUse, approved and creditRequired. Set boolean fields explicitly. Include the final public credit and optional HTTPS creditUrl. Keep terms and evidence private. A reviewer must confirm attribution, duration, allowed edits and distribution rights. The script checks recorded approval and file integrity, not legal rights.

## Release

Run npm test, npm run lint, npm run validate:data -- src/data/bikes.verified.json --publish and npm run build. Use node scripts/check-photos.mjs to inspect outstanding photography. MOTO_EXPORT=1 enforces the gate for static exports. MOTO_PRIVATE_REVIEW=1 is for owner-only staging and must never be enabled for public release. Never change staging access to public. Verify the artwork, accessibility, load time and credit links again after adding all photographs. Check the source audit separately.

### Private candidate review

Use the extracted original image folder from Moto-Specs-Photo-Originals.zip. Run `node scripts/prepare-review.mjs /absolute/path/to/images` to copy originals unchanged and generate frames.json. The manifest records filenames only. The browser resizes each original proportionally to fit the available space.

Keep public/review-bikes out of GitHub. These assets are only for the owner-only staging site. Run with MOTO_PRIVATE_REVIEW=1 locally while this folder exists. Approved assets take priority. The default configuration rejects the entire folder outside private review, including static exports. Remove the folder for normal builds. The photo manifest and license gate remain separate.
