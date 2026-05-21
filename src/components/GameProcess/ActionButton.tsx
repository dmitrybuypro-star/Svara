import lookIcon from '../../assets/game/look.svg';
import passIcon from '../../assets/game/pass.svg';
import raiseIcon from '../../assets/game/raise.svg';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

import { GameState } from '@/types/game';

// Button surfaces — ported from Svara_v143 GameRoom Actions. Vertical
// gradient + inset top highlight + bottom shadow give each action button
// a tactile, raised look instead of a flat colour.
const BTN_BG = {
  blue: 'linear-gradient(180deg, #3293db 0%, #1c6cae 100%)',
  red: 'linear-gradient(180deg, #ec5959 0%, #c52d2d 100%)',
  green: 'linear-gradient(180deg, #6cd87a 0%, #3eb24f 100%)',
} as const;
const BTN_SHADOW = {
  blue:
    'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.20), 0 2px 8px rgba(36,129,204,0.40)',
  red:
    'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.20), 0 2px 8px rgba(226,59,59,0.40)',
  green:
    'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.20), 0 2px 8px rgba(77,205,94,0.40)',
} as const;

const formatAmount = (amount: number): string => {
  const num = Number(amount);
  const fixed = num.toFixed(2);
  if (fixed.endsWith('.00')) {
    return String(Math.round(num));
  }
  if (fixed.endsWith('0')) {
    return fixed.slice(0, -1);
  }
  return fixed;
};

interface ActionButtonsProps {
  canFold: boolean;
  canCall: boolean;
  canRaise: boolean;
  canLook: boolean;
  canBlindBet: boolean;
  callAmount: number;
  minBet: number;
  gameState: GameState | null;
  turnTimer: number;
  onFold: () => void;
  onCall: () => void;
  onRaise: () => void;
  onLook: () => void;
  onBlindBet: () => void;
  blindButtonsDisabled?: boolean;
  isCallDisabled?: boolean;
  isRaiseDisabled?: boolean;
  isBlindBetDisabled?: boolean;
  postLookActions?: boolean; // Новый флаг для отображения кнопок после просмотра
}

export function ActionButtons({
  canFold,
  canCall,
  canRaise,
  canLook,
  canBlindBet,
  callAmount,
  gameState,
  minBet,
  turnTimer,
  onFold,
  onCall,
  onRaise,
  onLook,
  onBlindBet,
  blindButtonsDisabled,
  isCallDisabled,
  isRaiseDisabled,
  isBlindBetDisabled,
  postLookActions,
}: ActionButtonsProps) {
  const { t } = useTranslation('common');
  
  // Состояния для анимации нажатия каждой кнопки
  const [isPressed, setIsPressed] = useState({
    fold: false,
    call: false,
    raise: false,
    look: false,
    blindBet: false,
  });

  const handleButtonPress = (buttonType: keyof typeof isPressed, callback: () => void) => {
    console.log('🎯 Button press:', buttonType, 'isPressed:', isPressed[buttonType]);
    setIsPressed(prev => ({ ...prev, [buttonType]: true }));
    setTimeout(() => {
      setIsPressed(prev => ({ ...prev, [buttonType]: false }));
    }, 500); // Увеличиваем время анимации
    // Задержка перед вызовом callback, чтобы анимация успела показаться
    setTimeout(() => {
      callback();
    }, 200); // Увеличиваем задержку перед callback
  };

  if (postLookActions) {
    // Если игрок посмотрел карты, показываем Fold, Call и Raise
    return (
      <div className="flex flex-col items-center justify-center -mt-[25px]">
        <div className="relative flex items-center justify-center space-x-2 p-2">
          {/* Fold Button */}
          <div className="relative">
            <button
              onClick={() => handleButtonPress('fold', onFold)}
              className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${isPressed.fold ? 'button-press' : ''}`}
              style={{ background: BTN_BG.red, boxShadow: BTN_SHADOW.red }}
            >
              <img src={passIcon} alt={t('pass')} style={{ width: '16px', height: '16px' }} />
              <span className="-mt-1">{t('pass')}</span>
            </button>
            <div
              className="absolute text-white w-full text-center"
              style={{
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '100%',
                bottom: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              ({turnTimer}) {t('sec')}
            </div>
          </div>

          {/* Call Button */}
          <button
            onClick={() => handleButtonPress('call', onCall)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              isCallDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.call ? 'button-press' : ''}`}
            style={{ background: BTN_BG.blue, boxShadow: BTN_SHADOW.blue }}
            disabled={isCallDisabled}
          >
            <span>${formatAmount(gameState?.lastActionAmount ? (gameState?.lastActionAmount==gameState?.lastBlindBet? gameState?.lastActionAmount*2 || 0 : gameState?.lastActionAmount || 0) : 0)}</span>
            <span className="-mt-1">{t('pay')}</span>
          </button>

          {/* Raise Button */}
          <button
            onClick={() => handleButtonPress('raise', onRaise)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              isRaiseDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.raise ? 'button-press' : ''}`}
            style={{ background: BTN_BG.green, boxShadow: BTN_SHADOW.green }}
            disabled={isRaiseDisabled}
          >
            <img src={raiseIcon} alt={t('raise')} style={{ width: '19px', height: '14px' }} />
            <span className="-mt-1">{t('raise')}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center -mt-[65px]">
      <div className="relative flex items-center justify-center space-x-2 p-2">
        {canFold && (
          <div className="relative">
            <button
              onClick={() => handleButtonPress('fold', onFold)}
              className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${isPressed.fold ? 'button-press' : ''}`}
              style={{ background: BTN_BG.red, boxShadow: BTN_SHADOW.red }}
            >
              <img src={passIcon} alt={t('pass')} style={{ width: '16px', height: '16px' }} />
              <span className="-mt-1">{t('pass')}</span>
            </button>
            <div 
              className="absolute text-white w-full text-center"
              style={{
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '100%',
                bottom: '-15px',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              ({turnTimer}) {t('sec')}
            </div>
          </div>
        )}
        
        {canCall && (     <button
            onClick={() => handleButtonPress('call', onCall)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              isCallDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.call ? 'button-press' : ''}`}
            style={{ background: BTN_BG.blue, boxShadow: BTN_SHADOW.blue }}
            disabled={isCallDisabled}
          >
            <span>${formatAmount(callAmount)}</span>
            <span className="-mt-1">{t('pay')}</span>
          </button>
        )}

        {canRaise && (
          <button
            onClick={() => handleButtonPress('raise', onRaise)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              isRaiseDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.raise ? 'button-press' : ''}`}
            style={{ background: BTN_BG.green, boxShadow: BTN_SHADOW.green }}
            disabled={isRaiseDisabled}
          >
            <img src={raiseIcon} alt={t('raise')} style={{ width: '19px', height: '14px' }} />
            <span className="-mt-1">{t('raise')}</span>
          </button>
        )}

        
        {canLook && (
          <button
            onClick={() => handleButtonPress('look', onLook)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              blindButtonsDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.look ? 'button-press' : ''}`}
            style={{ background: BTN_BG.blue, boxShadow: BTN_SHADOW.blue }}
            disabled={blindButtonsDisabled}
          >
            <img src={lookIcon} alt={t('open')} style={{ width: '42px', height: '13px' }} />
            <span className="-mt-1">{t('open')}</span>
          </button>
        )}

        {canBlindBet && (
          <button
            onClick={() => handleButtonPress('blindBet', onBlindBet)}
            className={`flex flex-col items-center justify-center w-[95px] h-[42px] text-white rounded-lg ${
              blindButtonsDisabled || isBlindBetDisabled ? 'opacity-50 cursor-not-allowed' : ''
            } ${isPressed.blindBet ? 'button-press' : ''}`}
            style={{ background: BTN_BG.blue, boxShadow: BTN_SHADOW.blue }}
            disabled={blindButtonsDisabled || isBlindBetDisabled}
          >
            <span>${formatAmount(minBet)}</span>
            <span className="-mt-1">{t('blind')}</span>
          </button>
        )}
        
      </div>
    </div>
  );
}