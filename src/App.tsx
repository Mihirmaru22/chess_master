import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, useRouteError } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { AppShell } from './components/layout/AppShell';
import { getProfile } from './services/profile';
import { Button } from './components/ui/button';

const Onboarding = lazy(() => import('./pages/Onboarding'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const LearningPath = lazy(() => import('./pages/LearningPath'));
const LessonPlayer = lazy(() => import('./pages/LessonPlayer'));
const Puzzles = lazy(() => import('./pages/Puzzles'));
const Review = lazy(() => import('./pages/Review'));
const Play = lazy(() => import('./pages/Play'));
const Games = lazy(() => import('./pages/Games'));
const GameAnalysis = lazy(() => import('./pages/GameAnalysis'));
const AnalysisBoard = lazy(() => import('./pages/AnalysisBoard'));
const Openings = lazy(() => import('./pages/Openings'));
const Repertoire = lazy(() => import('./pages/Repertoire'));
const Endgames = lazy(() => import('./pages/Endgames'));
const ExternalHub = lazy(() => import('./pages/ExternalHub'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Settings = lazy(() => import('./pages/Settings'));

function Loading() {
  return (
    <div className="flex h-64 items-center justify-center text-sm text-muted" role="status">
      Loading…
    </div>
  );
}

/** Redirects to onboarding until the profile exists and onboarding is complete. */
function RequireProfile({ children }: { children: ReactNode }) {
  const profile = useLiveQuery(async () => (await getProfile()) ?? null, [], undefined);
  if (profile === undefined) return <Loading />;
  if (!profile || !profile.onboardingComplete) return <Navigate to="/welcome" replace />;
  return <>{children}</>;
}

function RouteError() {
  const err = useRouteError();
  return (
    <div className="mx-auto max-w-lg p-10 text-center">
      <h1 className="font-display text-2xl">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted">{err instanceof Error ? err.message : 'This page could not be displayed.'}</p>
      <p className="mt-1 text-xs text-faint">Your training data is stored locally and has not been affected.</p>
      <Button variant="primary" className="mt-5" onClick={() => (window.location.href = '/')}>
        Back to dashboard
      </Button>
    </div>
  );
}

const s = (el: ReactNode) => <Suspense fallback={<Loading />}>{el}</Suspense>;

const router = createBrowserRouter([
  { path: '/welcome', element: s(<Onboarding />), errorElement: <RouteError /> },
  {
    path: '/',
    element: (
      <RequireProfile>
        <AppShell />
      </RequireProfile>
    ),
    errorElement: <RouteError />,
    children: [
      { index: true, element: s(<Dashboard />) },
      { path: 'learn', element: s(<LearningPath />) },
      { path: 'learn/:lessonId', element: s(<LessonPlayer />) },
      { path: 'puzzles', element: s(<Puzzles />) },
      { path: 'review', element: s(<Review />) },
      { path: 'play', element: s(<Play />) },
      { path: 'games', element: s(<Games />) },
      { path: 'games/:gameId', element: s(<GameAnalysis />) },
      { path: 'analysis', element: s(<AnalysisBoard />) },
      { path: 'openings', element: s(<Openings />) },
      { path: 'repertoire', element: s(<Repertoire />) },
      { path: 'endgames', element: s(<Endgames />) },
      { path: 'external', element: s(<ExternalHub />) },
      { path: 'achievements', element: s(<Achievements />) },
      { path: 'analytics', element: s(<Analytics />) },
      { path: 'calendar', element: s(<Calendar />) },
      { path: 'settings', element: s(<Settings />) },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
