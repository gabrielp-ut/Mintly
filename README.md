# Mintly

Responsive personal-finance web app built with React + Vite. The default interface is white + mint green and works on desktop and mobile.

## Included
- Dashboard with received income, committed expenses, available money and pie chart.
- One-time income, expenses, savings and investments.
- Daily, weekly and monthly recurring transactions.
- Scheduled expenses reserve money before they happen.
- Scheduled income only counts once its date is reached.
- Single-day recurring exceptions: skip or override one occurrence.
- Savings goals and progress bars.
- Spanish / English UI.
- User-defined savings and investment targets with deterministic cent rounding; usable percentage is the complement.
- Local demo mode via localStorage.
- Supabase-ready schema with Row Level Security for per-user data isolation.

## Run locally
```bash
npm install
npm run dev
```

## Replace your current Vite source
If you already created `personal-finance`, copy this project's `src/`, `index.html`, `vite.config.js` and dependencies into your existing folder, then run `npm install`.

## Supabase sync setup
1. Create a Supabase project.
2. In SQL Editor, run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local`.
4. Add your Project URL and Publishable Key:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```
5. Restart `npm run dev`.

In development, missing environment variables enable explicitly labeled local demo mode. Production blocks application access if configuration is missing; the public landing remains available. With both variables configured, authentication is required and the frontend reads and writes the five Supabase tables. Authenticated financial data is never persisted to the demo storage key.

For a new empty project, review and apply `supabase/schema.sql`, then the incremental migrations. For an existing database, do not rerun the initial schema: follow [the incremental update guide](docs/database-update.md). The current client needs `supabase/migrations/20261222_financial_integrity.sql` for atomic deletes and goal allocation. No remote migration is performed automatically. The functions, triggers and RLS must be verified in an authorized test project before production.

The Settings page can import an existing local dataset after login. Import preserves cloud settings, remaps IDs per account, uploads parent recurrences before their children and supports retrying partial imports. Import is not an atomic database transaction.

## Financial behavior
- Available Money includes the accumulated net balance of all prior months as opening capital. Current-month income stays separate. Past savings, investments, expenses and recurring exceptions are respected; deficits also carry forward. Editing historical transactions recalculates the opening balance. No synthetic income rows are created.
- Future income, one-time or recurring, counts only on its date.
- All expenses in the month reserve money, including future commitments.
- One-time savings and investments reduce available money when registered. Recurring savings and investments count when due.
- Materialized recurring occurrences are counted once.
- Monthly recurrences on days 29–31 use the last available day in shorter months.
- Expenses includes a switch to show all recurring transaction types. Each occurrence can be skipped, restored or have its amount changed without editing the series.
- Savings and investments accumulate across months. History shows monthly totals separately, with collapsible transaction lists. Savings also shows contributions per month.
- Goals share the real accumulated savings pool. Users set their desired balance for each goal in Allocate savings; totals cannot exceed real savings; genuine excess above an individual target is preserved. This allocation is not another savings transaction and does not reduce Available Money again. If historical savings are corrected downward, displayed allocations shrink proportionally, never exceeding the real pool; save a reviewed distribution to persist it. Legacy manual goal balances are treated as allocation requests, not extra savings.
- Configurable savings and investment percentages drive monthly suggestions based only on received income, excluding opening capital and future income. Their sum may be below 100%; the remaining percentage is stored automatically for compatibility. Suggestions do not create transfers. Changing currency changes formatting, without converting amounts.

## Verification
Run `npm test` for financial/date regression tests and `npm run build` for the production build. Live authentication, RLS isolation with two accounts, Realtime across devices and responsive layouts still require integration/browser verification.

## Important privacy boundary
Do not store card numbers, bank account numbers, government IDs, brokerage credentials or passwords in this app.

## Working instructions

Read [CODEX-INSTRUCTIONS.md](CODEX-INSTRUCTIONS.md) and [current decisions](docs/decisions.md) together. The latter preserves approved behavior where the master document conflicts with the owner’s decisions.

The same selected month is retained across application routes. Calendar “today” uses America/Guayaquil. The expense chart groups committed monthly expenses by category and links to matching rows. Its textual legend includes amounts and percentages.

Financial forms accept `2,75` and `2.75`; ambiguous or extra-decimal input is rejected. Create retries retain their UUID, confirmed saves are separated from failed refreshes, and transaction edits check the original values. Local tests exercise these paths with fakes; they do not certify Supabase integration or browser accessibility.
