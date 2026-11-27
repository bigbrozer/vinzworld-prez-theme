import {Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  createRef,
  Direction,
  easeInOutCubic,
  easeOutBack,
  sequence,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, Icon, IconBadge, popIn, setupBackground, slideIn} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

const FOLDERS = [
  {name: 'Travail', color: C.blue},
  {name: 'Perso', color: C.pink},
  {name: 'Projets', color: C.green},
];

const CHATS = [
  {title: 'Recette du tiramisu', tag: 'cuisine', folder: 1},
  {title: 'Script de sauvegarde NAS', tag: 'code', folder: 2},
  {title: 'Itinéraire à Lisbonne', tag: 'voyage', folder: 1},
  {title: 'Compte-rendu de réunion', tag: 'réunion', folder: 0},
  {title: 'Bug du lecteur vidéo', tag: 'code', folder: 2},
  {title: 'Planning du trimestre', tag: 'planning', folder: 0},
];

const FOLDER_X = 480;
const folderY = (i: number) => -150 + i * 190;

function Chip({tag, color}: {tag: string; color: string}) {
  return (
    <Rect
      layout
      alignItems={'center'}
      gap={6}
      paddingTop={6}
      paddingBottom={6}
      paddingLeft={12}
      paddingRight={14}
      radius={16}
      fill={alpha(color, 0.16)}
    >
      <Icon name={'tag'} color={color} size={18} />
      <Txt text={tag} fontFamily={F.sans} fontSize={22} fontWeight={600} fill={color} />
    </Rect>
  );
}

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.green, C.pink);

  const header = addHeader(view, {
    kicker: '07 · Organisation',
    title: 'Rangez vos conversations',
    subtitle: 'Des dossiers et des tags pour retrouver chaque échange en un clin d’œil',
    accent: C.green,
  });

  // Conversations en vrac.
  const items = CHATS.map(() => createRef<Rect>());
  const chips = CHATS.map(() => createRef<Layout>());
  CHATS.forEach((c, i) => {
    const color = FOLDERS[c.folder].color;
    view.add(
      <Rect
        ref={items[i]}
        layout
        alignItems={'center'}
        gap={18}
        x={-430}
        y={-200 + i * 96}
        width={660}
        height={80}
        paddingLeft={24}
        paddingRight={18}
        radius={18}
        fill={alpha(C.surface, 0.9)}
        stroke={alpha('#ffffff', 0.08)}
        lineWidth={2}
        opacity={0}
      >
        <Icon name={'chat'} color={C.muted} size={30} />
        <Txt text={c.title} fontFamily={F.sans} fontSize={30} fill={C.text} grow={1} />
        <Layout ref={chips[i]} opacity={0}>
          <Chip tag={`#${c.tag}`} color={color} />
        </Layout>
      </Rect>,
    );
  });

  // Dossiers.
  const folders = FOLDERS.map(() => createRef<Rect>());
  const counts = FOLDERS.map(() => createRef<Txt>());
  const folderTags = FOLDERS.map(() => createRef<Layout>());
  FOLDERS.forEach((f, i) => {
    view.add(
      <Rect
        ref={folders[i]}
        layout
        alignItems={'center'}
        gap={26}
        x={FOLDER_X}
        y={folderY(i)}
        width={600}
        height={160}
        paddingLeft={28}
        radius={26}
        fill={alpha(C.surface, 0.9)}
        stroke={alpha(f.color, 0.4)}
        lineWidth={2}
        opacity={0}
      >
        <Rect width={84} height={84}>
          <IconBadge name={'folder'} color={f.color} size={84} />
        </Rect>
        <Layout direction={'column'} gap={8}>
          <Layout alignItems={'center'} gap={16}>
            <Txt text={f.name} fontFamily={F.sans} fontWeight={800} fontSize={40} fill={C.text} />
            <Txt ref={counts[i]} text={'0 conversation'} fontFamily={F.sans} fontSize={24} fill={C.muted} />
          </Layout>
          <Layout ref={folderTags[i]} gap={10} height={36} />
        </Layout>
      </Rect>,
    );
  });

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* sequence(0.12, ...items.map(r => slideIn(r(), 0.45, -50)));
  yield* sequence(0.15, ...chips.map(c => popIn(c(), 0.4, 0.5)));
  yield* waitFor(0.4);
  yield* sequence(0.15, ...folders.map(f => slideIn(f(), 0.5, 60)));
  yield* waitFor(0.3);

  // Classement : chaque conversation rejoint son dossier.
  const n = FOLDERS.map(() => 0);
  const seen = FOLDERS.map(() => new Set<string>());
  yield* sequence(
    0.4,
    ...CHATS.map((c, i) =>
      (function* () {
        const item = items[i]();
        const fi = c.folder;
        yield* all(
          item.position([FOLDER_X - 40, folderY(fi)], 0.7, easeInOutCubic),
          item.scale(0.35, 0.7, easeInOutCubic),
          item.opacity(0, 0.7, easeInOutCubic),
        );
        n[fi]++;
        counts[fi]().text(`${n[fi]} conversation${n[fi] > 1 ? 's' : ''}`);
        if (!seen[fi].has(c.tag)) {
          seen[fi].add(c.tag);
          const chip = (<Layout opacity={0}><Chip tag={`#${c.tag}`} color={FOLDERS[fi].color} /></Layout>) as Layout;
          folderTags[fi]().add(chip);
          chip.scale(0.5);
          yield* all(
            chip.opacity(1, 0.3),
            chip.scale(1, 0.4, easeOutBack),
            folders[fi]().scale(1.05, 0.15).to(1, 0.25),
          );
        } else {
          yield* folders[fi]().scale(1.05, 0.15).to(1, 0.25);
        }
      })(),
    ),
  );

  yield* all(...folders.map((f, i) => f().stroke(FOLDERS[i].color, 0.5)));
  yield* waitFor(2);
});
