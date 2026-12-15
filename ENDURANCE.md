# Endurance

Use Oswald Bold for headings and Inter for values and controls. The local font subsets include OFL notices. Navy #062448 anchors the header, with sky blue, white and orange racing stripes. Use blue, orange, teal and violet in selection order. Always include model names and units.

The initial example is separate from user selections. Typing replaces the example. Clearing an empty selection restores it. “Use these bikes” starts an editable comparison. Select one to four bikes. Show the chart summary from two bikes onward. Bars start at zero with a shared maximum per metric. Small screens use two rows of cards for four bikes and stack each key label above its values. Expanded technical tables scroll independently.

Highlight the highest power, torque, ground clearance, fuel capacity and comparable wet-based power/weight. Highlight the lowest weight separately for wet/curb, dry and without-fuel rows. Never rank different weight definitions against one another. Use canonical values, include ties and require complete comparable groups. Leave preference-dependent metrics neutral. Mark missing data with a dash. Keep reported without-fuel values and label ratios that use them. Review manufacturer definitions during evidence checks.

## Photography

Prefer exact-year manufacturer media with documented web reuse rights, licensed photography or original photos. Check model, trim, attribution, permission for edits and commercial use. Do not hotlink or mirror asymmetric motorcycles. Choose a consistent side profile, preferably facing right. Place the full motorcycle on a transparent 1200 × 700 WebP canvas with a common tire baseline and comparable padding. Keep both wheels and mirrors visible. Test tall and long bikes at all card widths.

Store public/bikes/<slug>.webp and add a slug entry in src/data/photos.json with source URL, creator, license, evidence of permission, review date and approved flag. Add required public credit before approval. Metadata stays server-side. Until approved the public build shows a generic silhouette. The private preview alone can use clearly marked concept artwork with NEXT_PUBLIC_DESIGN_PREVIEW=1 and private pair-a.png and pair-b.png in public. Never enable that flag in a public build.

## Release

Run npm test, npm run lint, npm run validate:data -- src/data/bikes.verified.json --publish and npm run build. Set MOTO_EXPORT=1 for a static out directory. Keep the internal catalog review separate from automated validation. Verify the published images and mobile interaction before portfolio launch.
