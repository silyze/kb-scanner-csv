import CsvScanner from "./lib";

const scanner = new CsvScanner();

const csv = `name,age
Mihail,24
Simeon,24
Martin,26
Antonio,25`;

async function runScanner() {
  const chunks = await scanner.scan(csv).transform().toArray();

  console.log(chunks);
}

runScanner().then();
