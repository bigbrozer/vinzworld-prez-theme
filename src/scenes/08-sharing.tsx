import {Circle, Gradient, Layout, Line, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  delay,
  Direction,
  easeInOutCubic,
  linear,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, Icon, popIn, riseIn, setupBackground} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

const CARD_W = 600;
const SIDE_X = 650;

function Avatar({letter, a, b}: {letter: string; a: string; b: string}) {
  return (
    <Layout>
      <Circle
        size={150}
        fill={new Gradient({from: [-75, -75], to: [75, 75], stops: [{offset: 0, color: a}, {offset: 1, color: b}]})}
      />
      <Txt text={letter} fontFamily={F.sans} fontWeight={800} fontSize={70} fill={'#ffffff'} />
    </Layout>
  );
}

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.violet, C.cyan);

  const header = addHeader(view, {
    kicker: '08 · Partages',
    title: 'Partagez et collaborez',
    subtitle: 'Chats, fichiers et conversations à plusieurs entre utilisateurs du VinzWorld',
    accent: C.violetLight,
  });

  const card = createRef<Rect>();
  const shareBtn = createRef<Rect>();
  const reply = createRef<Rect>();
  const link = createRef<Rect>();
  const linkTxt = createRef<Txt>();
  const lines = [createRef<Line>(), createRef<Line>()];
  const people = [createRef<Layout>(), createRef<Layout>()];
  const online = [createRef<Circle>(), createRef<Circle>()];
  const packet = createRef<Circle>();
  const file = createRef<Rect>();

  view.add(
    <>
      {[-1, 1].map((s, i) => (
        <Line
          ref={lines[i]}
          points={[[s * (CARD_W / 2 + 10), 20], [s * (SIDE_X - 90), 20]]}
          stroke={alpha(C.violetLight, 0.7)}
          lineWidth={4}
          lineDash={[14, 10]}
          end={0}
        />
      ))}
      <Rect
        ref={card}
        layout
        direction={'column'}
        y={20}
        width={CARD_W}
        padding={30}
        gap={18}
        radius={28}
        fill={alpha(C.surface, 0.95)}
        stroke={alpha(C.violetLight, 0.4)}
        lineWidth={2}
        opacity={0}
      >
        <Layout alignItems={'center'} gap={14}>
          <Icon name={'chat'} color={C.violetLight} size={34} />
          <Txt text={'Recette du tiramisu'} fontFamily={F.sans} fontWeight={700} fontSize={32} fill={C.text} grow={1} />
          <Rect
            ref={shareBtn}
            layout
            alignItems={'center'}
            gap={8}
            paddingTop={8}
            paddingBottom={8}
            paddingLeft={14}
            paddingRight={16}
            radius={14}
            fill={alpha(C.violet, 0.25)}
          >
            <Icon name={'link'} color={C.violetLight} size={22} />
            <Txt text={'Partager'} fontFamily={F.sans} fontWeight={600} fontSize={22} fill={C.violetLight} />
          </Rect>
        </Layout>
        <Rect width={'70%'} height={22} radius={11} fill={alpha('#ffffff', 0.1)} />
        <Rect width={'90%'} height={22} radius={11} fill={alpha('#ffffff', 0.1)} />
        <Rect width={'55%'} height={22} radius={11} fill={alpha('#ffffff', 0.1)} />
        <Rect
          ref={reply}
          layout
          alignSelf={'start'}
          padding={14}
          paddingLeft={20}
          paddingRight={20}
          radius={18}
          fill={alpha(C.pink, 0.2)}
          opacity={0}
        >
          <Txt text={'Alice : j’ajoute du cacao sur le dessus !'} fontFamily={F.sans} fontSize={24} fill={C.text} />
        </Rect>
      </Rect>
      <Rect
        ref={link}
        layout
        alignItems={'center'}
        gap={16}
        y={300}
        paddingTop={14}
        paddingBottom={14}
        paddingLeft={24}
        paddingRight={24}
        radius={30}
        fill={alpha(C.bgDeep, 0.95)}
        stroke={alpha(C.green, 0.5)}
        lineWidth={2}
        opacity={0}
      >
        <Icon name={'link'} color={C.green} size={28} />
        <Txt ref={linkTxt} text={''} fontFamily={F.mono} fontSize={26} fill={C.cyan} />
        <Txt text={'Lien copié ✓'} fontFamily={F.sans} fontWeight={700} fontSize={24} fill={C.green} />
      </Rect>
      {[
        {name: 'Alice', role: 'Lit et répond au chat', a: C.pink, b: C.violet},
        {name: 'Bruno', role: 'Reçoit les fichiers', a: C.cyan, b: C.blue},
      ].map((p, i) => (
        <Layout
          ref={people[i]}
          layout
          direction={'column'}
          alignItems={'center'}
          gap={14}
          x={(i === 0 ? -1 : 1) * SIDE_X}
          y={70}
          opacity={0}
        >
          <Layout width={150} height={150}>
            <Layout layout={false}>
              <Avatar letter={p.name[0]} a={p.a} b={p.b} />
              <Circle ref={online[i]} x={52} y={52} size={34} fill={C.green} stroke={C.bg} lineWidth={6} scale={0} />
            </Layout>
          </Layout>
          <Txt text={p.name} fontFamily={F.sans} fontWeight={800} fontSize={36} fill={C.text} />
          <Txt text={p.role} fontFamily={F.sans} fontSize={24} fill={C.muted} />
        </Layout>
      ))}
      <Circle ref={packet} size={22} fill={C.violetLight} x={-(CARD_W / 2 + 10)} y={20} opacity={0} shadowBlur={20} shadowColor={C.violetLight} />
      <Rect
        ref={file}
        layout
        alignItems={'center'}
        gap={8}
        x={CARD_W / 2 + 10}
        y={-20}
        padding={10}
        paddingRight={14}
        radius={12}
        fill={alpha(C.amber, 0.2)}
        stroke={alpha(C.amber, 0.6)}
        lineWidth={2}
        opacity={0}
      >
        <Icon name={'file'} color={C.amber} size={24} />
        <Txt text={'recette.pdf'} fontFamily={F.mono} fontSize={20} fill={C.amber} />
      </Rect>
    </>,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* popIn(card(), 0.5, 0.92);
  yield* sequence(0.15, ...people.map(p => riseIn(p(), 0.5, 30)));
  yield* waitFor(0.3);

  // Partage du chat via un lien.
  yield* shareBtn().scale(0.9, 0.12).to(1, 0.2);
  yield* popIn(link(), 0.4, 0.9);
  yield* linkTxt().text('chat.ia.vinzworld.fr/s/7f3a9c', 0.9, linear);

  // Le lien part chez Alice, un fichier part chez Bruno.
  yield* all(
    ...lines.map(l => l().end(1, 0.6, easeInOutCubic)),
    delay(
      0.3,
      all(
        packet().opacity(1, 0.15),
        packet().x(-(SIDE_X - 90), 0.8, easeInOutCubic),
        file().opacity(1, 0.15),
        file().x(SIDE_X - 120, 0.9, easeInOutCubic),
      ),
    ),
  );
  yield* all(packet().opacity(0, 0.2), file().opacity(0, 0.25), ...online.map(o => o().scale(1, 0.4)));

  // Collaboration : Alice répond directement dans le chat partagé.
  yield* riseIn(reply(), 0.5, 15);
  yield* all(...lines.map(l => l().lineDashOffset(-96, 1.6, linear)));
  yield* waitFor(1);
});
