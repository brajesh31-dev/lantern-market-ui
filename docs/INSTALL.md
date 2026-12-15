# Install and integrate

## Browser and source

From a checkout, run `npm ci` and `npm run build`, then serve `dist/` with `python3 -m http.server 8000 --directory dist`. Visit `/time-budget/` for one component or `/examples/market-pocket-card/` for a composition. Do not use a `file://` origin for JavaScript modules.

## Package choices

Publish and install claims depend on the channel. GitHub Packages uses `https://npm.pkg.github.com` for `@brajesh31-dev`. Authenticate locally with package-read permission and do not put a token in source. The umbrella is `@brajesh31-dev/lantern-market-ui@1.0.0`. Use the umbrella subpath `@brajesh31-dev/lantern-market-ui/time-budget` or the independent `@brajesh31-dev/lantern-market-ui-time-budget`, not mixed versions defining the same tag.

For an offline install, download the archive for the intended version from [GitHub Releases](https://github.com/brajesh31-dev/lantern-market-ui/releases) and verify its digest against SHA256SUMS. Run `npm install --offline /absolute/path/to/archive.tgz` from the consuming project. The components have no runtime package dependencies. A local archive or Pages deployment does not mean public npm was updated.

## Application state

Listen for `lantern-change` from user-accepted input. Assigning `value` is silent. For numeric consumers, read the documented snapshot rather than internal markup or the text of an error. See [Interaction](INTERACTION.md) and [planning math](PLANNING-MATH.md).
