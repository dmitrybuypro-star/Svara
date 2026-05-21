import { useMemo, useState } from 'react';

import { TournamentCard } from '../components/TournamentCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { MOCK_TOURNAMENTS } from '../data/mocks';
import { SPACING } from '../designSystem';
import type { Tournament } from '../types/v143/domain';

const listStyle: React.CSSProperties = {
  padding: '0 12px',
  display: 'flex',
  flexDirection: 'column',
  gap: SPACING.xl,
};

/**
 * Tournament list — ported from Svara_v143 with Zustand swapped for local
 * useState so we don't pull in v143's store layer. Registration state lives
 * on the screen itself; lift it up if multiple screens need to share it.
 */
export function TournamentsListScreen() {
  const [joinedIds, setJoinedIds] = useState<Set<number>>(() => new Set());

  const activeCount = useMemo(
    () =>
      MOCK_TOURNAMENTS.filter((tournament: Tournament) => tournament.status === 'active').length,
    [],
  );

  const handleRegister = (tournamentId: number) => {
    setJoinedIds((prev) => {
      const next = new Set(prev);
      next.add(tournamentId);
      return next;
    });
  };

  return (
    <div style={{ paddingBottom: SPACING.xl } as React.CSSProperties}>
      <SectionHeader
        title="Турниры"
        label="Активные сейчас"
        accent="#a78bfa"
        count={String(activeCount)}
        countLabel="активных"
      />
      <div style={listStyle}>
        {MOCK_TOURNAMENTS.map((tournament: Tournament) => {
          const isJoined = joinedIds.has(tournament.id);
          return (
            <TournamentCard
              key={tournament.id}
              t={tournament}
              joined={isJoined}
              onRegister={handleRegister}
            />
          );
        })}
      </div>
    </div>
  );
}
