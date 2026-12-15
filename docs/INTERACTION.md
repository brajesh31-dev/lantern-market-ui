# API

Market Itinerary value: array of distinct ID strings; gate first, steps last. Optional IDs: tea, print, cloth, sweet, court. Select skip or a displayed visit position, then Apply. Preview does not change the saved route.

Time Budget setter: [allowance, walking, browsing, buffer] in whole minutes from 0 to 1440 each. Negative remainder rejects the draft; getter has limit, walking, browsing, buffer and remaining.

Weighted Allocation setter: [total, pantryWeight, printsWeight, keepsakesWeight] with integers 0–1,000,000. Floor proportional shares, then give leftovers by descending exact remainder with ties in listed order. A positive total needs a positive weight. This is a noncommercial illustration using tokens.

Valid committed user changes emit bubbling composed lantern-change with a fresh value snapshot. Setters and route previews are silent.
