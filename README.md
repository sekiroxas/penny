# Penny, a money coach for new savers

Penny is a friendly gold coin who helps high school grads in Canada start saving. You chat with her, and she builds a dashboard called Payday HQ around your paycheque.

**Live demo:** https://penny-coach.netlify.app

<img width="1882" height="865" alt="image" src="https://github.com/user-attachments/assets/fcabf055-7a53-4659-a5e5-94c92711edf5" />


## What it does

- **Quick setup chat.** Penny asks your name, age, how often you get paid and how much, then builds a plan around it.
- **Payday HQ dashboard.** A live countdown to payday, fun money left this pay period, and a pace chart that shows if you're ahead or behind.
- **Your plan.** Splits each paycheque into savings, debt payment, spending and what's left for you. You can edit it any time.
- **Spending log.** Tap any day to log what you spent, or tell Penny in chat ("I spent 20 on pizza").
- **Savings goal.** Set a goal like a laptop, log savings, and see a payoff estimate.
- **Debt payoff tracker.** Add a credit card, student loan or other loan. Penny estimates a payoff month and the interest you'd pay, and builds the payment into your plan. You can log payments in chat ("I paid $50 on my credit card").
- **Lessons with quizzes.** Short lessons on paying yourself first, TFSAs, FHSAs, compound interest, ETFs and paying off debt.
- **Smart answers.** Ask Penny anything about money. She answers using Claude and knows your plan, goal and debts.
- **Five themes.** Classic, Sunset, Neon Night, Bubblegum and Meadow, plus outfits for Penny.

Penny also works offline from the chat. If the smart answers are unavailable, she switches to built-in answers instead of breaking.

## How it's built

- **Front end:** one HTML file with plain CSS and JavaScript. No framework and no build step.
- **Saving data:** everything is stored in the browser with `localStorage`. There are no accounts, and nothing is sent to a database.
- **Back end:** a small serverless function (`api/chat.js`) that calls the Claude API. A Netlify adapter in `netlify/functions` runs the same code.
- **Hosting:** Netlify, deployed from this repo. Every commit redeploys.

## Keeping the API key safe and the cost low

The API key lives only in a Netlify environment variable. It is never in this repo or in the page.

The function limits how much it can be used:
- Per person: 12 messages per 10 minutes and 40 per day.
- Everyone combined: 300 messages per day.
- Only requests from the site's own address are accepted.
- Replies are capped in length, and chat history is capped at 20 short messages.
- A kill switch (`PENNY_DISABLED=1`) turns smart answers off right away.

Limits can be changed with environment variables. Optional Upstash Redis keeps the counters across server restarts.

## Run your own

See [DEPLOY.md](DEPLOY.md) for step-by-step setup on Netlify. In short:

1. Get an Anthropic API key and set a spending limit.
2. Put this folder in a GitHub repo.
3. Deploy it on Netlify and add `ANTHROPIC_API_KEY` and `ALLOWED_ORIGIN` as environment variables.

To try it locally without a key, open `index.html` in a browser. Penny will use her built-in answers.

## Disclaimer

Penny gives general money education, not personalized financial advice.
