import {Layout, makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {
  createRef,
  Direction,
  linear,
  loop,
  slideTransition,
  waitFor,
} from '@motion-canvas/core';
import {addHeader, popIn, setupBackground, WindowDots} from '../lib/components';
import {alpha, C, F} from '../lib/theme';

type Step = {cmd: string} | {out: string; color?: string};

const SCRIPT: Step[] = [
  {cmd: 'python3 -c "print(sum(range(1, 101)))"'},
  {out: '5050'},
  {cmd: 'uptime'},
  {out: ' 16:42:07 up 12 days,  3:14,  2 users,  load average: 0.21, 0.18, 0.15'},
  {cmd: 'df -h /'},
  {out: 'Filesystem      Size  Used Avail Use% Mounted on', color: C.dim},
  {out: '/dev/nvme0n1p2  500G  212G  288G  43% /'},
  {cmd: 'python3 analyse.py ventes.csv'},
  {out: '✓ 12 480 lignes analysées — graphique.png généré', color: C.green},
];

const FS = 28;
/** Chasse d'un caractère de Fira Code (600/1000 em). */
const CW = FS * 0.6;

/**
 * Ligne monospace qui conserve les espaces multiples (Motion Canvas les
 * fusionne au rendu) : chaque mot est placé à sa colonne d'origine.
 */
function MonoLine({text, color}: {text: string; color: string}) {
  const tokens = [...text.matchAll(/\S+/g)];
  return (
    <Layout height={44} alignItems={'center'} marginLeft={(tokens[0]?.index ?? 0) * CW} opacity={0}>
      {tokens.map((t, i) => (
        <Txt
          text={t[0]}
          fontFamily={F.mono}
          fontSize={FS}
          fill={color}
          width={i < tokens.length - 1 ? (tokens[i + 1].index! - t.index!) * CW : null}
        />
      ))}
    </Layout>
  );
}

export default makeScene2D(function* (view) {
  yield* setupBackground(view, C.green, C.blue);

  const header = addHeader(view, {
    kicker: '05 · Terminal & code',
    title: "L'IA passe à la pratique",
    subtitle: 'Commandes shell, scripts Python, vérification de l’état du système…',
    accent: C.green,
  });

  const win = createRef<Rect>();
  const cmds: Txt[] = [];
  const cursors: Rect[] = [];
  const outs: Layout[] = [];

  const rows = SCRIPT.map(step => {
    if ('cmd' in step) {
      const t = (<Txt text={''} fontFamily={F.mono} fontSize={FS} fill={C.text} textWrap={'pre'} />) as Txt;
      const c = (<Rect width={15} height={FS + 4} fill={C.green} marginLeft={4} opacity={0} />) as Rect;
      cmds.push(t);
      cursors.push(c);
      return (
        <Layout alignItems={'center'} height={44}>
          <Txt text={'vinz@chat'} fontFamily={F.mono} fontSize={FS} fill={C.green} />
          <Txt text={':~$ '} fontFamily={F.mono} fontSize={FS} fill={C.blue} textWrap={'pre'} />
          {t}
          {c}
        </Layout>
      );
    }
    const o = (<MonoLine text={step.out} color={step.color ?? C.muted} />) as Layout;
    outs.push(o);
    return o;
  });

  view.add(
    <Rect
      ref={win}
      layout
      direction={'column'}
      y={110}
      width={1440}
      height={640}
      radius={24}
      fill={alpha(C.bgDeep, 0.96)}
      stroke={alpha(C.green, 0.3)}
      lineWidth={2}
      shadowColor={alpha('#000000', 0.5)}
      shadowBlur={60}
      clip
      opacity={0}
    >
      <Rect
        layout
        alignItems={'center'}
        justifyContent={'center'}
        width={'100%'}
        height={60}
        fill={alpha(C.surface, 0.9)}
      >
        <Layout layout={false} x={-1440 / 2 + 36}>
          {WindowDots()}
        </Layout>
        <Txt text={'VinzWorld[CHAT] — terminal'} fontFamily={F.mono} fontSize={22} fill={C.dim} />
      </Rect>
      <Layout direction={'column'} padding={32} paddingTop={24}>
        {rows}
      </Layout>
    </Rect>,
  );

  yield* slideTransition(Direction.Right, 0.7);
  yield* header();
  yield* popIn(win(), 0.5, 0.94);

  let ci = 0;
  let oi = 0;
  for (const step of SCRIPT) {
    if ('cmd' in step) {
      const cursor = cursors[ci];
      if (ci > 0) cursors[ci - 1].opacity(0);
      cursor.opacity(1);
      yield* waitFor(0.3);
      yield* cmds[ci].text(step.cmd, step.cmd.length * 0.04, linear);
      yield* waitFor(0.25);
      ci++;
    } else {
      outs[oi].opacity(1);
      oi++;
      yield* waitFor(0.15);
    }
  }
  const last = cursors[ci - 1];
  yield loop(() => last.opacity(0, 0).wait(0.45).to(1, 0).wait(0.45));
  yield* waitFor(2.4);
});
