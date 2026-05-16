import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const COLORS = ['#f9a29b', '#d4a745', '#4ecdc4', '#ff6b6b', '#fcc0bb', '#e8e8ff', '#ffd700'];

interface Particle {
  x: Animated.Value;
  y: Animated.Value;
  opacity: Animated.Value;
  scale: Animated.Value;
  color: string;
  size: number;
}

function createParticle(startX: number, startY: number): Particle {
  const angle = Math.random() * Math.PI * 2;
  const distance = 60 + Math.random() * 160;
  return {
    x: new Animated.Value(startX),
    y: new Animated.Value(startY),
    opacity: new Animated.Value(1),
    scale: new Animated.Value(1),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 3 + Math.random() * 6,
  };
}

type Props = {
  visible: boolean;
  onFinish?: () => void;
};

export default function Fireworks({ visible, onFinish }: Props) {
  const { mode } = useTheme();
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (!visible) return;

    // Launch multiple bursts
    const bursts = [
      { x: SCREEN_W * 0.3, y: SCREEN_H * 0.25, delay: 0 },
      { x: SCREEN_W * 0.7, y: SCREEN_H * 0.3, delay: 200 },
      { x: SCREEN_W * 0.25, y: SCREEN_H * 0.35, delay: 500 },
      { x: SCREEN_W * 0.75, y: SCREEN_H * 0.2, delay: 700 },
      { x: SCREEN_W * 0.5, y: SCREEN_H * 0.22, delay: 400 },
    ];

    const allParticles: Particle[] = [];
    const allAnimations: Animated.CompositeAnimation[] = [];

    bursts.forEach((burst) => {
      for (let i = 0; i < 14; i++) {
        const p = createParticle(burst.x, burst.y);
        allParticles.push(p);

        const endX = burst.x + (Math.random() - 0.5) * 280;
        const endY = burst.y + (Math.random() - 0.5) * 280;

        const anim = Animated.parallel([
          Animated.timing(p.x, {
            toValue: endX,
            duration: 600 + Math.random() * 600,
            delay: burst.delay,
            useNativeDriver: false,
          }),
          Animated.timing(p.y, {
            toValue: endY,
            duration: 600 + Math.random() * 600,
            delay: burst.delay,
            useNativeDriver: false,
          }),
          Animated.timing(p.opacity, {
            toValue: 0,
            duration: 800 + Math.random() * 400,
            delay: burst.delay + 300,
            useNativeDriver: false,
          }),
          Animated.timing(p.scale, {
            toValue: 0,
            duration: 800 + Math.random() * 400,
            delay: burst.delay + 300,
            useNativeDriver: false,
          }),
        ]);

        allAnimations.push(anim);
      }
    });

    particlesRef.current = allParticles;

    Animated.parallel(allAnimations).start(() => {
      onFinish?.();
    });

    return () => {
      allAnimations.forEach((a) => a.stop());
    };
  }, [visible, onFinish]);

  const styles = useMemo(() => createStyles(mode), [mode]);

  if (!visible || particlesRef.current.length === 0) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {particlesRef.current.map((p, i) => (
        <Animated.View
          key={i}
          style={[
            styles.particle,
            {
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              borderRadius: p.size / 2,
              backgroundColor: p.color,
              opacity: p.opacity,
              transform: [{ scale: p.scale }],
            },
          ]}
        />
      ))}
    </View>
  );
}

function createStyles(_mode: 'dark' | 'light') {
  return StyleSheet.create({
    container: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 999,
    },
    particle: {
      position: 'absolute',
    },
  });
}
