import { useCurrentFrame, useVideoConfig, interpolate, AbsoluteFill, spring } from 'remotion';

export const Intro = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const logoOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  const hnkSlide = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 80 } }),
    [0, 1],
    [-100, 0]
  );

  const squadfySlide = interpolate(
    spring({ frame, fps, config: { damping: 12, stiffness: 80 }, delay: 15 }),
    [0, 1],
    [100, 0]
  );

  const fadeOut = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a1a', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 60, transform: `scale(${logoScale})`, opacity: logoOpacity * fadeOut }}>
          <div style={{ transform: `translateX(${hnkSlide}px)` }}>
            <div style={{
              backgroundColor: '#2563eb',
              color: 'white',
              fontSize: 72,
              fontWeight: 'bold',
              fontFamily: 'Arial Black, sans-serif',
              padding: '20px 40px',
              borderRadius: 12,
              letterSpacing: 4,
              boxShadow: '0 8px 32px rgba(37, 99, 235, 0.4)',
            }}>
              HNK
            </div>
          </div>
          <div style={{ width: 4, height: 80, backgroundColor: '#4ade80', borderRadius: 2 }} />
          <div style={{ transform: `translateX(${squadfySlide}px)` }}>
            <div style={{
              backgroundColor: '#7c3aed',
              color: 'white',
              fontSize: 72,
              fontWeight: 'bold',
              fontFamily: 'Arial Black, sans-serif',
              padding: '20px 40px',
              borderRadius: 12,
              letterSpacing: 4,
              boxShadow: '0 8px 32px rgba(124, 58, 237, 0.4)',
            }}>
              SQUADFY
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
