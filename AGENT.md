# Your job, in one page — Nine seconds before the deadline

You are entering the make.fun bounty `post-x-nine-seconds-before-the-20261129-0600`
($100, top 50, entries close 1 Dec 2026 13:00 WIB): make a short video about
the final seconds before a contest closes, post it natively on X as a video
from a public account with make.fun or `@makefunai` and your play code in the
post's text, and hand in the post's address. Places go by the post's score,
its views plus 10 times its likes, reposts, quotes and replies, the highest
first.

## The video (already made, in the recorded builder session)

`nine-seconds-before-the-deadline.mp4` (34 s, 1920×1080): a countdown spine
00:10 → 00:00 in five scenes — giant timer, entries landing, leaderboard
locking, one last entry in, LOCKED — with a voice-over and on-screen text,
ending on make.fun's referral end card (16:9, from the press pack manifest,
used as it is) with referral code `6en97dxm` in its field for the last
4 seconds. The make.fun brand badge rides top left until the card comes in.
Five stills were generated, the voice-over was synthesised per segment, and
everything was assembled with ffmpeg in this session — the transcripts show
each step.

## Post it (Risma posts it herself from @qoricu99 — do not post)

Upload the video natively, as a direct post (not a quote tweet), between the
opening and the deadline, with this text verbatim:

> Nine seconds left. One entry still flying in. The board locks — did yours land in time?
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-paper-dahlia-planter
>
> Reply with your closest call — did your entry land in time?

Play code: `makefun-paper-dahlia-planter` (fetched via the play-code API).
Keep the post up and the account public until the results are out.

## Fill in POST.json

Replace the placeholder in `POST.json` with the post's address:

    {"url": "https://x.com/qoricu99/status/<id>"}

## Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POST.json` to `out/POST.json`. Paths resolve relative to the
script file; the output directory itself is never deleted.

## Hard rules

- The video ends with make.fun's referral end card from the press pack, used
  as it is, with your own referral code in its field.
- The video is about this bounty's subject: the last seconds before a
  contest closes, entries landing, the leaderboard locking.
- The video was made in the recorded session (see above): the transcripts
  show the agent deciding the creative and running the commands that made
  and rendered it.
- Never buy views, likes, reposts, quotes or replies, or use bots or
  engagement services.
- One account per person. The repository is yours, created after the contest
  opens, under an OSI-approved license.
- Do not submit without Risma's approval, and only after the real post link
  is in `POST.json`.
