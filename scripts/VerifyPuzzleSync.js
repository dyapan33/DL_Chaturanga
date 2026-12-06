'use strict';

// Verifies data/PuzzleBank.json stays byte-aligned with the PuzzleBank array in JS/Puzzles.js.
// Run manually after editing the bank: node scripts/VerifyPuzzleSync.js
const Fs = require('fs');
const Path = require('path');
const Vm = require('vm');

const RepoRoot = Path.join(__dirname, '..');
const SourcePath = Path.join(RepoRoot, 'JS', 'Puzzles.js');
const JsonPath = Path.join(RepoRoot, 'data', 'PuzzleBank.json');
const Anchor = 'const PuzzleBank = [';

// Finds the index just past the ']' that closes the array opened at StartIndex,
// skipping brackets that appear inside string literals.
function FindArrayEnd(Text, StartIndex) {
    let Depth = 0;
    let Quote = null;
    for (let Index = StartIndex; Index < Text.length; Index += 1) {
        const Char = Text[Index];
        if (Quote) {
            if (Char === '\\') {
                Index += 1;
            } else if (Char === Quote) {
                Quote = null;
            }
            continue;
        }
        if (Char === '\'' || Char === '"' || Char === '`') {
            Quote = Char;
            continue;
        }
        if (Char === '[') {
            Depth += 1;
            continue;
        }
        if (Char === ']') {
            Depth -= 1;
            if (Depth === 0) {
                return Index + 1;
            }
        }
    }
    return -1;
}

function Fail(Message) {
    console.error(`FAIL: ${Message}`);
    process.exit(1);
}

const SourceText = Fs.readFileSync(SourcePath, 'utf8');
const AnchorIndex = SourceText.indexOf(Anchor);
if (AnchorIndex === -1) {
    Fail(`Could not locate '${Anchor}' in ${SourcePath}`);
}

const ArrayStart = AnchorIndex + Anchor.length - 1;
const ArrayEnd = FindArrayEnd(SourceText, ArrayStart);
if (ArrayEnd === -1) {
    Fail('Could not find the closing bracket of the PuzzleBank array.');
}

const ArrayLiteral = SourceText.slice(ArrayStart, ArrayEnd);
let SourceBank;
try {
    SourceBank = Vm.runInNewContext(`(${ArrayLiteral})`, {});
} catch (Error) {
    Fail(`Failed to evaluate the PuzzleBank literal: ${Error.message}`);
}

const JsonBank = JSON.parse(Fs.readFileSync(JsonPath, 'utf8'));

if (!Array.isArray(JsonBank)) {
    Fail('data/PuzzleBank.json does not contain a top-level array.');
}
if (SourceBank.length !== JsonBank.length) {
    Fail(`Length mismatch: JS/Puzzles.js has ${SourceBank.length} puzzles, data/PuzzleBank.json has ${JsonBank.length}.`);
}

for (let Index = 0; Index < SourceBank.length; Index += 1) {
    const Left = JSON.stringify(SourceBank[Index]);
    const Right = JSON.stringify(JsonBank[Index]);
    if (Left !== Right) {
        console.error(`FAIL: Divergence at index ${Index}.`);
        console.error(`  JS/Puzzles.js:        ${Left}`);
        console.error(`  data/PuzzleBank.json: ${Right}`);
        process.exit(1);
    }
}

console.log(`OK: ${SourceBank.length} puzzles match between JS/Puzzles.js and data/PuzzleBank.json.`);
process.exit(0);
