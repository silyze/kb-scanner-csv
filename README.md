# @silyze/kb-scanner-csv

**CSV implementation of `DocumentScanner<T>` for `@silyze/kb`**, built on top of `csv-parser` and `@silyze/kb-scanner-text`.

## Features

- Parses CSV strings into structured rows.
- Converts rows into readable text format.
- Uses token-based chunking via `TextScanner` for embedding compatibility.
- Fully async via `AsyncReadStream` and `AsyncTransform`.

## Installation

```bash
npm install @silyze/kb-scanner-csv
```

## Usage

```ts
import CsvScanner from "@silyze/kb-scanner-csv";

const scanner = new CsvScanner();

const csv = `name,age
Mihail,24
Simeon,24`;

async function run() {
  const chunks = await scanner.scan(csv).transform().toArray();

  console.log(chunks);
}

run().then();
```

## Configuration

`CsvScanner` supports the same configuration options as `TextScanner`, plus any options from [`csv-parser`](https://www.npmjs.com/package/csv-parser):

```ts
type CsvScannerConfig = TextScannerConfig & csv.Options;
```

Examples:

- `tokensPerPage`: Number of tokens per chunk (default: 512).
- `overlap`: Chunk overlap (e.g., `0.5` for 50%).
- `model`: OpenAI model passed to `tiktoken`.
- `separator`: CSV column separator (e.g., `;` or `,`).

## How it works

1. Accepts a CSV string as input.
2. Parses rows using `csv-parser`.
3. Converts each row to a key=value string.
4. Joins all rows into a single text block.
5. Scans and chunks it using `TextScanner`.

This allows structured tabular data to be processed and embedded similarly to raw text, enabling it to work seamlessly in the `@silyze/kb` pipeline.

## Example Output

For the input:

```csv
name,age
Mihail,24
Simeon,24
```

Output after scan and transform may be:

```ts
['name="Mihail",age="24"\nname="Simeon",age="24"'];
```

The text will be chunked based on your configured token size and overlap.
