import assert from 'node:assert/strict';
import test from 'node:test';
import { FIXED_THEME_ID, THEMES } from '../src/config/themes.js';
import { Experience } from '../src/scene/Experience.js';

test('the scene keeps the fixed violet theme when another valid theme is requested', () => {
  const experience = Object.create(Experience.prototype);
  experience.themeId = FIXED_THEME_ID;
  experience.targetTheme = THEMES[FIXED_THEME_ID];
  experience.photoWall = { setThemeAccent() { assert.fail('theme must not change'); } };
  experience._emitStatus = () => {};

  experience.setTheme('pinkGold');

  assert.equal(experience.themeId, FIXED_THEME_ID);
  assert.equal(experience.targetTheme, THEMES[FIXED_THEME_ID]);
});
