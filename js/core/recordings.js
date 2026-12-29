// Recorded voices for the kids' story books. Every page's words have their own small sound file in
// voices/stories, made ahead of time (tools/voices).

// A file name made from the words themselves (the cyrb53 hash). When the words change, so does the
// name, and an old recording can never play over new words.
export function recordingName(words) {
  let [a, b] = [0xdeadbeef, 0x41c6ce57];
  for (let i = 0; i < words.length; i++) {
    const c = words.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

export const storyRecording = (words) => `voices/stories/${recordingName(words)}.m4a`;

// The books of the Bible whose story books are all recorded. The speaker shows only on these.
const RECORDED = ["GEN", "DAN", "JON"];

// Whether a story book, named like "JON.1", can be read out loud.
export const hasRecording = (id) => RECORDED.includes(id.split(".")[0]);
