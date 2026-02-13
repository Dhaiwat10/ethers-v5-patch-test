# ethers-v5-patch-test

Minimal test fixture that verifies [`@ensdomains/ethers-patch-v5`](https://github.com/ensdomains/ethers-patch) works correctly with ethers v5.

Used for ENSv2 readiness detection — confirms ENSIP-19 (multichain primary names) and ENSIP-23 (UniversalResolver) support via the monkeypatch.

## Run

```sh
bun run index.ts
```
