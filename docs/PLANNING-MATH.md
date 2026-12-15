# Planning math

## Time is budgeted in whole minutes

Time Budget accepts an allowance, walking, browsing and buffer. The three uses are subtracted from the allowance; the committed result never has a negative remainder. With a 90-minute allowance, 20 minutes walking, 40 browsing and 10 buffer, **20 minutes remain**. Trying 70 minutes of browsing instead would consume 100 minutes. That draft is rejected; the preceding accepted plan remains usable.

## Proportional token splits must add up exactly

The illustration uses tokens, not money. For 17 tokens with weights 5, 3 and 2, the raw shares are 8.5, 5.1 and 3.4. The integer floors give 8, 5 and 3; apply the one remaining token to the largest remainder for **9 pantry, 5 prints, and 3 keepsakes**. Equal remainders use the displayed basket order. Unlike rounding three results independently, the final counts always sum to the requested total. A positive total with no positive weights is invalid.

## Compose accepted values, not draft fields

The [pocket card](../examples/market-pocket-card/index.html) reads the public values on each accepted `lantern-change`. It does not inspect native inputs or internal drawings. An invalid budget draft remains visible in its own tool, while the print view describes the last accepted plan. The two controls are independent: saving an allocation never spends time. See the [interaction API](INTERACTION.md).
