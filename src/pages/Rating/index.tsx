import { RatingScreen } from '@/screens/RatingScreen';

/**
 * Rating page — svarapro-style wrapper around the v143 RatingScreen.
 * Telegram's native BackButton handles back navigation (registered in
 * App.tsx via `useAppBackButton`).
 */
export function Rating() {
  return (
    <div className="bg-primary min-h-screen flex flex-col">
      <div className="flex-1 pt-2 pb-6">
        <RatingScreen />
      </div>
    </div>
  );
}
