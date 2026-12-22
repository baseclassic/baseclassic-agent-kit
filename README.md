# Base Classic Agent Kit

Post-quantum infrastructure for Base: encrypted transaction reviews, agent payment controls, verifiable receipts and private AI.

## Try a Capsule
```bash
npm install @baseclassic/capsules
npx baseclassic verify --network base
```

## What you can build
| Build | Check |
|---|---|
| ETH checkout on mainnet | Recipient and amount before signing, settlement after |
| Wallet approval screen | Stop signing if reviewed bytes changed |
| Agent payment controls | Trusted recipient and spending limit |
| Payment recovery | Match a saved review to a finalized payment |

## How a Capsule protects an ETH payment
1. Encrypt locally. The app encrypts the unsigned payment and rules for the sealed worker.
2. Review in sealed hardware. The worker checks recipient, amount and fee, then signs the review.
3. Sign in your wallet. Signing stops if one reviewed byte changed.

## Docs
- [Mainnet payments](docs/mainnet-payments.md)
- [React hook](docs/react.md)
- [Agent payments](docs/agents.md)

## Development
```bash
npm test
node examples/review.mjs
node bin/baseclassic.js verify
```

## Publishing to npm

This package is not published yet. The install command above works only
after the first publish. To publish:

1. Own the `@baseclassic` npm scope: create or claim the npm organization
   `baseclassic` with the publishing account. Without scope ownership the
   publish is rejected. Decide the final package name first: this repo
   declares `@baseclassic/agent-kit`, while the website advertises
   `@baseclassic/capsules`; publish under one name and align the other.
2. Replace the `OWNER/REPO` placeholders in `package.json`
   (`repository`, `bugs`, `homepage`) with the real GitHub repository.
3. Bump `version` in `package.json` for every release; npm rejects
   republishing an existing version.
4. Verify the tarball contents before publishing:

   ```bash
   npm test
   npm pack --dry-run
   ```

   The `files` whitelist ships `src`, `bin`, `docs`, `examples`,
   `README.md` and `LICENSE` only.
5. Log in and publish as a public scoped package:

   ```bash
   npm login
   npm publish --access public
   ```
6. Confirm the release is live and installable:

   ```bash
   npm view @baseclassic/agent-kit version
   npm install @baseclassic/agent-kit
   npx baseclassic verify --network base
   ```

## Repository

https://github.com/baseclassic/baseclassic-agent-kit

Website: https://baseclassic.online
