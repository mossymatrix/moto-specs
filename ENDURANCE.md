# Endurance

Use Oswald Bold for headings and Inter for values and controls. The local font subsets include OFL notices. Navy #062448 anchors the header, with sky blue, white and orange racing stripes. Use blue, orange, teal and violet in selection order. Always include model names and units.

The initial example is separate from user selections. Typing replaces the example. Clearing an empty selection restores it. “Use these bikes” starts an editable comparison. Select one to four bikes. Show the chart summary from two bikes onward. Bars start at zero with a shared maximum per metric. Small screens use two rows of cards for four bikes and stack each key label above its values. Place All Specs below the key table and its legend. Open additional groups directly beneath the button. Expanded technical tables scroll independently.

Highlight the highest power, torque, ground clearance, fuel capacity and comparable wet-based power/weight. Highlight the lowest weight separately for wet/curb, dry and without-fuel rows. Never rank different weight definitions against one another. Use canonical values, include ties and require complete comparable groups. Leave preference-dependent metrics neutral. Mark missing data with a dash. Keep reported without-fuel values and label ratios that use them. Review manufacturer definitions during evidence checks.

## Photography

Prefer exact-year manufacturer media with documented web reuse rights, licensed photography or original photos. Check model, trim, attribution, permission for edits and commercial use. Do not hotlink or mirror asymmetric motorcycles. Choose a consistent side profile, preferably facing right. Only simple cropping is allowed. Keep the original aspect ratio, background, shadows and colors. Do not remove backgrounds, retouch, mirror, re-encode or generate replacements. Keep both wheels and mirrors visible. Test tall and long bikes at all card widths.

Only real licensed photographs are eligible. Do not publish AI imagery, renders or silhouettes. Private review may display unapproved candidate photos with a review notice. Missing candidates show “Photo pending”. See [photo sourcing](PHOTO_SOURCING.md) for leads and outreach.

Store only cleared JPEG, PNG or WebP originals at public/bikes/<slug>.<extension>. Record the filename including extension in the file field. In src/data/photos.json key the review by catalog slug. Include kind (photograph), creator, license, source, permissionEvidence (non-sensitive reference only), reviewedOn (YYYY-MM-DD), sha256 of the approved file, variantConfirmed, portfolioWebUse, approved and creditRequired. Set boolean fields explicitly. Include the final public credit and optional HTTPS creditUrl. Keep terms and evidence private. A reviewer must confirm attribution, duration, allowed edits and distribution rights. The script checks recorded approval and file integrity, not legal rights.

## Release

Run npm test, npm run lint, npm run validate:data -- src/data/bikes.verified.json --publish and npm run build. Use node scripts/check-photos.mjs to inspect outstanding photography. MOTO_EXPORT=1 enforces the gate for static exports. MOTO_PRIVATE_REVIEW=1 is for owner-only staging and must never be enabled for public release. Never change staging access to public. Verify the artwork, accessibility, load time and credit links again after adding all photographs. Check the source audit separately.

### Private candidate review

Use the extracted original image folder from Moto-Specs-Photo-Originals.zip. Run `node scripts/prepare-review.mjs /absolute/path/to/images` to copy originals unchanged and generate frames.json. Each crop uses percentage edges in the card viewport only. Review crop settings whenever a source changes. Keep the full motorcycle visible.

Keep public/review-bikes out of GitHub. These assets are only for the owner-only staging site. Run with MOTO_PRIVATE_REVIEW=1 locally while this folder exists. Approved assets take priority. The default configuration rejects the entire folder outside private review, including static exports. Remove the folder for normal builds. The photo manifest and license gate remain separate.
