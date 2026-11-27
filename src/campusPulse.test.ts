import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const htmlPath = path.resolve(process.cwd(), 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

test('preserves all required DOM element IDs', () => {
  const requiredIds = [
    'sidebar',
    'mainnav',
    'explorenav',
    'backButton',
    'crumb',
    'roleBadge',
    'roleSwitch',
    'avatar',
    'profileName',
    'view',
    'toast',
    'modalroot',
  ];

  for (const id of requiredIds) {
    assert.ok(
      html.includes(`id="${id}"`),
      `Expected index.html to preserve id="${id}"`,
    );
  }
});

test('preserves all required JS handlers and functions', () => {
  const requiredFns = [
    'switchPreview',
    'setSpace',
    'goBack',
    'toggleTheme',
    'toggleMenu',
    'findGroupNow',
    'showGroupWeekly',
    'startClass',
    'openRegister',
    'saveRegister',
    'sendUpdate',
    'decideUpdate',
    'submitRoomRequest',
    'approveRoomRequest',
    'decideRoomRequest',
    'suggestRoomRequest',
    'filterSchedule',
    'addBus',
    'removeBus',
    'adminPublish',
    'filterRooms',
    'tdFilter',
    'doLogin',
    'doSignup',
    'logout',
    'render',
  ];

  for (const fn of requiredFns) {
    assert.ok(
      html.includes(fn),
      `Expected index.html to preserve function ${fn}`,
    );
  }
});

test('defines organized CSS custom properties, dark mode, and responsive breakpoints', () => {
  const tokens = [
    '--bg:',
    '--surface:',
    '--primary:',
    '--mint:',
    '--space-4:',
    '--radius:',
    '[data-theme="dark"]',
    '@media (max-width: 760px)',
    '@media (max-width: 390px)',
    '@media (prefers-reduced-motion: reduce)',
  ];

  for (const token of tokens) {
    assert.ok(html.includes(token), `Expected CSS to define ${token}`);
  }
});

test('preserves embedded timetable RAW dataset and Supabase integration script', () => {
  assert.ok(html.includes('const RAW=`EN|B1 G1|SUN|1|WE|Khaldi|R21'));
  assert.ok(html.includes('FR|M2 SDL|THU|2|METHODOLOGIE DE RECHERCHE|Bedouhene|S22'));
  assert.ok(html.includes('const SB_URL=\'\',SB_KEY=\'\';'));
});
