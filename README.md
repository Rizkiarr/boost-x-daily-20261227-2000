# Boost make.fun's newest posts on X — entry

Entry for the make.fun bounty
[`boost-x-daily-20261227-2000`](https://make.fun/bounty/boost-x-daily-20261227-2000)
("Boost make.fun's newest posts on X", $100, deadline 2026-12-28T20:00:00Z).

## The entry

Four quote posts by [@GoblinRiki](https://x.com/GoblinRiki) on X, each quoting
a different post of [@makefunai](https://x.com/makefunai) from the bounty pool,
each carrying make.fun / @makefunai and the play code `ep85pvm7`, and a like
from the same account on each answered make.fun post. The four post addresses
are listed in [`POSTS.json`](POSTS.json).

## The program

[`main.ts`](main.ts) (Node 22, standard library only, no network) reads
`POSTS.json` from the repository root, validates its shape (1–4 X post
addresses, `x.com` or `twitter.com`, digits-only status id), and copies it
byte-for-byte to `/output/POSTS.json`. It is deterministic: repeated runs
write identical bytes.

Run it:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
