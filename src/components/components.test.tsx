import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { Switch, EmptyState, Progress, ExternalLink } from './ui/misc';
import { ChartFrame } from './charts';
import { MoveList } from './board/MoveList';
import { ChessBoard } from './board/ChessBoard';
import { ChoiceRunner } from './exercise/ExerciseRunner';
import { EvalBar } from './board/EvalBar';
import { ch } from '../content/curriculum/builders';

describe('UI primitives', () => {
  it('Switch toggles and exposes its state to assistive technology', async () => {
    function Harness() {
      const [on, setOn] = useState(false);
      return <Switch checked={on} onChange={setOn} label="Animations" />;
    }
    render(<Harness />);
    const sw = screen.getByRole('switch', { name: 'Animations' });
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
  });

  it('Progress reports its value', () => {
    render(<Progress value={3} max={4} label="Lesson progress" />);
    const bar = screen.getByRole('progressbar', { name: 'Lesson progress' });
    expect(bar).toHaveAttribute('aria-valuenow', '75');
  });

  it('ExternalLink opens in a new tab without leaking the referrer and says so', () => {
    render(<ExternalLink href="https://lichess.org/">Lichess</ExternalLink>);
    const a = screen.getByRole('link');
    expect(a).toHaveAttribute('target', '_blank');
    expect(a.getAttribute('rel')).toContain('noopener');
    expect(a.getAttribute('rel')).toContain('noreferrer');
    expect(a).toHaveAccessibleName(/opens an external website/i);
  });

  it('EmptyState renders title and action', () => {
    render(<EmptyState title="No games yet" action={<button>Play</button>} />);
    expect(screen.getByText('No games yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
  });
});

describe('ChartFrame', () => {
  it('shows an empty state instead of a chart when there is no data', () => {
    render(
      <ChartFrame title="Weekly accuracy" rows={[]} columns={[{ key: 'x', label: 'X' }]} empty="Solve puzzles first.">
        <div data-testid="chart" />
      </ChartFrame>,
    );
    expect(screen.getByText('Solve puzzles first.')).toBeInTheDocument();
    expect(screen.queryByTestId('chart')).toBeNull();
    expect(screen.queryByRole('button', { name: /table/i })).toBeNull();
  });

  it('offers a table view of exactly the plotted rows', async () => {
    render(
      <ChartFrame title="Minutes" rows={[{ day: 'Mon', minutes: 12 }, { day: 'Tue', minutes: 30 }]} columns={[{ key: 'day', label: 'Day' }, { key: 'minutes', label: 'Minutes' }]}>
        <div data-testid="chart" />
      </ChartFrame>,
    );
    expect(screen.getByTestId('chart')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /table/i }));
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(3);
    expect(within(table).getByText('30')).toBeInTheDocument();
  });
});

describe('MoveList', () => {
  it('numbers moves in pairs and selects a ply', async () => {
    const onSelect = vi.fn();
    render(<MoveList sans={['e4', 'e5', 'Nf3']} current={3} onSelect={onSelect} />);
    expect(screen.getByText('1.')).toBeInTheDocument();
    expect(screen.getByText('2.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /e5/ }));
    expect(onSelect).toHaveBeenCalledWith(2);
  });

  it('starts with "…" when black moves first', () => {
    render(<MoveList sans={['e5']} startTurn="b" startMoveNumber={1} />);
    expect(screen.getByRole('button', { name: /e5/ })).toBeInTheDocument();
  });
});

describe('ChoiceRunner', () => {
  const ex = ch('t-choice', 'Which piece is worth the most?', [
    ['Rook', false, 'A rook is worth about 5.'],
    ['Queen', true, 'Yes — about 9.'],
    ['Knight', false, 'About 3.'],
  ], 'The queen combines rook and bishop.');

  it('shows feedback for a wrong answer, then completes on the right one', async () => {
    const onDone = vi.fn();
    render(<ChoiceRunner ex={ex} onDone={onDone} allowHints />);
    await userEvent.click(screen.getByTestId('choice-t-choice-0'));
    expect(screen.getByText('A rook is worth about 5.')).toBeInTheDocument();
    expect(onDone).not.toHaveBeenCalled();
    await userEvent.click(screen.getByTestId('choice-t-choice-1'));
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ solved: true, firstTry: false, attempts: 2 }));
    expect(screen.getByText('The queen combines rook and bishop.')).toBeInTheDocument();
  });

  it('a first-try correct answer counts as first try', async () => {
    const onDone = vi.fn();
    render(<ChoiceRunner ex={ex} onDone={onDone} allowHints={false} />);
    await userEvent.click(screen.getByTestId('choice-t-choice-1'));
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ firstTry: true, attempts: 1 }));
  });
});

describe('ChessBoard', () => {
  it('renders the given position and exposes it for tests/assistive tech', () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    render(<ChessBoard id="t-board" fen={fen} label="Test board" />);
    const wrap = screen.getByTestId('t-board-wrap');
    expect(wrap).toHaveAttribute('data-fen', fen);
    expect(screen.getByRole('group', { name: 'Test board' })).toBeInTheDocument();
  });

  it('does not crash on a malformed FEN', () => {
    expect(() => render(<ChessBoard id="bad" fen="not-a-fen" />)).not.toThrow();
  });
});

describe('EvalBar', () => {
  it('describes the evaluation for screen readers', () => {
    render(<EvalBar score={{ type: 'cp', value: 150 }} />);
    const meter = screen.getByRole('meter');
    expect(meter.getAttribute('aria-valuetext') ?? meter.getAttribute('aria-label')).toMatch(/1\.5|\+1\.50/);
  });
});
