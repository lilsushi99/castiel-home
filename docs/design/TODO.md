# Castiel Launch TODO (Hidden / Unconfirmed Items)

All visible `[CONFIRM]` markers have been removed from the UI. Fill in and confirm the items below before launch.

## For Cleaners FAQ (`/for-cleaners`)
- **Who can apply?** Confirm minimum age and local experience requirements.
- **Do agencies qualify?** Confirm team onboarding terms and revenue split.
- **How are jobs matched?** Confirm assignment priority rules.
- **When and how do I get paid?** Confirm exact payout settlement window and any fees.
- **Do I need my own supplies?** Confirm whether cleaners bring basic supplies or use household-provided items, and whether starter kits are offered.

## Cleaner Showcase Placeholders (`/for-cleaners`)
- Replace placeholder cleaner records (`Mary`, `James`, `Titi`) in `src/pages/ForCleanersPage.tsx` with real, consenting cleaners and verified portraits sourced from Pexels/Unsplash or owned photography.
- Set `verified` from real NIN/reference verification status before displaying the verification badge.

## Become a Partner (`/become-a-partner`)
- Supply co-founder portrait for **Dominion** (`CASTIEL_CONFIG.founders[0].photoSrc` in `src/lib/config.ts`) to replace the temporary bright home photo (`castiel_about_living_1798663587044.jpg`).
- Add real profile URLs (with full paths) for Dominion's social links in `src/lib/config.ts` so the social icon card displays on the photo overlay.
- Confirm real, verifiable business metrics before adding any numbers:
  - City-level market sizing
  - Active households and retention figures
  - Cities currently operating
  - Verified cleaners and active plans
  - Fundraising stage, target round size, and allocation breakdown

## Company Page (`/company`)
- Replace temporary generated portrait placeholders in `CASTIEL_CONFIG.founders` (`src/lib/config.ts`) with real founder photographs before launch:
  - **Dominion Castiel (Co-founder):** `src/assets/images/founder_dominion_1798838096088.jpg` (temporary placeholder)
  - **Adedotun Deuel (Head of Operations):** `src/assets/images/founder_adedotun_1798838094698.jpg` (temporary placeholder)
