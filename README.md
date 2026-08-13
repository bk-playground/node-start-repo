# Base58 for TypeScript

A dependency-free Bitcoin-alphabet Base58 encoder and decoder.

## Usage

```ts
import { decodeBase58, encodeBase58 } from "start-repo";

const encoded = encodeBase58(new TextEncoder().encode("Hello World"));
// JxF12TrwUP45BMd

const decoded = decodeBase58(encoded);
const text = new TextDecoder().decode(decoded);
// Hello World
```

`decodeBase58` throws a `TypeError` when the input contains a character outside the Base58
alphabet. Empty inputs are supported, and leading zero bytes round-trip as leading `1`
characters.

## Development

```sh
npm test
npm run check
npm run check:fix
npm run build
```

Compiled JavaScript and TypeScript declarations are written to `dist/`.

## Publishing

Before publishing, replace the placeholder `start-repo` package name with an available npm name
and complete the author, repository, and license metadata. Then verify and publish the package:

```sh
npm publish --dry-run
npm publish --access public
```

The `prepublishOnly` script runs linting and tests, while `prepack` builds the files included in the
package.
