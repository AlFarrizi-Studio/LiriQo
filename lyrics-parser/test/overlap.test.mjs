import test from "node:test";
import assert from "node:assert/strict";
import { parseTTML } from "../src/ttml.js";
import { parseYrc, normalizedTrackToLyrics } from "../src/provider-formats.js";

test("TTML lead lines and non-background parts stop at the next lead line start", () => {
  const ttml = '<tt xmlns="http://www.w3.org/ns/ttml" xmlns:ttm="http://www.w3.org/ns/ttml#metadata"><body><div begin="0s" end="10s">'
    + '<p begin="1s" end="4s"><span begin="1s" end="2s">Hello</span> <span begin="2s" end="4s">world</span></p>'
    + '<p begin="3s" end="5s"><span begin="3s" end="5s">Next</span><span ttm:role="x-bg"><span begin="4s" end="6s">(bg)</span></span></p>'
    + '</div></body></tt>';
  const parsed = parseTTML(ttml, { instrumentalGapMs: 0 });
  const lead = parsed.lyrics.filter((line) => !line.isInstrumental);
  assert.equal(lead.length, 2);
  assert.equal(lead[0].startTimeMs, 1000);
  assert.equal(lead[0].durationMs, 2000);
  assert.ok(lead[0].startTimeMs + lead[0].durationMs <= lead[1].startTimeMs);
  const bg = lead[1].parts.find((part) => part.isBackground);
  assert.equal(bg.startTimeMs, 4000);
  assert.equal(bg.durationMs, 2000);
});

test("YRC lines clamp to the next line start without mutating word ends needlessly", () => {
  const timed = parseYrc("[1000,5000](1000,300,0)Hello (1300,3700,0)world\n[3000,1000](3000,400,0)Next");
  assert.equal(timed[0].end, 3000);
  assert.equal(timed[1].end, 4000);
  assert.deepEqual(timed[0].words.map((word) => word.end), [1300, 3000]);
  assert.equal(timed[1].words[0].end, 3400);
});

test("normalized tracks clamp lead lines and words without mutating the input", () => {
  const track = {
    provider: "netease",
    timed: [
      { id: 0, text: "One", start: 1000, end: 5000, words: [{ text: "One", start: 1000, end: 5000, id: 0 }] },
      { id: 1, text: "Two", start: 3000, end: 4500 },
    ],
  };
  const snapshot = JSON.stringify(track);
  const parsed = normalizedTrackToLyrics(track, { instrumentalGapMs: 0 });
  assert.equal(parsed.lyrics.length, 2);
  assert.equal(parsed.lyrics[0].durationMs, 2000);
  assert.equal(parsed.lyrics[0].parts[0].startTimeMs + parsed.lyrics[0].parts[0].durationMs, 3000);
  assert.ok(parsed.lyrics[0].startTimeMs + parsed.lyrics[0].durationMs <= parsed.lyrics[1].startTimeMs);
  assert.equal(JSON.stringify(track), snapshot);
});
