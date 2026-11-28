import assert from "node:assert/strict";
import test from "node:test";
import { setLanguage, sourceText, t } from "../js/i18n/index.js";
import { SOURCES_BY_ID } from "../audio/source-manifest.js";

test("listening and audio status text is localized", () => {
  setLanguage("ja");
  assert.equal(t("ui.silent", "silent"), "無音");
  assert.equal(t("ui.audioStartPrompt", "Press Start Audio to begin."), "再生を押すと試聴できます。");
  assert.equal(t("ui.musicSections.Verse, no drums yet"), "歌い出し、ドラムはまだ入らない");
  assert.equal(sourceText(SOURCES_BY_ID["pno-l"], "name"), "ピアノ用マイクL（低音側）");
  assert.equal(sourceText(SOURCES_BY_ID["pno-r"], "device"), "ピアノ内部のマイク（高音側）");
});

test("listening and source text retain English mode", () => {
  setLanguage("en");
  assert.equal(t("ui.silent", "silent"), "Silent");
  assert.equal(t("ui.audioStartPrompt", "Press Start Audio to begin."), "Press Start Audio to begin.");
  assert.equal(sourceText(SOURCES_BY_ID["pno-l"], "name"), "Piano mic L (low strings)");
});

