import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { LESSONS } from '../src/content/curriculum';
import { DIAGNOSTIC } from '../src/content/diagnostic';
import type { Exercise } from '../src/content/types';

/** Skip the diagnostic to reach the dashboard quickly (flow 1 covers the full onboarding). */
async function onboard(page: Page, name = 'Tester') {
  await page.goto('/');
  await page.waitForURL('**/welcome');
  await page.fill('#name', name);
  await page.getByTestId('onboarding-start').click();
  await page.getByTestId('prefs-continue').click();
  await page.getByRole('button', { name: /Skip the diagnostic/ }).click();
  await expect(page.getByTestId('primary-action')).toBeVisible();
}

const square = (page: Page, board: string, sq: string) => page.locator(`#${board}-square-${sq}`);

async function clickMove(page: Page, board: string, uci: string) {
  await square(page, board, uci.slice(0, 2)).click();
  await square(page, board, uci.slice(2, 4)).click();
  if (uci[4]) await page.getByTestId(`promote-${uci[4]}`).click();
}

async function importPgn(page: Page, pgn: string, user: string) {
  await page.goto('/games');
  await page.getByTestId('toggle-import').click();
  await page.getByTestId('pgn-input').fill(pgn);
  await page.getByPlaceholder('Your name in the PGN (optional)').first().fill(user);
  await page.getByTestId('pgn-import').click();
  await expect(page.getByTestId('import-message')).toContainText('Imported 1 game');
}

const FOOLS_MATE = `[Event "Casual"]
[White "alice"]
[Black "bob"]
[Result "0-1"]

1. f3 e5 2. g4 Qh4# 0-1`;

test('1. first-time onboarding with the diagnostic', async ({ page }) => {
  await page.goto('/');
  await page.waitForURL('**/welcome');
  await page.fill('#name', 'Sam');
  await page.getByTestId('onboarding-start').click();
  await page.getByTestId('prefs-continue').click();
  // Answer "I don't know" to every question, waiting for each one to be shown before skipping it.
  const progress = page.getByRole('progressbar', { name: 'Diagnostic progress' });
  for (let i = 0; i < DIAGNOSTIC.length; i++) {
    await expect(progress).toHaveAttribute('aria-valuenow', String(Math.round((i / DIAGNOSTIC.length) * 100)));
    await page.getByTestId('diag-skip').click();
  }
  await expect(page.getByTestId('diagnostic-result')).toBeVisible();
  await expect(page.getByTestId('diagnostic-result')).toContainText(/confidence/i);
  await page.getByTestId('onboarding-finish').click();
  await expect(page.getByText(/Sam\./)).toBeVisible();
});

test('2. dashboard loads with a clear primary action, missions and an honest empty state', async ({ page }) => {
  await onboard(page);
  await expect(page.getByTestId('primary-action')).toContainText(/Continue learning|Review|Play/);
  await expect(page.getByTestId('missions')).toBeVisible();
  await expect(page.getByText('No games yet.')).toBeVisible();
});

test('3. completing a lesson', async ({ page }) => {
  await onboard(page);
  const lesson = LESSONS.find((l) => l.id === 'p0-board')!;
  await page.goto(`/learn/${lesson.id}`);
  const next = page.getByTestId('lesson-next');
  await next.click(); // objective → demo
  await next.click(); // demo → explore
  await next.click(); // explore → guided
  const solve = async (ex: Exercise) => {
    if (ex.kind === 'squares') {
      const selected = page.getByText(/^Selected:/);
      for (const sq of ex.answer) {
        await expect(square(page, 'exercise-board', sq)).toBeVisible();
        await square(page, 'exercise-board', sq).click();
        await expect(selected).toContainText(sq);
      }
      await page.getByTestId('squares-check').click();
    } else if (ex.kind === 'choice') {
      await page.getByTestId(`choice-${ex.options.find((o) => o.correct)!.id}`).click();
    } else throw new Error(`unsupported exercise kind in e2e: ${ex.kind}`);
  };
  await solve(lesson.guided);
  await expect(next).toBeEnabled();
  await next.click();
  await solve(lesson.challenge);
  await expect(next).toBeEnabled();
  await next.click(); // challenge → solution
  await next.click(); // solution → quiz
  for (const [i, q] of lesson.quiz.entries()) {
    await page.getByTestId(`choice-${q.options.find((o) => o.correct)!.id}`).click();
    if (i + 1 < lesson.quiz.length) await page.getByRole('button', { name: /Next question/ }).click();
  }
  await page.getByTestId('lesson-finish').click();
  await expect(page.getByTestId('lesson-complete')).toBeVisible();
  await page.goto('/learn');
  await expect(page.getByTestId(`lesson-${lesson.id}`)).toHaveAttribute('data-status', 'completed');
});

test('4. solving a puzzle', async ({ page }) => {
  const data = JSON.parse(readFileSync('src/content/puzzles/puzzles.json', 'utf8')) as { puzzles: { id: string; moves: string[] }[] };
  test.skip(data.puzzles.length === 0, 'The Lichess puzzle subset has not been generated (npm run data:puzzles).');
  await onboard(page);
  await page.goto('/puzzles');
  const holder = page.locator('[data-puzzle-id]');
  await expect(holder).toBeVisible();
  const id = await holder.getAttribute('data-puzzle-id');
  const puzzle = data.puzzles.find((p) => p.id === id)!;
  for (let i = 1; i < puzzle.moves.length; i += 2) {
    // Wait until it is the solver's turn (the setup/reply move has been animated).
    await page.waitForTimeout(900);
    await clickMove(page, 'puzzle-board', puzzle.moves[i]!);
  }
  await expect(page.getByTestId('puzzle-done')).toContainText('Solved');
});

test('5 & 6. starting and completing a game against the computer', async ({ page }) => {
  await onboard(page);
  await page.goto('/play');
  await page.getByTestId('difficulty-very-easy').click();
  await page.getByTestId('play-color').selectOption('w');
  await page.getByTestId('play-start').click();
  const wrap = page.getByTestId('play-board-wrap');
  await expect(wrap).toHaveAttribute('data-fen', /^rnbqkbnr\/pppppppp/);
  await clickMove(page, 'play-board', 'e2e4');
  // The engine replies: White to move again on move 2.
  await expect(wrap).toHaveAttribute('data-fen', / w KQkq - \d+ 2$| w KQkq \w\d - \d+ 2$| w [KQkq-]+ [a-h\d-]+ \d+ 2$/, { timeout: 30_000 });
  await page.getByTestId('resign').click();
  await expect(page.getByTestId('game-over')).toContainText(/resigned/i);
  await expect(page.getByTestId('game-over')).toContainText('Saved to your game history');
  await page.goto('/games');
  await expect(page.getByTestId('games-list').locator('li')).toHaveCount(1);
});

test('7 & 8. analysing a game and saving a mistake for review', async ({ page }) => {
  await onboard(page);
  await importPgn(page, FOOLS_MATE, 'alice');
  await page.getByTestId('games-list').locator('a').first().click();
  await page.getByTestId('analyse-start').click();
  await expect(page.getByTestId('analysis-summary')).toBeVisible({ timeout: 90_000 });
  const moments = page.getByTestId('key-moments');
  await expect(moments).toContainText('g4');
  await expect(moments).toContainText('Blunder');
  await moments.getByRole('button', { name: /Review/ }).first().click();
  await expect(page.getByText('Added to your review queue')).toBeVisible();
});

test('9. completing a review', async ({ page }) => {
  await onboard(page);
  await importPgn(page, FOOLS_MATE, 'alice');
  await page.getByTestId('games-list').locator('a').first().click();
  await page.getByTestId('analyse-start').click();
  await expect(page.getByTestId('analysis-summary')).toBeVisible({ timeout: 90_000 });
  await page.getByTestId('key-moments').getByRole('button', { name: /Review/ }).first().click();
  await expect(page.getByText('Added to your review queue')).toBeVisible();
  await page.goto('/review');
  await page.getByTestId('start-review').click();
  await page.getByRole('button', { name: /Show answer/ }).click();
  await expect(page.getByTestId('review-result')).toBeVisible();
  // A revealed answer counts as wrong: only "Again" is allowed.
  await expect(page.getByTestId('rate-good')).toBeDisabled();
  await page.getByTestId('rate-again').click();
  await expect(page.getByText('Session complete')).toBeVisible();
});

test('10. viewing analytics (no invented data)', async ({ page }) => {
  await onboard(page);
  await page.goto('/analytics');
  await expect(page.getByRole('heading', { name: 'Analytics' })).toBeVisible();
  await expect(page.getByText(/No platform ratings yet/)).toBeVisible();
  await expect(page.getByText(/No rated puzzle attempts in this period/)).toBeVisible();
  // The diagnostic was skipped, so there is no provisional estimate either.
  await expect(page.getByText('No estimates in this period.')).toBeVisible();
});

test('11. refreshing the page keeps progress', async ({ page }) => {
  await onboard(page, 'Persistent');
  await page.goto('/settings');
  await page.getByTestId('theme-select').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await importPgn(page, FOOLS_MATE, 'alice');
  await page.reload();
  await expect(page.getByTestId('games-list').locator('li')).toHaveCount(1);
  await page.goto('/');
  await expect(page.getByText(/Persistent\./)).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
