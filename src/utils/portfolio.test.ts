import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeActiveSectionId,
  computeRevealDelay,
  getInitials,
  hasValidExternalLink,
  isValidPdfBytes,
  isValidPortfolioPath,
  normalizePdfFilename,
  safeGetTheme,
  safeSetTheme,
  shouldShowBackToTop,
  type StorageLike,
} from './portfolio';

test('computeRevealDelay staggers and caps delay cleanly', () => {
  assert.equal(computeRevealDelay(0), 0);
  assert.equal(computeRevealDelay(-1), 0);
  assert.equal(computeRevealDelay(1), 60);
  assert.equal(computeRevealDelay(3), 180);
  assert.equal(computeRevealDelay(10), 240);
});

test('getInitials computes MTI for Md. Touhidul Islam', () => {
  assert.equal(getInitials('Md. Touhidul Islam'), 'MTI');
  assert.equal(getInitials('  Touhidul   Islam  '), 'TI');
  assert.equal(getInitials(''), '');
});

test('safeGetTheme defaults to light and reads dark safely', () => {
  const mockLight: StorageLike = {
    getItem: () => null,
    setItem: () => {},
  };
  const mockDark: StorageLike = {
    getItem: () => 'dark',
    setItem: () => {},
  };
  const throwingStorage: StorageLike = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
  };

  assert.equal(safeGetTheme(mockLight), 'light');
  assert.equal(safeGetTheme(mockDark), 'dark');
  assert.equal(safeGetTheme(throwingStorage), 'light');
  assert.equal(safeGetTheme(null), 'light');
  assert.equal(safeSetTheme('dark', throwingStorage), false);
});

test('safeSetTheme writes theme when storage is available', () => {
  const map = new Map<string, string>();
  const storage: StorageLike = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, val) => {
      map.set(key, val);
    },
  };

  assert.equal(safeSetTheme('dark', storage), true);
  assert.equal(safeGetTheme(storage), 'dark');
  assert.equal(safeSetTheme('light', storage), true);
  assert.equal(safeGetTheme(storage), 'light');
});

test('hasValidExternalLink validates project links accurately', () => {
  assert.equal(hasValidExternalLink('https://github.com/touhid0503/sentiment_api'), true);
  assert.equal(hasValidExternalLink(''), false);
  assert.equal(hasValidExternalLink(undefined), false);
  assert.equal(hasValidExternalLink('   '), false);
});

test('computeActiveSectionId selects the nearest passed section', () => {
  const sections = [
    { id: 'about', top: 500 },
    { id: 'experience', top: 1000 },
    { id: 'projects', top: 1800 },
    { id: 'skills', top: 2600 },
  ];

  assert.equal(computeActiveSectionId(sections, 0), 'about');
  assert.equal(computeActiveSectionId(sections, 920), 'experience');
  assert.equal(computeActiveSectionId(sections, 1750), 'projects');
  assert.equal(computeActiveSectionId(sections, 3000), 'skills');
  assert.equal(computeActiveSectionId([], 200), '');
});

test('isValidPdfBytes checks PDF magic header safely', () => {
  const valid = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
  const htmlError = new TextEncoder().encode('<!doctype html>');
  assert.equal(isValidPdfBytes(valid), true);
  assert.equal(isValidPdfBytes(htmlError), false);
  assert.equal(isValidPdfBytes(new Uint8Array([0x25, 0x50])), false);
});

test('normalizePdfFilename ensures safe .pdf filename', () => {
  assert.equal(normalizePdfFilename('Md_Touhidul_Islam_CV.pdf'), 'Md_Touhidul_Islam_CV.pdf');
  assert.equal(normalizePdfFilename('Resume/2026'), 'Resume_2026.pdf');
  assert.equal(normalizePdfFilename('   ', 'Fallback.pdf'), 'Fallback.pdf');
});

test('shouldShowBackToTop displays button only after scrolling past threshold', () => {
  assert.equal(shouldShowBackToTop(0), false);
  assert.equal(shouldShowBackToTop(360), false);
  assert.equal(shouldShowBackToTop(361), true);
  assert.equal(shouldShowBackToTop(1200), true);
});

test('isValidPortfolioPath recognizes root routes and flags unknown paths as 404', () => {
  assert.equal(isValidPortfolioPath('/'), true);
  assert.equal(isValidPortfolioPath(''), true);
  assert.equal(isValidPortfolioPath('/index.html'), true);
  assert.equal(isValidPortfolioPath('/missing-page'), false);
  assert.equal(isValidPortfolioPath('/404'), false);
  assert.equal(isValidPortfolioPath('/projects/demo'), false);
});



