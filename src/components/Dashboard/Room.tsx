import { YellowButton } from '@/components/Button/YellowButton';
import { useTranslation } from 'react-i18next';
import { apiService } from '@/services/api/api';
import { useState } from 'react';
import { RoomProps } from '@/types/components';
import { LoadingPage } from '@/components/LoadingPage';

/**
 * Room card — visually re-skinned to the Svara_v143 RoomCard layout:
 * compact bg-secondary card with a small uppercase header row, divider,
 * then a body row with the room number, players, bet, and a stacked
 * Join + Watch action column. Backend wiring (socket, apiService) is
 * unchanged from the original svarapro implementation.
 */
export function Room({
  roomId,
  players,
  stake,
  setCurrentPage,
  balance,
  setNotification,
  maxPlayers,
  hasPassword,
}: RoomProps) {
  const { t } = useTranslation('common');
  const [isJoining, setIsJoining] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const max = maxPlayers ?? 6;
  const isFull = players >= max;

  const handleJoin = async () => {
    setCurrentPage('gameRoom', { roomId, autoSit: true });
    const hasEnoughBalance = parseFloat(balance) >= stake * 10;
    if (!hasEnoughBalance) {
      setNotification('insufficientBalance');
      return;
    }

    setIsJoining(true);
    setIsLoading(true);

    try {
      await apiService.joinRoom(roomId);
      setCurrentPage('gameRoom', { roomId, autoSit: true });
    } catch (e) {
      const error = e as { response?: { data?: { message?: string } } };
      console.error('Failed to join room:', error);

      if (error.response?.data?.message?.includes('game already started')) {
        setCurrentPage('gameRoom', { roomId, autoSit: false });
      } else {
        setNotification('gameJoinError');
        setIsLoading(false);
      }
    } finally {
      setIsJoining(false);
    }
  };

  const handleWatch = async () => {
    setIsJoining(true);
    setIsLoading(true);
    try {
      setCurrentPage('gameRoom', { roomId, autoSit: false });
    } catch (error) {
      console.error('Failed to watch room:', error);
      setNotification('gameJoinError');
      setIsLoading(false);
    } finally {
      setIsJoining(false);
    }
  };

  if (isLoading) {
    return <LoadingPage isLoading={true} />;
  }

  return (
    <div className="w-full rounded-[12px] px-3 py-[14px] mb-2 bg-secondary">
      <div className="flex items-center mb-2">
        <div className="flex-1 text-[12px] text-hint text-center">{t('room')}</div>
        <div className="flex-1 text-[12px] text-hint text-center">{t('players')}</div>
        <div className="flex-1 text-[12px] text-hint text-center">{t('stake')}</div>
        <div className="w-[90px]" />
      </div>
      <div className="h-px bg-divider mb-2.5" />
      <div className="flex items-center">
        <div className="flex-1 text-[16px] font-bold text-center text-text">
          <span className="text-hint font-normal">#</span>
          {roomId.slice(0, 8)}
        </div>
        <div className="flex-1 text-[16px] font-bold text-center">
          <span style={{ color: 'var(--green)' }}>{players}</span>
          <span className="text-hint font-normal">/{max}</span>
        </div>
        <div className="flex-1 text-[16px] font-bold text-center text-text">${stake}</div>
        <div className="w-[90px] flex flex-col items-center gap-1.5">
          <YellowButton
            onClick={handleJoin}
            disabled={isJoining || isFull}
            className="w-full"
          >
            {hasPassword && !isFull && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="inline-block mr-1 align-middle"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            )}
            {isFull ? t('full', { defaultValue: 'Полная' }) : t('enter')}
          </YellowButton>
          <button
            onClick={handleWatch}
            disabled={isJoining || hasPassword}
            className="text-[14px] font-semibold text-hint disabled:opacity-50"
            style={{ background: 'none', border: 'none', cursor: hasPassword ? 'not-allowed' : 'pointer' }}
          >
            {t('watch')}
          </button>
        </div>
      </div>
    </div>
  );
}
