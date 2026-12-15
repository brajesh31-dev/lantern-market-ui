# Lantern Market UI

Drag the hand-lantern along an etched market relief or operate the same light with the native range and latch. The metal handle takes up, the shadow lifts, shutters respond at each shop, and the visited trail remains visible after the lantern settles. Budget time, divide illustration tokens, and bring seven other planning tools along.

![A lantern crossing a brass-and-enamel street relief](docs/visuals/lantern-relief.png)

[🏮 Live gallery](https://brajesh31-dev.github.io/lantern-market-ui/) · [🗒️ Pocket card](https://brajesh31-dev.github.io/lantern-market-ui/examples/market-pocket-card/) · [📦 Releases](https://github.com/brajesh31-dev/lantern-market-ui/releases) · [⚖️ MIT](LICENSE)

## Contents

- [Ten instruments](#ten-instruments)
- [Preview and save a walk](#preview-and-save-a-walk)
- [Print an accepted plan](#print-an-accepted-plan)
- [Install and try the hosted tools](#install-and-try-the-hosted-tools)
- [Documentation](#documentation)

## Ten instruments

See the [four captured motion phases](docs/visuals/lantern-phases.png) or open an individual tool below.

| Tool | Demo | Independent package |
| --- | --- | --- |
| Market itinerary | [Open](./market-itinerary/index.html) | `@brajesh31-dev/lantern-market-ui-market-itinerary` |
| Time budget | [Open](./time-budget/index.html) | `@brajesh31-dev/lantern-market-ui-time-budget` |
| Weighted shopping allocation | [Open](./shopping-allocation/index.html) | `@brajesh31-dev/lantern-market-ui-shopping-allocation` |
| Opening overlap | [Open](./opening-overlap/index.html) | `@brajesh31-dev/lantern-market-ui-opening-overlap` |
| Change tray | [Open](./change-tray/index.html) | `@brajesh31-dev/lantern-market-ui-change-tray` |
| Group settlement | [Open](./group-settlement/index.html) | `@brajesh31-dev/lantern-market-ui-group-settlement` |
| Queue waves | [Open](./queue-waves/index.html) | `@brajesh31-dev/lantern-market-ui-queue-waves` |
| Priority board | [Open](./priority-board/index.html) | `@brajesh31-dev/lantern-market-ui-priority-board` |
| Coupon threshold | [Open](./coupon-threshold/index.html) | `@brajesh31-dev/lantern-market-ui-coupon-threshold` |
| Bag fit | [Open](./bag-fit/index.html) | `@brajesh31-dev/lantern-market-ui-bag-fit` |

## Preview and save a walk

Choose an optional stop and its position, then select **Apply stop**. This changes the saved route. **Preview walk** illuminates the same route, but does not change the stop order. Drag or use the native percentage slider and **Latch lantern** to keep a position; use Escape to discard an unsettled manual adjustment. [Architecture](docs/ARCHITECTURE.md) explains the different states and [Accessibility](ACCESSIBILITY.md) covers keyboard and motion behavior.

## Print an accepted plan

The [pocket card](examples/market-pocket-card/index.html) combines Time Budget and Weighted Allocation without changing either original control. With a 90-minute allowance and the original draft values, it prints 20 minutes free and 17 tokens divided 9 / 5 / 3. Over-budget drafts show an error in Time Budget and leave the printable figures at the last accepted values. Token changes never change the saved minutes. The card is for planning in one tab, not a payment or booking feature.

## Install and try the hosted tools

[Live gallery](https://brajesh31-dev.github.io/lantern-market-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/lantern-market-ui/releases).

For GitHub Packages, authenticate a local npm client and configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com`. Install `@brajesh31-dev/lantern-market-ui@1.0.0` for the full kit or use one independent package from the table. Browser-only users can serve the tagged release archives directly. Do not commit credentials.

![Seven additional instruments rendered in their standalone views](docs/visuals/field-instruments.png)

## Documentation

| Guide | Use it for |
| --- | --- |
| [Installation](docs/INSTALL.md) | Source hosting, registry scope, and offline archives |
| [Planning math](docs/PLANNING-MATH.md) | Exact token splits, rejected time drafts, and print semantics |
| [Interaction API](docs/INTERACTION.md) | Tags, values and user events |
| [Architecture](docs/ARCHITECTURE.md) | SVG layers, separate preview state, build and app integration |
| [Verification](docs/VERIFICATION.md) | Browser, package, hosted and exact-revision checks |
| [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) | Development, accessibility reports and integration troubles |
| [Security](SECURITY.md) · [Conduct](CODE_OF_CONDUCT.md) | Coordinated private disclosure and community standards |

Original code and artwork © 2026 Brajesh Kumar. [MIT License](LICENSE) · [Notice](NOTICE).
