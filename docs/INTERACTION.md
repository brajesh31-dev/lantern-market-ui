# API

Market Itinerary value: array of distinct ID strings; gate first, steps last. Optional IDs: tea, print, cloth, sweet, court. Select skip or a displayed visit position, then Apply. Preview does not change the saved route. The hand-lantern can be dragged along the route or positioned with the native percentage slider, then latched. Escape or lost pointer capture discards a manual draft. `lanternPosition` is the last settled 0–1 progress, separate from route order. A user latch emits bubbling composed `lantern-position` with `detail.position`; order saves still emit only `lantern-change`. Reduced motion updates the same trail, shutter, and light values in one step.

Time Budget setter: [allowance, walking, browsing, buffer] in whole minutes from 0 to 1440 each. Negative remainder rejects the draft; getter has limit, walking, browsing, buffer and remaining.

Weighted Allocation setter: [total, pantryWeight, printsWeight, keepsakesWeight] with integers 0–1,000,000. Floor proportional shares, then give leftovers by descending exact remainder with ties in listed order. A positive total needs a positive weight. This is a noncommercial illustration using tokens.

Valid committed user changes emit bubbling composed lantern-change with a fresh value snapshot. Setters and route previews are silent.

## Additional controls

- **Opening overlap:** inputs in order: Opening start, Opening end, Visit start, Visit end. Compare a market opening with your visit on a daily local clock. Earlier ends wrap through midnight; equal times mean zero. Set `value` to an input array; get `value` for inputs, results and summary.
- **Change tray:** inputs in order: Change due, Denomination A, Stock A, Denomination B, Stock B, Denomination C, Stock C. Find exact change for a token amount from finite stocks of three denominations. Uses the fewest tokens; equal counts favour earlier fields. Set `value` to an input array; get `value` for inputs, results and summary.
- **Group settlement:** inputs in order: Seat A paid (¢), Seat B paid (¢), Seat C paid (¢). Split the recorded total equally among three named seats, in cents. Residual cents go to earlier seats; positive settlement means receive. Set `value` to an input array; get `value` for inputs, results and summary.
- **Queue waves:** inputs in order: People ahead, Seats per wave, Minutes between waves, Minutes until first wave. Estimate the wave for your arrival after the people ahead. No active queue, booking, or venue capacity claim. Set `value` to an input array; get `value` for inputs, results and summary.
- **Priority board:** inputs in order: Tea score, Prints score, Cloth score, Pin Tea, Pin Prints, Pin Cloth. Pin must-see stalls above a scored shortlist. Scores are user preferences; ties keep Tea, Prints, Cloth order. Set `value` to an input array; get `value` for inputs, results and summary.
- **Coupon threshold:** inputs in order: Basket (¢), Minimum (¢), Discount (%), Maximum discount (¢). Illustrate a spend threshold, percentage discount, and cap in integer cents. This calculates current eligibility rather than advising purchases. Set `value` to an input array; get `value` for inputs, results and summary.
- **Bag fit:** inputs in order: Bag inner width (cm), Bag inner depth (cm), Parcel width (cm), Parcel depth (cm). Check rectangular footprint in straight or 90° orientation. Does not account for handles, depth, seams, or material flex. Set `value` to an input array; get `value` for inputs, results and summary.
