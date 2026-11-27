import {Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  Direction,
  easeInOutCubic,
  linear,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, IconBadge, IconName, setupBackground, slideIn} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

interface Tool {
  icon: IconName;
  name: string;
  hint: string;
  color: string;
}

const TOOLS: Tool[] = [
  {icon: 'globe', name: 'Navigateur web', hint: 'Ouvre et lit des pages pour vous', color: C.cyan},
  {icon: 'search', name: 'Recherche web', hint: "Trouve l'information à jour", color: C.blue},
  {icon: 'code', name: 'Exécution de code', hint: 'Python et autres langages', color: C.green},
  {icon: 'file', name: 'Lecture / écriture de fichiers', hint: 'Lit, crée et modifie vos fichiers', color: C.amber},
  {icon: 'image', name: 'Affichage de fichiers et images', hint: 'Montre le résultat dans le chat', color: C.pink},
  {icon: 'database', name: 'Base de connaissances', hint: 'Cherche dans vos documents', color: C.violetLight},
  {icon: 'chat', name: 'Requête de chat', hint: 'Retrouve vos conversations passées', color: C.cyan},
  {icon: 'users', name: "Recherche d'utilisateurs", hint: 'Trouve les membres du VinzWorld', color: C.blue},
];

const EXAMPLES = [
  {ask: '« Quelle météo demain à Lyon ? »', tool: 1},
  {ask: '« Trace-moi la courbe de mes dépenses »', tool: 2},
];

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.cyan, C.violet);

  const header = addHeader(view, {
    kicker: '02 · Outils intégrés',
    title: "L'IA a des outils",
    subtitle: "Elle les invoque automatiquement, quand elle en a besoin",
    accent: C.cyan,
  });

  const items = TOOLS.map(() => createRef<Rect>());
  TOOLS.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    view.add(
      <Rect
        ref={items[i]}
        layout
        alignItems={'center'}
        gap={28}
        x={col === 0 ? -400 : 400}
        y={-150 + row * 136}
        width={760}
        height={112}
        paddingLeft={24}
        radius={24}
        fill={alpha(C.surface, 0.8)}
        stroke={alpha(t.color, 0.25)}
        lineWidth={2}
        shadowBlur={40}
        shadowColor={alpha(t.color, 0)}
        opacity={0}
      >
        <Rect width={72} height={72}>
          <IconBadge name={t.icon} color={t.color} size={72} />
        </Rect>
        <Layout direction={'column'} gap={6}>
          <Txt text={t.name} fontFamily={F.sans} fontWeight={700} fontSize={34} fill={C.text} />
          <Txt text={t.hint} fontFamily={F.sans} fontSize={24} fill={C.muted} />
        </Layout>
      </Rect>,
    );
  });

  const demo = createRef<Rect>();
  const ask = createRef<Txt>();
  const call = createRef<Txt>();
  view.add(
    <Rect
      ref={demo}
      layout
      alignItems={'center'}
      gap={24}
      y={430}
      paddingTop={18}
      paddingBottom={18}
      paddingLeft={34}
      paddingRight={34}
      radius={40}
      fill={alpha(C.bgDeep, 0.9)}
      stroke={alpha(C.cyan, 0.4)}
      lineWidth={2}
      opacity={0}
    >
      <Txt text={'Vous'} fontFamily={F.sans} fontWeight={700} fontSize={28} fill={C.violetLight} />
      <Txt ref={ask} text={''} fontFamily={F.sans} fontSize={28} fill={C.text} />
      <Txt text={'→'} fontFamily={F.sans} fontSize={30} fill={C.dim} />
      <Txt ref={call} text={''} fontFamily={F.mono} fontSize={26} fill={C.cyan} />
    </Rect>,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* sequence(0.18, ...items.map(r => slideIn(r(), 0.5, -50)));
  yield* waitFor(1.2);

  yield* demo().opacity(1, 0.4);
  for (const ex of EXAMPLES) {
    const item = items[ex.tool]();
    const tool = TOOLS[ex.tool];
    call().text('');
    yield* ask().text(ex.ask, 1, linear);
    yield* all(
      call().text(`outil : ${tool.name}`, 0.6, linear),
      item.scale(1.05, 0.4, easeInOutCubic),
      item.stroke(tool.color, 0.4),
      item.shadowColor(alpha(tool.color, 0.5), 0.4),
    );
    yield* waitFor(1.6);
    yield* all(
      item.scale(1, 0.4, easeInOutCubic),
      item.stroke(alpha(tool.color, 0.25), 0.4),
      item.shadowColor(alpha(tool.color, 0), 0.4),
      ex === EXAMPLES[EXAMPLES.length - 1] ? demo().opacity(0, 0.4) : all(ask().text('', 0.3), call().text('', 0.3)),
    );
  }
  yield* waitFor(0.6);
});
