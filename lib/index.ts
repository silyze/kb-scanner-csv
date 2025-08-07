import { AsyncReadStream, AsyncTransform } from "@mojsoski/async-stream";
import { DocumentScanner } from "@silyze/kb";
import TextScanner, { TextScannerConfig } from "@silyze/kb-scanner-text";
import { Readable } from "stream";
import csv from "csv-parser";

export default class CsvScanner extends DocumentScanner<string> {
  #textScanner: TextScanner;
  #options?: csv.Options;

  constructor(config?: TextScannerConfig & csv.Options) {
    super();
    this.#textScanner = new TextScanner(config);
    this.#options = config;
  }

  scan(input: string): AsyncReadStream<string> {
    return AsyncTransform.from(
      (async () => {
        const results: object[] = [];
        await new Promise<void>((resolve) =>
          Readable.from(input.trim())
            .pipe(csv(this.#options))
            .on("data", (data) => results.push(data))
            .on("end", () => resolve())
        );

        const cleaned = results
          .map((row) =>
            Object.entries(row)
              .map(([key, value]) => `${key}=${JSON.stringify(value)}`)
              .join(",")
          )
          .join("\n");

        return this.#textScanner.scan(cleaned);
      })()
    );
  }
}
