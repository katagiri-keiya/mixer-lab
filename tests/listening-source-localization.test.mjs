import assert from "node:assert/strict";
import test from "node:test";
import { setLanguage, sourceText, t } from "../js/i18n/index.js";
import { DEFAULT_SONG, SOURCES_BY_ID, useSong } from "../audio/source-manifest.js";

test("listening and audio status text is localized", () => {
  useSong("cme");
  setLanguage("ja");
  assert.equal(t("ui.freePlayConsoleLabel"), "コンソール");
  assert.equal(t("ui.musicSongLabel"), "曲");
  assert.equal(t("ui.musicBandAudioLabel"), "音源");
  assert.equal(t("ui.silent", "silent"), "無音");
  assert.equal(t("ui.audioStartPrompt", "Press Start Audio to begin."), "再生を押すと試聴できます。");
  assert.equal(t("ui.musicSections.Verse, no drums yet"), "歌い出し、ドラムはまだ入らない");
  assert.equal(sourceText(SOURCES_BY_ID["pno-l"], "name"), "ピアノ用マイクL（低音側）");
  assert.equal(sourceText(SOURCES_BY_ID["pno-r"], "device"), "ピアノ内部のマイク（高音側）");
  assert.equal(sourceText(SOURCES_BY_ID["cme-pno-l"], "name"), "ピアノ用マイクL（ペンシルコンデンサー）");
  assert.equal(sourceText(SOURCES_BY_ID["cme-pno-r"], "device"), "グランドピアノ内のペンシルコンデンサーマイク（サブスネーク4）");
  useSong(DEFAULT_SONG);
});

test("listening and source text retain English mode", () => {
  useSong("cme");
  setLanguage("en");
  assert.equal(t("ui.silent", "silent"), "Silent");
  assert.equal(t("ui.audioStartPrompt", "Press Start Audio to begin."), "Press Start Audio to begin.");
  assert.equal(t("ui.freePlayConsoleLabel"), "Console");
  assert.equal(t("ui.musicSongLabel"), "Song");
  assert.equal(t("ui.musicBandAudioLabel"), "Band audio");
  assert.equal(sourceText(SOURCES_BY_ID["pno-l"], "name"), "Piano mic L (low strings)");
  assert.equal(sourceText(SOURCES_BY_ID["cme-pno-l"], "name"), "Piano mic L (pencil condenser)");
  useSong(DEFAULT_SONG);
});

