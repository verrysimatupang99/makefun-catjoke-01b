// Four Seconds CLI
// Prints a cat joke, with optional uppercase emphasis.

const line = 'My cat sat on my keyboard for four seconds and refactored better than our senior dev.';
const parsedFlags = parseFlags(process.argv.slice(2));

function renderLine(shout) {
  if (shout) {
    return line.toUpperCase();
  }

  return line;
}

function parseFlags(args) {
  const flags = new Set();
  let parsingOptions = true;

  for (const arg of args) {
    if (parsingOptions && arg === '--') {
      parsingOptions = false;
      continue;
    }

    if (parsingOptions && arg.startsWith('--')) {
      flags.add(arg);
    }
  }

  return flags;
}

function hasFlag(flag) {
  return parsedFlags.has(flag);
}

function usage() {
  return [
    'Usage: node main.ts [--shout] [--help]',
    '',
    'Options:',
    '  --shout  Print the line in uppercase.',
    '  --help   Show this usage message.',
  ].join('\n');
}

function main() {
  if (hasFlag('--help')) {
    console.error(usage());
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
