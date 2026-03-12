import { useCurrentFrame, useVideoConfig, interpolate, AbsoluteFill, spring } from 'remotion';

type LowerThirdProps = {
  title: string;
  subtitle?: string;
};

export const LowerThird = ({ title, subtitle }: LowerThirdProps) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const slideIn = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent', justifyContent: 'flex-end', alignItems: 'flex-start', padding: 40 }}>
      <div
        style={{
          backgroundColor: 'rgba(10, 10, 26, 0.9)',
          padding: '24px 36px',
          borderRadius: 12,
          transform: `translateX(${slideIn * 200 - 200}px)`,
          opacity: opacity * fadeOut,
          borderLeft: '4px solid #2563eb',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div style={{ color: 'white', fontSize: 36, fontWeight: 'bold', fontFamily: 'Arial Black, sans-serif' }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ color: '#4ade80', fontSize: 22, fontFamily: 'Arial, sans-serif', marginTop: 4 }}>
            {subtitle}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
