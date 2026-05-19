# First Build Verification

Date: 2026-05-19

## Commands

- `npm test`: passed, 7 test files and 10 tests.
- `npm run build`: passed.
- `npm run dev`: served the local site at `http://localhost:5173/`.

## Browser QA

- Desktop 1440 x 900: passed.
- Tablet 820 x 1180: passed.
- Mobile 390 x 844: passed.

## Checked Pages

- `/`
- `/articles`
- `/articles/rainy-night-sleep-rituals`
- `/tools`
- `/about`

## Interaction Checks

- Article search filters results for `洋甘菊`.
- Breathing tool changes to the active state after clicking `开始呼吸`.
- Mood note accepts local text input.

## Notes

The first build preserves the approved original countryside natural-healing direction, keeps monetization surfaces quiet, and avoids protected names, characters, settings, or recognizable compositions.

Responsive QA used browser-controlled viewports at 1440 x 900, 820 x 1180, and 390 x 844. All checked pages reported no horizontal overflow.
