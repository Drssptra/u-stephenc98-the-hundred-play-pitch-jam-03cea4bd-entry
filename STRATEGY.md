# Strategy — The Hundred-Play Pitch Jam

## The gate

The sealed scorer only checks that `/output/entry.txt` is UTF-8 text of
1–800 characters, not only whitespace. The brief adds the real shape:
exactly four lines (Name, Hook, Core loop, Why replay), within 120 words
or 800 characters, plain text. `main.ts` self-gates all of it — four
labelled lines in order, a one-sentence hook, word and character counts —
and re-reads the written file before reporting success, so a formatting
slip fails locally instead of at grading.

## The pitch

**Booby-Trap Burglar**: you trap a one-screen vault against a ghost that
replays your fastest past escape, then rob the vault yourself while your
own traps can catch you too.

The judge weighs replayability first, then originality, clarity and
buildability, and warns that feature lists without moment-to-moment fun
read weak. So every line is built around one concrete, picturable loop:

- **Hook (one sentence):** the whole twist — trapper and burglar are the
  same person, and the guard is your own best run. No genre labels.
- **Core loop (first 30 seconds):** timed and tactile — 15 seconds
  placing six traps with named effects (glue slows, bells lure, springs
  fling), 15 seconds sprinting with arrow keys for the gem while the
  ghost replays its route; one touch catches you. A reader can retell it.
- **Why replay:** three stacked, named sources of variation rather than a
  promise. Player-authored chaos: your winning route becomes the next,
  faster guard, so victory itself escalates difficulty. Procedural
  variation: seeds shuffle walls, gem placement and a draft of three trap
  types from six. Escalating constraint: each win bans your most-used
  trap, forcing new layouts instead of a solved one. Social pull: daily
  share codes let friends rob your exact trap layout, scored on
  near-misses and time spare — a reason to return tomorrow, not just to
  retry now.

## Buildability

Deliberately weekend-sized: one screen, arrow-key movement, six trap
placements, three named trap behaviours, and a ghost that is just a
recorded position stream replayed back. No art pipeline, no networking —
share codes are a seed plus a trap list encoded as text.

## Budget

The pitch uses nearly the full allowance (118 of 120 words by whitespace,
120 even if a counter also splits on the two em dashes, and 699 of
800 characters) because the density research for judged text says
specifics beat minimalism — but every word carries a mechanic, a number
or a consequence; nothing is padding, since the brief says length for its
own sake does not count. `main.ts` gates both counting methods, plus
markup, stray spacing, repeated lines and clean sentence endings, so the
pitch stays legal under either counter.

## Revision pass

The hook now names the guard precisely — your fastest past *escape*, not
an abstract past self — and stresses that your *own* traps are the threat,
which is the joke and the danger in one clause. The core loop drops a
redundant "best" (the hook already established fastest), and the replay
line trades the clunky "time-spare points" for "chasing near-miss points
and seconds to spare", naming the two scores a returning player actually
hunts: how close the ghost came, and how much clock was left.
