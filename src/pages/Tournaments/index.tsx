import { TournamentsListScreen } from '@/screens/TournamentsListScreen';

/**
 * Tournaments page — svarapro-style wrapper around the v143
 * TournamentsListScreen. The Telegram BackButton (registered in App.tsx
 * via `useAppBackButton`) handles navigation back to Dashboard, so we
 * don't render an in-app back arrow here.
 */
export function Tournaments() {
  return (
    <div className="bg-primary min-h-screen flex flex-col">
      <div className="flex-1 pt-2 pb-6">
        <TournamentsListScreen />
      </div>
    </div>
  );
}
