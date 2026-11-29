// One system at five stages, pencilled. The three layers are the ones in the logo.
const top = (y, w = 130) => `M260 ${y - w * 0.44}L${260 + w} ${y}L260 ${y + w * 0.44}L${260 - w} ${y}Z`;
const side = (y, w = 130, t = 26) => `M${260 - w} ${y}v${t}L260 ${y + w * 0.44 + t}L${260 + w} ${y + t}v-${t}M260 ${y + w * 0.44}v${t}`;
const solid = (y, t, w = 130) => `M${260 - w} ${y}L260 ${y - w * 0.44}L${260 + w} ${y}v${t}L260 ${y + w * 0.44 + t}L${260 - w} ${y + t}Z`;
const hatch = (y, w = 130, n = 11, t = 26) => Array.from({ length: n }, (_, i) => {
  const x = 260 + 8 + (i * (w - 12)) / n, d = (260 + w - x) * 0.44;
  return `M${x} ${y + d + 2}l5 ${t - 4}`;
}).join('');
const Line = ({ d, ...p }) => <path d={d} pathLength="1" className="pencil" {...p} />;

const DRAWINGS = {
  idea: (
    <>
      <Line d="M148 390C150 356 138 338 124 318C98 280 104 222 148 198C196 172 258 190 270 240L290 284C292 292 284 296 274 297L275 328C275 346 258 350 236 346L232 390" />
      <Line d="M168 268C166 250 180 238 194 246C206 254 200 272 190 278" />
      <Line d="M168 220C190 196 236 208 238 238C240 266 196 262 200 240C204 222 226 230 220 244C214 256 182 250 176 232" />
      <Line d="M284 190a7 7 0 1 1 1 0M306 160a11 11 0 1 1 1 0" />
      <Line d="M318 150C286 140 286 92 324 88C328 46 388 34 410 62C448 40 496 70 480 104C508 126 488 160 452 154C434 178 384 178 370 158C352 170 328 166 318 150" />
      <Line d="M394 72L446 94L396 116L342 95ZM342 106L394 128L448 104M344 118L396 141L444 116" />
      <Line d="M338 244q30 -10 54 2M346 262q34 -10 70 4M352 282q20 -6 34 0" />
    </>
  ),
  inquiry: (
    <>
      <Line d="M54 66L288 54L304 380L70 392ZM140 72q0 -30 32 -32q30 0 34 28l-6 14l-56 3z" />
      {[0, 1, 2, 3].map((i) => <Line key={i} d={`M92 ${128 + i * 60}l26 -2l2 26l-26 2zM140 ${134 + i * 60}q56 -8 116 -6M142 ${148 + i * 60}q36 -4 ${70 - i * 8} -4`} />)}
      {[0, 1, 2].map((i) => <Line key={i} strokeWidth="5" d={`M96 ${138 + i * 60}l10 12l22 -32`} />)}
      <Line d="M402 108a66 66 0 1 1 -1 0M444 226L490 312M436 232L480 318q8 4 10 -6" />
      <Line strokeWidth="6" d="M380 158q0 -26 24 -26q26 2 24 26q-2 16 -24 26v14M404 212v4" />
      <Line d="M340 344q26 -22 60 -6M352 366q34 -18 92 -4M396 330l10 8l-14 8" />
    </>
  ),
  blueprint: (
    <>
      {[96, 206, 316].map((y) => <Line key={y} d={top(y) + side(y, 130, 18)} />)}
      <path d="M130 96V316M390 96V316M260 154V376M260 40V148" className="pencil-dash" />
      <Line d="M70 96V316M60 96h20M60 316h20M64 106l6 -10l6 10M64 306l6 10l6 -10" />
      <Line d="M130 396L260 396L390 396M130 388v16M390 388v16M140 391l-10 5l10 5M380 391l10 5l-10 5" />
      <Line d="M392 96h54l20 -18M392 206h54l20 -18M392 316h54l20 -18" />
      <Line d="M260 62a44 34 0 1 1 -1 0M214 206L260 186L306 206L260 226ZM220 316h80M236 304l48 24M284 304l-48 24" />
    </>
  ),
  build: (
    <>
      <Line d={top(310) + side(310, 130, 34)} /><Line d={hatch(310, 130, 13, 34)} />
      <path d={solid(250, 34)} className="fill-paper" />
      <Line d={top(250) + side(250, 130, 34)} /><Line d={hatch(250, 130, 13, 34)} />
      <path d={top(196)} className="pencil-dash" />
      <Line d={top(112) + side(112, 130, 22)} />
      <Line d="M130 112L260 34L390 112M260 34v-8q0 -12 10 -12q12 2 8 14M260 14V0" />
      <path d="M260 180v36" className="pencil-dash" /><Line d="M246 206l14 16l14 -16" />
      <Line d="M36 396V150M60 396V150M36 180h24M36 214h24M36 248h24M36 282h24M36 316h24M36 350h24M36 382h24" />
      <Line d="M428 384l60 -60M440 396l60 -60M428 384q-12 8 -2 16q8 6 14 -4M488 324q10 -14 22 -4q8 10 -10 16" />
    </>
  ),
  unveiling: (
    <>
      <path d={solid(260, 36)} className="fill-slate" /><Line d={top(260) + side(260, 130, 36)} /><Line d={hatch(260, 130, 14, 36)} />
      <path d={solid(206, 34)} className="fill-light" /><Line d={top(206) + side(206, 130, 34)} />
      <path d={solid(150, 34)} className="fill-amber" /><Line d={top(150) + side(150, 130, 34)} /><Line d={hatch(150, 130, 14, 34)} />
      <Line d="M86 336C60 350 40 372 64 384C110 404 150 368 190 384C236 402 270 372 320 386C372 400 412 366 454 384C480 392 486 362 448 342M110 362q14 8 12 18M232 364q-8 8 -4 24M356 366q10 8 6 20" />
      <Line d="M260 70V28M160 86L136 48M360 86L384 48M92 128L52 108M428 128L468 108" strokeWidth="5" />
    </>
  ),
};

export default function ProcessSketch({ id }) {
  return <svg className={`sketch sketch--${id}`} viewBox="0 0 520 420" aria-hidden="true">{DRAWINGS[id]}</svg>;
}
