import { useCallback } from 'react';
import { createAudioPlayer, type AudioPlayer } from 'expo-audio';

let _enabled = true;

export function setSoundEnabled(enabled: boolean) {
  _enabled = enabled;
}

let _flipPlayer: AudioPlayer | null = null;
let _celebratePlayer: AudioPlayer | null = null;

function getFlipPlayer(): AudioPlayer | null {
  try {
    if (!_flipPlayer) {
      _flipPlayer = createAudioPlayer(require('../../assets/audio/flip.wav'));
    }
    return _flipPlayer;
  } catch {
    return null;
  }
}

function getCelebratePlayer(): AudioPlayer | null {
  try {
    if (!_celebratePlayer) {
      _celebratePlayer = createAudioPlayer(require('../../assets/audio/celebrate.wav'));
    }
    return _celebratePlayer;
  } catch {
    return null;
  }
}

export function useAudio() {
  const play = useCallback(async (name: string) => {
    if (!_enabled) return;

    try {
      let player: AudioPlayer | null = null;
      if (name === 'flip' || name === 'shuffle' || name === 'chime') {
        player = getFlipPlayer();
      } else if (name === 'celebrate') {
        player = getCelebratePlayer();
      }
      if (player) {
        player.seekTo(0);
        player.play();
      }
    } catch {
      // Audio not available on this device
    }
  }, []);

  return {
    playShuffle: () => play('flip'),
    playFlip: () => play('flip'),
    playChime: () => play('flip'),
    playCelebrate: () => play('celebrate'),
  };
}
