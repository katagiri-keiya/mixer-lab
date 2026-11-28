import assert from "node:assert/strict";
import test from "node:test";
import { setLanguage, t } from "../js/i18n/index.js";

test("mixer ARIA state descriptions are localized without changing hardware labels", () => {
  setLanguage("ja");
  assert.equal(t("ui.aria48v", "fallback", { channel: "07", state: t("ui.stateOff", "off") }), "チャンネル07の48V：オフ");
  assert.equal(t("ui.ariaPolarity", "fallback", { channel: "07", state: t("ui.stateNormal", "normal") }), "チャンネル07の極性：通常");
  assert.equal(t("ui.ariaEq", "fallback", { channel: "07", what: "EQ", state: t("ui.stateBypassed", "off, bypassed") }), "チャンネル07のEQ：オフ（バイパス中）");
  assert.equal(t("ui.ariaMainAssign", "fallback", { channel: "07", label: "MAIN LR", state: t("ui.stateMainOn", "on, in the main mix") }), "チャンネル07のMAIN LR：オン（MAINミックス）");
  assert.equal(t("ui.ariaSelectChannel", "fallback", { channel: "01" }), "チャンネル01を選択して編集");
});

test("mixer ARIA translations retain the existing English mode", () => {
  setLanguage("en");
  assert.equal(t("ui.aria48v", "fallback", { channel: "07", state: t("ui.stateOff", "off") }), "Channel 07 48V: off");
  assert.equal(t("ui.ariaPolarity", "fallback", { channel: "07", state: t("ui.stateNormal", "normal") }), "Channel 07 polarity: normal");
  assert.equal(t("ui.ariaSelectChannel", "fallback", { channel: "01" }), "Select channel 01 to edit it");
});

