# PawStory Match

A standalone, synthetic digital fundraising prototype for the PetFinder.my AI Fur Good hackathon.

Open index.html in a modern browser. The demo makes no network calls, uses no credentials and stores no personal data. Reload to reset. Static deployment requires only index.html.

## Guided demo

Select Start walkthrough, Give Luna RM 25 and Match the last RM 25. The sponsor balance should fall to RM 275. Check the ledger and use Reset demo before exploring the manual steps. Reset clears all simulated changes.

## Try the workflow

1. Choose a cause and watch its campaign move to the front.
2. Sponsor a finish with RM 150. The RM 40 gap closes and the sponsor has RM 150 left. Compare the preview under both priorities before applying.
3. Open Add a shelter campaign. Enter a name, goal RM 50 and one day left. Give it RM 25. Set the sponsor round to RM 25 and choose most goals completed. Confirm the new campaign reaches RM 50.
4. Try a negative gift, an amount larger than the gap and a budget larger than the sponsor balance. Check that balances stay unchanged.

## Reproduce

Run PawStoryAllocation.ipynb top to bottom in Python 3 with no data downloads. The coefficient order is intercept, topic match, reciprocal days, fraction unfunded. The interface sorts on the logit, which has the same order as the predicted probability. If retrained, update the weights in index.html. The optional UI tests use Node 24. Run npm install --ignore-scripts and npm test in this directory. The tests extract the matching engine directly from the demo, check 2,000 random pools against exhaustive enumeration, and exercise checkout in jsdom.

## Deployment boundary

All pledges and shelter profiles are fictional, in-memory examples. There is no persistence or transfer of money. Production requires verified recipients, a sponsor contract, authoritative budgets and a payment processor. Never put a secret in the HTML. The public demo can be run without a backend. No PetFinder.my website data was collected.
