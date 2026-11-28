# Putting Penny online with smart answers (Netlify)

You need about 30 minutes and no coding. Do these in order.
Penny works without any of this. She just uses her built-in answers instead of Claude.

## 1. Get an Anthropic API key, with a spending cap
1. Go to console.anthropic.com and sign up.
2. Open Billing, click Buy credits, and add $5.
3. Leave auto-reload OFF. You can never be charged more than the credits you put in.
4. In Settings, find Limits and set a monthly spend limit (like $5). This is your hard cap.
5. Open API Keys, click Create Key, and copy it. You only see it once.
   Treat it like a password. Never paste it into the HTML.

## 2. Put the project on GitHub
1. Make a free account at github.com and create a repository called `penny`.
2. Click "uploading an existing file" and drag in everything in this folder, including
   the `api` and `netlify` folders and `netlify.toml`.
3. Click Commit changes.

## 3. Deploy on Netlify
Do it from GitHub, not by dragging the folder. Dragging doesn't run the chat function.
1. Go to netlify.com and sign up with GitHub.
2. Add new project, then Import an existing project, then pick your `penny` repository.
3. Leave the build settings as they are and click Deploy.
4. Open Project configuration, then Environment variables, and add:
   - `ANTHROPIC_API_KEY` = your key
   - `ALLOWED_ORIGIN` = your site address, like `https://penny-yourname.netlify.app`
     (add your custom domain too, separated by a comma, if you get one)
5. Go to Deploys, then Trigger deploy, so the new variables load.
6. Optional: rename the site in Project configuration so the link looks clean.

## 4. Check it works
Open your link, set up Penny, and ask "what is an ETF?". A natural answer means it worked.
Only short canned answers means the key is missing or wrong. Fix it and redeploy.

## Limits that protect your money
The server enforces these, and a visitor can't change them:
- 12 messages per person per 10 minutes.
- 40 messages per person per day.
- 300 messages per day across everyone. This is the ceiling.
- Only your own site address can call the chat (ALLOWED_ORIGIN).
- Replies are capped at 400 tokens and chats at 20 short messages.
- When a limit is hit, Penny switches to her built-in answers.

At about 40 cents per 1,000 replies, the daily ceiling costs roughly 12 cents.

Change the numbers with environment variables, no code needed:
`PENNY_LIMIT_10MIN`, `PENNY_LIMIT_DAY`, `PENNY_LIMIT_GLOBAL_DAY`.
Set `PENNY_DISABLED` to `1` to switch smart answers off instantly.

## Make the limits stronger (free, optional)
Without this, counters live in memory and reset whenever Netlify restarts the function,
so a determined spammer could get past the per person limits. The global cap and your
Anthropic spend limit still protect you, but this closes the gap.
1. Make a free account at upstash.com and create a Redis database.
2. Copy its REST URL and REST token.
3. In Netlify, add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`, then redeploy.

## Good to know
- Penny uses Claude Haiku. To use another model, set `PENNY_MODEL`.
- Spending logs save in each person's own browser.
- If the key ever leaks, delete it in the Anthropic console and make a new one.
- The `api/chat.js` file also works on Vercel if you ever switch.

