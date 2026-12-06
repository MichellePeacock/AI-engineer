// TODO 1: split text into overlapping chunks of words.
//   - words are separated by any whitespace; ignore empty strings
//   - each chunk has at most maxWords words, joined with single spaces
//   - each new chunk starts (maxWords - overlap) words after the previous one,
//     so neighbouring chunks share `overlap` words
//   - stop once a chunk reaches the last word: no empty or duplicate chunks at the end
//   - empty text gives []
//   - throw new Error("overlap must be smaller than maxWords") if it isn't
function chunkText(text, { maxWords = 120, overlap = 20 } = {}) {
  return [];
}

module.exports = { chunkText };
