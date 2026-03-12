import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  AbsoluteFill,
  spring,
  Sequence,
} from 'remotion';

// ─── Types & Data ─────────────────────────────────────────────────────────────

type Lesson = {
  number: string;
  title: string;
  subtitle: string;
  accent: string;
  accentEnd: string;
  emoji: string;
  points: string[];
};

const LESSONS: Lesson[] = [
  {
    number: '01',
    title: 'O que é Inteligência Artificial?',
    subtitle: 'A tecnologia que está transformando o mundo',
    accent: '#818cf8',
    accentEnd: '#c084fc',
    emoji: '🧠',
    points: [
      'IA são sistemas que realizam tarefas que normalmente exigem inteligência humana',
      'O campo nasceu em 1956 e passou por décadas de avanços e "invernos da IA"',
      'Hoje está presente em smartphones, streaming, saúde e finanças',
    ],
  },
  {
    number: '02',
    title: 'Machine Learning',
    subtitle: 'Quando máquinas aprendem com dados',
    accent: '#38bdf8',
    accentEnd: '#6366f1',
    emoji: '📊',
    points: [
      'ML é um subcampo onde algoritmos aprendem padrões diretamente de exemplos',
      'Em vez de programar regras, você fornece dados e o modelo as descobre sozinho',
      'Aplicações: detecção de fraudes, filtros de spam, previsão de demanda',
    ],
  },
  {
    number: '03',
    title: 'Redes Neurais & Deep Learning',
    subtitle: 'Inspiradas no funcionamento do cérebro',
    accent: '#c084fc',
    accentEnd: '#f472b6',
    emoji: '⚡',
    points: [
      'Redes neurais são camadas de "neurônios" artificiais conectados e ponderados',
      'Deep Learning empilha muitas camadas — cada uma extrai features mais abstratas',
      'Revolucionou visão computacional, voz e processamento de linguagem natural',
    ],
  },
  {
    number: '04',
    title: 'LLMs e Modelos de Linguagem',
    subtitle: 'A revolução da IA generativa com texto',
    accent: '#34d399',
    accentEnd: '#38bdf8',
    emoji: '💬',
    points: [
      'LLMs são treinados em trilhões de tokens para prever o próximo token mais provável',
      'GPT-4, Claude e Gemini emergem capacidades de raciocínio e geração sofisticadas',
      'Usados em escrita, código, análise, resumo, tradução e chatbots inteligentes',
    ],
  },
  {
    number: '05',
    title: 'Prompt Engineering',
    subtitle: 'A arte de se comunicar com a IA',
    accent: '#fbbf24',
    accentEnd: '#f87171',
    emoji: '✍️',
    points: [
      'Prompt é a instrução textual que orienta o comportamento de um modelo de IA',
      'Prompts eficazes são específicos, contextualizam o papel e indicam o formato',
      'Chain-of-Thought e Few-shot são técnicas que melhoram drasticamente os resultados',
    ],
  },
];

export const COVER_FRAMES = 150;
export const LESSON_FRAMES = 240;
export const OUTRO_FRAMES = 150;
export const MINI_COURSE_TOTAL_FRAMES =
  COVER_FRAMES + LESSONS.length * LESSON_FRAMES + OUTRO_FRAMES;

// ─── Shared Helpers ───────────────────────────────────────────────────────────

const fi = (from: number, to: number, frame: number) =>
  interpolate(frame, [from, to], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

// ─── Background ───────────────────────────────────────────────────────────────

const Orb = ({
  x, y, size, color, blur = 80, opacity = 0.45,
}: {
  x: number; y: number; size: number; color: string; blur?: number; opacity?: number;
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: size,
      height: size,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${color}70 0%, transparent 70%)`,
      filter: `blur(${blur}px)`,
      opacity,
      pointerEvents: 'none',
    }}
  />
);

const Background = ({ accent, accentEnd }: { accent: string; accentEnd: string }) => (
  <>
    {/* Base */}
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#04040f' }} />

    {/* Gradient orbs */}
    <Orb x={-250} y={-180} size={800} color={accent} opacity={0.38} />
    <Orb x={1350} y={550} size={700} color={accentEnd} opacity={0.32} />
    <Orb x={700} y={850} size={500} color={accent} opacity={0.18} blur={100} />

    {/* Subtle dot grid */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
        backgroundPosition: '24px 24px',
      }}
    />

    {/* Vignette */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(ellipse at center, transparent 50%, rgba(4,4,15,0.7) 100%)',
      }}
    />
  </>
);

// ─── Progress Bar ─────────────────────────────────────────────────────────────

const TopProgressBar = ({
  progress,
  accent,
  accentEnd,
}: {
  progress: number;
  accent: string;
  accentEnd: string;
}) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      backgroundColor: 'rgba(255,255,255,0.06)',
    }}
  >
    <div
      style={{
        width: `${Math.min(progress * 100, 100)}%`,
        height: '100%',
        background: `linear-gradient(90deg, ${accent}, ${accentEnd})`,
        borderRadius: '0 2px 2px 0',
        boxShadow: `0 0 12px ${accent}80`,
      }}
    />
  </div>
);

// ─── COVER SCENE ──────────────────────────────────────────────────────────────

const CoverScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sp = (delay = 0, d = 14, s = 80) =>
    spring({ frame, fps, delay, config: { damping: d, stiffness: s } });

  return (
    <AbsoluteFill>
      <Background accent="#818cf8" accentEnd="#c084fc" />

      {/* Large decorative AI text in background */}
      <div
        style={{
          position: 'absolute',
          right: -60,
          bottom: -80,
          fontSize: 500,
          fontWeight: 900,
          fontFamily: 'Arial Black, sans-serif',
          background: 'linear-gradient(135deg, rgba(129,140,248,0.06), rgba(192,132,252,0.03))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1,
          userSelect: 'none',
          opacity: fi(0, 60, frame),
        }}
      >
        AI
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 160px',
        }}
      >
        {/* Badge */}
        <div
          style={{
            opacity: fi(0, 20, frame),
            transform: `scale(${sp()})`,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(129,140,248,0.15), rgba(192,132,252,0.15))',
              border: '1px solid rgba(129,140,248,0.45)',
              borderRadius: 100,
              padding: '10px 28px',
              fontSize: 15,
              color: '#a5b4fc',
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: 'uppercase',
              fontFamily: 'Arial, sans-serif',
            }}
          >
            Mini Curso
          </div>
        </div>

        {/* Main title */}
        <div
          style={{
            opacity: fi(10, 40, frame),
            transform: `translateY(${interpolate(sp(10), [0, 1], [40, 0])}px)`,
            textAlign: 'center',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontSize: 28,
              color: '#6366f1',
              fontFamily: 'Arial, sans-serif',
              fontWeight: 700,
              letterSpacing: 10,
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            Inteligência Artificial
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              fontFamily: 'Arial Black, sans-serif',
              lineHeight: 0.92,
              background: 'linear-gradient(140deg, #ffffff 10%, #c4b5fd 50%, #818cf8 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Do Zero ao
            <br />
            Prompting
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: fi(40, 65, frame),
            transform: `translateY(${interpolate(sp(40), [0, 1], [20, 0])}px)`,
            textAlign: 'center',
            marginBottom: 64,
          }}
        >
          <div
            style={{
              fontSize: 28,
              color: '#64748b',
              fontFamily: 'Arial, sans-serif',
              fontWeight: 400,
            }}
          >
            5 aulas essenciais para entender e usar IA no dia a dia
          </div>
        </div>

        {/* Lesson pills */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          {LESSONS.map((lesson, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 100,
                padding: '10px 20px',
                opacity: fi(55 + i * 10, 75 + i * 10, frame),
                transform: `translateY(${interpolate(
                  frame,
                  [55 + i * 10, 75 + i * 10],
                  [12, 0],
                  { extrapolateRight: 'clamp' }
                )}px)`,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${lesson.accent}, ${lesson.accentEnd})`,
                  boxShadow: `0 0 8px ${lesson.accent}80`,
                }}
              />
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: '#94a3b8',
                  fontFamily: 'Arial, sans-serif',
                }}
              >
                {lesson.number} · {lesson.title.split(' ').slice(0, 3).join(' ')}…
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom brand */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#1e293b',
          fontSize: 14,
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 2,
          opacity: fi(80, 110, frame),
        }}
      >
        SQUADFY × HNK — 2026
      </div>
    </AbsoluteFill>
  );
};

// ─── LESSON SCENE ─────────────────────────────────────────────────────────────

const LessonScene = ({
  lesson,
  lessonIndex,
}: {
  lesson: Lesson;
  lessonIndex: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sp = (delay = 0, d = 14, s = 80) =>
    spring({ frame, fps, delay, config: { damping: d, stiffness: s } });

  const fadeOut = interpolate(
    frame,
    [LESSON_FRAMES - 35, LESSON_FRAMES - 5],
    [1, 0],
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
  );

  const slideUp = (delay: number) =>
    interpolate(sp(delay, 12, 90), [0, 1], [28, 0]);

  const slideRight = (delay: number) =>
    interpolate(sp(delay, 14, 80), [0, 1], [-36, 0]);

  // Animated divider width
  const dividerWidth = interpolate(frame, [50, 90], [0, 520], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background accent={lesson.accent} accentEnd={lesson.accentEnd} />
      <TopProgressBar
        progress={(lessonIndex + fi(0, LESSON_FRAMES, frame)) / LESSONS.length}
        accent={lesson.accent}
        accentEnd={lesson.accentEnd}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          padding: '80px 100px',
          gap: 90,
          opacity: fadeOut,
        }}
      >
        {/* ── LEFT COLUMN ── */}
        <div
          style={{
            width: 480,
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            height: '100%',
          }}
        >
          {/* Decorative huge number */}
          <div
            style={{
              position: 'absolute',
              fontSize: 340,
              fontWeight: 900,
              fontFamily: 'Arial Black, sans-serif',
              lineHeight: 1,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: `linear-gradient(135deg, ${lesson.accent}22, ${lesson.accentEnd}10)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              userSelect: 'none',
              opacity: fi(0, 30, frame),
              whiteSpace: 'nowrap',
            }}
          >
            {lesson.number}
          </div>

          {/* Emoji glow circle */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              opacity: fi(5, 30, frame),
              transform: `scale(${sp(5, 10, 140)})`,
            }}
          >
            {/* Outer glow ring */}
            <div
              style={{
                position: 'absolute',
                inset: -24,
                borderRadius: '50%',
                border: `1px solid ${lesson.accent}35`,
                boxShadow: `0 0 60px ${lesson.accent}30, inset 0 0 40px ${lesson.accent}10`,
              }}
            />
            {/* Inner circle */}
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: '50%',
                background: `radial-gradient(circle at 35% 35%, ${lesson.accent}30, ${lesson.accentEnd}15 60%, transparent)`,
                border: `1.5px solid ${lesson.accent}45`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 96,
                boxShadow: `0 0 80px ${lesson.accent}25`,
              }}
            >
              {lesson.emoji}
            </div>
          </div>

          {/* Vertical progress track */}
          <div
            style={{
              position: 'absolute',
              right: -10,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              opacity: fi(40, 65, frame),
            }}
          >
            {LESSONS.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i === lessonIndex ? 4 : 4,
                  height: i === lessonIndex ? 32 : 10,
                  borderRadius: 4,
                  background:
                    i === lessonIndex
                      ? `linear-gradient(180deg, ${lesson.accent}, ${lesson.accentEnd})`
                      : i < lessonIndex
                      ? `${lesson.accent}60`
                      : 'rgba(255,255,255,0.12)',
                  boxShadow: i === lessonIndex ? `0 0 10px ${lesson.accent}80` : 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {/* Lesson badge */}
          <div
            style={{
              marginBottom: 28,
              opacity: fi(0, 20, frame),
              transform: `scale(${sp(0, 14, 100)})`,
              alignSelf: 'flex-start',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: `linear-gradient(135deg, ${lesson.accent}18, ${lesson.accentEnd}12)`,
                border: `1px solid ${lesson.accent}50`,
                borderRadius: 100,
                padding: '9px 22px',
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  fontFamily: 'Arial, sans-serif',
                  letterSpacing: 4,
                  textTransform: 'uppercase',
                  background: `linear-gradient(135deg, ${lesson.accent}, ${lesson.accentEnd})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Aula {lesson.number}
              </span>
              <div
                style={{
                  width: 1,
                  height: 14,
                  background: `${lesson.accent}50`,
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: '#475569',
                  fontFamily: 'Arial, sans-serif',
                  fontWeight: 600,
                }}
              >
                {lessonIndex + 1} de {LESSONS.length}
              </span>
            </div>
          </div>

          {/* Title */}
          <div
            style={{
              opacity: fi(15, 42, frame),
              transform: `translateY(${slideUp(15)}px)`,
              marginBottom: 14,
            }}
          >
            <h2
              style={{
                fontSize: 58,
                fontWeight: 900,
                fontFamily: 'Arial Black, sans-serif',
                lineHeight: 1.08,
                color: '#f1f5f9',
                margin: 0,
              }}
            >
              {lesson.title}
            </h2>
          </div>

          {/* Subtitle */}
          <div
            style={{
              opacity: fi(30, 52, frame),
              transform: `translateY(${slideUp(30)}px)`,
              marginBottom: 36,
            }}
          >
            <p
              style={{
                fontSize: 22,
                color: '#64748b',
                fontFamily: 'Arial, sans-serif',
                margin: 0,
                fontWeight: 400,
              }}
            >
              {lesson.subtitle}
            </p>
          </div>

          {/* Animated divider */}
          <div
            style={{
              width: dividerWidth,
              height: 1.5,
              background: `linear-gradient(90deg, ${lesson.accent}, ${lesson.accentEnd}80, transparent)`,
              marginBottom: 40,
              boxShadow: `0 0 12px ${lesson.accent}40`,
            }}
          />

          {/* Bullet points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {lesson.points.map((point, i) => {
              const delay = 60 + i * 28;
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 18,
                    opacity: fi(delay, delay + 22, frame),
                    transform: `translateX(${slideRight(delay)}px)`,
                  }}
                >
                  {/* Number bubble */}
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${lesson.accent}, ${lesson.accentEnd})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#04040f',
                      fontFamily: 'Arial, sans-serif',
                      flexShrink: 0,
                      marginTop: 3,
                      boxShadow: `0 4px 16px ${lesson.accent}50`,
                    }}
                  >
                    {i + 1}
                  </div>

                  {/* Point card */}
                  <div
                    style={{
                      flex: 1,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 12,
                      padding: '12px 20px',
                      borderLeft: `3px solid ${lesson.accent}60`,
                    }}
                  >
                    <p
                      style={{
                        fontSize: 21,
                        color: '#cbd5e1',
                        fontFamily: 'Arial, sans-serif',
                        lineHeight: 1.45,
                        margin: 0,
                        fontWeight: 400,
                      }}
                    >
                      {point}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom brand */}
      <div
        style={{
          position: 'absolute',
          bottom: 28,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#1e293b',
          fontSize: 13,
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 2,
          opacity: fi(80, 110, frame) * fadeOut,
        }}
      >
        SQUADFY × HNK — 2026
      </div>
    </AbsoluteFill>
  );
};

// ─── OUTRO SCENE ──────────────────────────────────────────────────────────────

const OutroScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sp = (delay = 0, d = 12, s = 120) =>
    spring({ frame, fps, delay, config: { damping: d, stiffness: s } });

  return (
    <AbsoluteFill>
      <Background accent="#818cf8" accentEnd="#34d399" />
      <TopProgressBar progress={1} accent="#818cf8" accentEnd="#34d399" />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 160px',
        }}
      >
        {/* Check circle */}
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #34d399, #0ea5e9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 64,
            color: '#04040f',
            marginBottom: 44,
            transform: `scale(${sp(0, 10, 160)})`,
            opacity: fi(0, 20, frame),
            boxShadow: '0 0 100px rgba(52,211,153,0.45), 0 0 40px rgba(14,165,233,0.3)',
          }}
        >
          ✓
        </div>

        {/* Title */}
        <div
          style={{
            opacity: fi(18, 42, frame),
            transform: `translateY(${interpolate(sp(18), [0, 1], [24, 0])}px)`,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              fontFamily: 'Arial Black, sans-serif',
              background: 'linear-gradient(135deg, #ffffff, #94a3b8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Curso Concluído!
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: fi(32, 55, frame),
            transform: `translateY(${interpolate(sp(32), [0, 1], [16, 0])}px)`,
            marginBottom: 60,
          }}
        >
          <div
            style={{
              fontSize: 28,
              color: '#64748b',
              fontFamily: 'Arial, sans-serif',
              fontWeight: 400,
            }}
          >
            Você completou as 5 aulas do Mini Curso de IA
          </div>
        </div>

        {/* All lessons recap pills */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            justifyContent: 'center',
            maxWidth: 1300,
          }}
        >
          {LESSONS.map((lesson, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: `linear-gradient(135deg, ${lesson.accent}16, ${lesson.accentEnd}10)`,
                border: `1px solid ${lesson.accent}40`,
                borderRadius: 100,
                padding: '12px 22px',
                opacity: fi(48 + i * 10, 68 + i * 10, frame),
                transform: `translateY(${interpolate(
                  frame,
                  [48 + i * 10, 68 + i * 10],
                  [14, 0],
                  { extrapolateRight: 'clamp' }
                )}px)`,
                boxShadow: `0 0 20px ${lesson.accent}15`,
              }}
            >
              <span style={{ fontSize: 20 }}>{lesson.emoji}</span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: 'Arial, sans-serif',
                  color: '#94a3b8',
                }}
              >
                {lesson.number} · {lesson.title.length > 22 ? lesson.title.slice(0, 20) + '…' : lesson.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#1e293b',
          fontSize: 14,
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 2,
          opacity: fi(80, 110, frame),
        }}
      >
        SQUADFY × HNK — 2026
      </div>
    </AbsoluteFill>
  );
};

// ─── ROOT COMPONENT ───────────────────────────────────────────────────────────

export const MiniCourseIA = () => {
  return (
    <AbsoluteFill>
      {/* Cover */}
      <Sequence from={0} durationInFrames={COVER_FRAMES}>
        <CoverScene />
      </Sequence>

      {/* Lessons */}
      {LESSONS.map((lesson, i) => (
        <Sequence
          key={lesson.number}
          from={COVER_FRAMES + i * LESSON_FRAMES}
          durationInFrames={LESSON_FRAMES}
        >
          <LessonScene lesson={lesson} lessonIndex={i} />
        </Sequence>
      ))}

      {/* Outro */}
      <Sequence
        from={COVER_FRAMES + LESSONS.length * LESSON_FRAMES}
        durationInFrames={OUTRO_FRAMES}
      >
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
