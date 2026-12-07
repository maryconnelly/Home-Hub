// Holiday looks for kid mode. Around each holiday the kids' world, game pieces, stickers and confetti switch to a
// holiday version on their own (a grown-up can turn this off). Each kid can still go back to their usual world.
// Every emoji here exists on iOS 12, so the family iPad can show them all. 🎆 and 🎇 are drawn as square pictures,
// so they only go on cards and stickers, never anywhere they float on their own (falling, confetti, buddies).
import { addDays, fromKey, todayKey, toKey } from './dates.js';

const key = (y, m, d) => toKey(new Date(y, m - 1, d));

// Easter Sunday (Gregorian calendar; the "anonymous" algorithm).
export function easter(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

// US Thanksgiving: the fourth Thursday of November.
export function thanksgiving(year) {
  const first = new Date(year, 10, 1);
  return new Date(year, 10, 1 + ((4 - first.getDay() + 7) % 7) + 21);
}

// `when(year)` gives the first and last day ("YYYY-MM-DD", inclusive) the holiday look is on.
// `games` changes the reward games: falling things to catch, critters that peek out, what's hiding in the boxes,
// the box itself, the memory cards and the back of the cards.
export const HOLIDAYS = [
  {
    id: 'valentines', name: "Valentine's Day", emoji: '❤️',
    when: (y) => [key(y, 2, 1), key(y, 2, 14)],
    confetti: ['#ff4d6d', '#ff8fab', '#ffb3c6', '#ffffff', '#c9184a'], shapes: ['❤️', '💕', '💖'],
    avatars: ['🧸', '💘', '🦄', '😻', '🐻', '🌹', '💌', '🦢'],
    stickers: ['❤️', '💕', '💌', '🌹', '🧁', '🍫', '💝', '🌷', '🐻', '💖'],
    games: {
      fall: { items: ['❤️', '💕', '❤️', '💖'], title: 'Catch the hearts!', icon: '💕' },
      critters: ['🐻', '🐰', '🐶', '🐱', '🐹', '🐼'],
      box: '💝', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🧸'],
      pairs: ['❤️', '💌', '🌹', '🧁', '🍫', '🌷', '🐻', '🦄'], back: '💗',
    },
  },
  {
    id: 'stpatricks', name: "St. Patrick's Day", emoji: '🍀',
    when: (y) => [key(y, 3, 1), key(y, 3, 17)],
    confetti: ['#2b9348', '#55a630', '#80b918', '#ffd60a', '#ffffff'], shapes: ['🍀', '☘️', '🌈'],
    avatars: ['🍀', '🐸', '🌈', '🎩', '🐉', '🐢', '🐛', '💰'],
    stickers: ['🍀', '🌈', '💰', '🎩', '💚', '☘️', '🐸', '🌟', '🐞', '🥔'],
    games: {
      fall: { items: ['🍀', '💰', '🍀', '🌈'], title: 'Catch the lucky clovers!', icon: '🍀' },
      critters: ['🐸', '🐰', '🦔', '🐞', '🐛', '🐢'],
      box: '🎩', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🥔'],
      pairs: ['🍀', '🌈', '💰', '🎩', '🐸', '🥔', '🐞', '🌟'], back: '💚',
    },
  },
  {
    // After St. Patrick's Day in the list, so on years they overlap the clovers stay up through the 17th.
    id: 'easter', name: 'Easter', emoji: '🐣',
    when: (y) => { const e = easter(y); return [toKey(addDays(e, -14)), toKey(e)]; },
    confetti: ['#ffd6e8', '#c8f7c5', '#fff3b0', '#cde7ff', '#e4d4ff'], shapes: ['🥚', '🌷', '🐣'],
    avatars: ['🐰', '🐣', '🐥', '🐑', '🦋', '🌷', '🥚', '🐔'],
    stickers: ['🐣', '🐰', '🥚', '🌷', '🐥', '🌸', '🥕', '🐑', '🦋', '🌼'],
    games: {
      fall: { items: ['🥚', '🌸', '🥚', '🌼'], title: 'Catch the eggs!', icon: '🥚' },
      critters: ['🐰', '🐣', '🐥', '🐑', '🐤', '🐿️'],
      box: '🥚', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🥕'],
      pairs: ['🐰', '🐣', '🌷', '🧺', '🥕', '🌸', '🐑', '🦋'], back: '🥚',
    },
  },
  {
    id: 'july4', name: 'Fourth of July', emoji: '🎆',
    when: (y) => [key(y, 6, 27), key(y, 7, 4)],
    confetti: ['#d62828', '#ffffff', '#1d4ed8', '#ffd60a'], shapes: ['⭐', '🎉', '✨'],
    avatars: ['🦅', '🗽', '🎉', '🍉', '🌭', '🦸', '🍦', '🇺🇸'],
    stickers: ['🎆', '🇺🇸', '🎇', '⭐', '🍉', '🌭', '🦅', '🍦', '🗽', '🎉'],
    games: {
      fall: { items: ['⭐', '🌟', '⭐', '✨'], title: 'Catch the stars!', icon: '🌟' },
      critters: ['🦅', '🐶', '🐿️', '🐻', '🐸', '🦝'],
      box: '🧺', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🌽'],
      pairs: ['🍉', '🇺🇸', '🎆', '🌭', '🦅', '🍦', '🍔', '🗽'], back: '⭐',
    },
  },
  {
    id: 'halloween', name: 'Halloween', emoji: '🎃',
    when: (y) => [key(y, 10, 1), key(y, 10, 31)],
    confetti: ['#ff7b00', '#ffb000', '#7b2cbf', '#9ef01a', '#1b1b1b'], shapes: ['🎃', '🦇', '🍬'],
    avatars: ['🎃', '👻', '🧛', '🧙', '🦇', '🧟', '🕷️', '🦉'],
    stickers: ['🎃', '👻', '🦇', '🍬', '🍭', '🕷️', '🦉', '🌕', '🧙', '🍫'],
    games: {
      fall: { items: ['🍬', '🍭', '🍬', '🍫'], title: 'Catch the candy!', icon: '🍬' },
      critters: ['👻', '🎃', '🦇', '🐱', '🦉', '🕷️'],
      box: '🎃', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🕸️'],
      pairs: ['🎃', '👻', '🦇', '🍬', '🍭', '🕷️', '🦉', '🌕'], back: '🕸️',
    },
  },
  {
    id: 'thanksgiving', name: 'Thanksgiving', emoji: '🦃',
    when: (y) => [key(y, 11, 1), toKey(thanksgiving(y))],
    confetti: ['#d9480f', '#f08c00', '#fcc419', '#a0522d', '#e8590c'], shapes: ['🍂', '🍁'],
    avatars: ['🦃', '🥧', '🌽', '🍂', '🦔', '🐿️', '🦉', '🍁'],
    stickers: ['🦃', '🍂', '🍁', '🥧', '🌽', '🍎', '🎃', '🥔', '🌻', '🍗'],
    games: {
      fall: { items: ['🍂', '🍁', '🍂', '🍁'], title: 'Catch the leaves!', icon: '🍂' },
      critters: ['🦃', '🐿️', '🦔', '🐻', '🦉', '🦊'],
      box: '🥧', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🌽'],
      pairs: ['🦃', '🥧', '🌽', '🍂', '🌻', '🥔', '🍎', '🎃'], back: '🍁',
    },
  },
  {
    id: 'christmas', name: 'Christmas', emoji: '🎄',
    when: (y) => [toKey(addDays(thanksgiving(y), 1)), key(y, 12, 26)],
    confetti: ['#d62828', '#2b9348', '#ffffff', '#ffd60a', '#e5383b'], shapes: ['❄️', '⭐', '🎄'],
    avatars: ['🎅', '🤶', '🧝', '🦌', '⛄', '🐧', '🎄', '🧸'],
    stickers: ['🎄', '⛄', '🎁', '🦌', '🔔', '🍪', '🧦', '❄️', '🕯️', '🎅'],
    games: {
      fall: { items: ['❄️', '⭐', '❄️', '🎁'], title: 'Catch the snowflakes!', icon: '❄️' },
      critters: ['🦌', '⛄', '🐧', '🧸', '🐻', '🦊'],
      box: '🎁', silly: ['🧦', '🥦', '🦆', '🐟', '🍌', '🙃', '🍪'],
      pairs: ['🎄', '🎁', '⛄', '🦌', '🔔', '🍪', '🧦', '🎅'], back: '❄️',
    },
  },
];

export const holidayById = (id) => HOLIDAYS.find((h) => h.id === id) || null;

// The holiday whose look is on for this date, if any.
export function holidayOn(dateKey = todayKey()) {
  const y = fromKey(dateKey).getFullYear();
  return HOLIDAYS.find((h) => { const [a, b] = h.when(y); return dateKey >= a && dateKey <= b; }) || null;
}

// The next holiday look that starts after this date: { holiday, start, end }.
export function nextHoliday(dateKey = todayKey()) {
  const y = fromKey(dateKey).getFullYear();
  return [y, y + 1].flatMap((yy) => HOLIDAYS.map((h) => { const [start, end] = h.when(yy); return { holiday: h, start, end }; }))
    .filter((x) => x.start > dateKey).sort((a, b) => (a.start < b.start ? -1 : 1))[0];
}

// Grown-ups can turn holiday looks off. Adding ?holiday=halloween to the address previews one any time.
export const holidaysEnabled = (state) => ((state.choreSettings || [])[0] || {}).holidayThemes !== false;
export function currentHoliday(state, dateKey = todayKey()) {
  const forced = new URLSearchParams(window.location.search).get('holiday');
  if (forced) return holidayById(forced);
  return holidaysEnabled(state) ? holidayOn(dateKey) : null;
}

// Each holiday season has its own id ("christmas-2026"), so a kid who switched back to their usual world this
// Christmas still gets the Halloween look next October.
export const seasonId = (holiday, dateKey = todayKey()) => `${holiday.id}-${fromKey(dateKey).getFullYear()}`;
export const usesHoliday = (kid, holiday, dateKey) => Boolean(holiday) && kid.holidayOff !== seasonId(holiday, dateKey);
export const kidTheme = (kid, holiday, dateKey) => (usesHoliday(kid, holiday, dateKey) ? holiday.id : kid.theme || 'sky');

// A holiday buddy (🎅, 🎃…) only lasts for its season: `kid.holidayAvatar` is { season, emoji }, and once the
// season is over the kid's usual buddy comes back on its own.
export function kidAvatar(kid, holiday, dateKey = todayKey()) {
  const h = kid.holidayAvatar;
  return holiday && h && h.season === seasonId(holiday, dateKey) ? h.emoji : kid.avatar || '🙂';
}
export const avatarNow = (state, kid) => kidAvatar(kid, currentHoliday(state));
