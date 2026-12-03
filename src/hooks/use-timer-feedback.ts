import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import type { TimerCue } from '@/hooks/use-boxing-timer';
import { useAppStore } from '@/store/app-store';

function replay(player: AudioPlayer) {
  player.seekTo(0);
  player.play();
}

/** Plays the bell / clapper and vibrates for timer cues, respecting the user's settings. */
export function useTimerFeedback() {
  const bell = useAudioPlayer(require('@/assets/sounds/bell.wav'));
  const tripleBell = useAudioPlayer(require('@/assets/sounds/bell-triple.wav'));
  const clapper = useAudioPlayer(require('@/assets/sounds/clapper.wav'));
  const settings = useAppStore((s) => s.settings);

  const playCue = (cue: TimerCue) => {
    if (settings.soundEnabled) {
      if (cue === 'roundStart') replay(bell);
      else if (cue === 'warning') replay(clapper);
      else replay(tripleBell); // roundEnd + finish
    }
    if (settings.vibrationEnabled && Platform.OS !== 'web') {
      if (cue === 'finish') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (cue === 'warning') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
    }
  };

  return { playCue, testBell: () => replay(bell) };
}
