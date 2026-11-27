import {Circle, Gradient, Layout, Line, makeScene2D, Node, Rect, Txt} from '@motion-canvas/2d';
import {
  createRef,
  Direction,
  easeInOutCubic,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, CatHead, noLayout, popIn, riseIn, setupBackground} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

const THUMB_W = 330;
const THUMB_H = 220;

function Page({badge, color, title}: {badge: string; color: string; title?: boolean}) {
  const lines = Array.from({length: 8}, (_, i) => (
    <Rect
      x={-58 + (i % 3 === 2 ? -12 : 0)}
      y={-48 + i * 17}
      offset={[-1, 0]}
      width={i % 3 === 2 ? 96 : 120}
      height={6}
      radius={3}
      fill={'#c7cbe0'}
    />
  ));
  return (
    <Node>
      <Rect width={THUMB_W} height={THUMB_H} fill={alpha(color, 0.12)} />
      <Rect width={150} height={190} y={6} radius={8} fill={'#f8fafc'} shadowBlur={20} shadowColor={alpha('#000000', 0.4)} />
      {title ? <Rect x={-58} y={-70} offset={[-1, 0]} width={80} height={10} radius={4} fill={color} /> : null}
      <Node x={-4} y={10}>{lines}</Node>
      <Rect x={70} y={-70} width={64} height={32} radius={8} fill={color}>
        <Txt text={badge} fontFamily={F.sans} fontWeight={800} fontSize={20} fill={'#ffffff'} />
      </Rect>
    </Node>
  );
}

function Photo() {
  return (
    <Node>
      <Rect
        width={THUMB_W}
        height={THUMB_H}
        fill={new Gradient({from: [0, -110], to: [0, 110], stops: [{offset: 0, color: '#38bdf8'}, {offset: 1, color: '#fde68a'}]})}
      />
      <Circle x={90} y={-50} size={60} fill={'#fef3c7'} />
      <Line closed points={[[-170, 110], [-90, -10], [-30, 50], [40, -30], [170, 110]]} fill={'#4c1d95'} />
      <Line closed points={[[-170, 110], [-60, 40], [10, 80], [90, 30], [170, 110]]} fill={'#1e1b4b'} />
    </Node>
  );
}

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.blue, C.violet);

  const header = addHeader(view, {
    kicker: '06 · Présentation & affichage',
    title: 'Tout s’affiche dans le chat',
    subtitle: 'Images PNG / JPEG, PDF, documents : visualisés directement, sans quitter la conversation',
    accent: C.blue,
  });

  const win = createRef<Rect>();
  const user = createRef<Rect>();
  const bot = createRef<Layout>();
  const typing = createRef<Rect>();
  const botText = createRef<Txt>();
  const previews = [createRef<Layout>(), createRef<Layout>(), createRef<Layout>()];

  const thumb = (content: Node, name: string, i: number) => (
    <Layout ref={previews[i]} direction={'column'} gap={10} opacity={0}>
      <Rect width={THUMB_W} height={THUMB_H} radius={16} clip stroke={alpha('#ffffff', 0.12)} lineWidth={2}>
        {noLayout(content)}
      </Rect>
      <Txt text={name} fontFamily={F.mono} fontSize={22} fill={C.muted} />
    </Layout>
  );

  view.add(
    <Rect
      ref={win}
      layout
      direction={'column'}
      y={130}
      width={1400}
      padding={36}
      gap={26}
      radius={28}
      fill={alpha(C.surface, 0.75)}
      stroke={alpha(C.blue, 0.3)}
      lineWidth={2}
      opacity={0}
    >
      <Rect
        ref={user}
        layout
        alignSelf={'end'}
        padding={20}
        paddingLeft={28}
        paddingRight={28}
        radius={24}
        fill={new Gradient({from: [-300, 0], to: [300, 0], stops: [{offset: 0, color: C.violet}, {offset: 1, color: C.blue}]})}
        opacity={0}
      >
        <Txt text={'Montre-moi la photo de la sortie et le rapport'} fontFamily={F.sans} fontSize={30} fill={'#ffffff'} />
      </Rect>
      <Layout ref={bot} gap={22} opacity={0}>
        <Rect width={64} height={64} radius={32} fill={alpha(C.cyan, 0.15)} clip>
          <CatHead variant={'kitten'} colorA={C.cyan} colorB={C.blue} scale={0.26} y={4} />
        </Rect>
        <Layout direction={'column'} gap={18}>
          <Rect ref={typing} layout alignSelf={'start'} gap={10} padding={18} radius={20} fill={alpha(C.bgDeep, 0.7)}>
            {[0, 1, 2].map(() => (
              <Circle size={12} fill={C.muted} />
            ))}
          </Rect>
          <Txt ref={botText} text={''} fontFamily={F.sans} fontSize={30} fill={C.text} />
          <Layout gap={28}>
            {thumb(<Photo />, 'sortie-velo.jpg', 0)}
            {thumb(<Page badge={'PDF'} color={C.red} />, 'rapport-2026.pdf', 1)}
            {thumb(<Page badge={'DOC'} color={C.blue} title />, 'compte-rendu.docx', 2)}
          </Layout>
        </Layout>
      </Layout>
    </Rect>,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* popIn(win(), 0.5, 0.95);
  yield* riseIn(user(), 0.5, 20);
  yield* bot().opacity(1, 0.3);
  yield* waitFor(0.8);
  typing().remove();
  yield* botText().text('Voici vos fichiers :', 0.5);
  yield* sequence(0.3, ...previews.map(p => popIn(p(), 0.5, 0.85)));
  yield* waitFor(0.6);
  for (const p of previews) {
    yield* p().scale(1.08, 0.35, easeInOutCubic);
    yield* waitFor(0.3);
    yield* p().scale(1, 0.3, easeInOutCubic);
  }
  yield* waitFor(1.4);
});
