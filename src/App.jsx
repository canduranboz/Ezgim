import { useState } from 'react'
import './App.css'

const flowers = [
  { id: 'center', x: 350, y: 205, scale: 1.08, delay: '2.2s' },
  { id: 'left', x: 220, y: 270, scale: 0.72, delay: '2.8s' },
  { id: 'right', x: 480, y: 260, scale: 0.78, delay: '3s' },
  { id: 'small-left', x: 292, y: 342, scale: 0.52, delay: '3.45s' },
  { id: 'small-right', x: 407, y: 350, scale: 0.55, delay: '3.6s' },
]

function Flower({ id, x, y, scale, delay }) {
  return (
    <g className="flower" transform={`translate(${x} ${y}) scale(${scale})`} style={{ '--delay': delay }}>
      <g className="petals">
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(45)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(90)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(135)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(180)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(225)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(270)" />
        <ellipse className="draw petal" cx="0" cy="-48" rx="25" ry="48" transform="rotate(315)" />
      </g>
      <circle className="draw flower-center" r="23" />
      <circle className="draw flower-center-inner" r="15" />
      <g className="center-specks">
        <circle cx="-7" cy="-3" r="1.7" /><circle cx="3" cy="-8" r="1.5" />
        <circle cx="9" cy="-1" r="1.6" /><circle cx="-2" cy="7" r="1.5" />
        <circle cx="6" cy="8" r="1.3" /><circle cx="-10" cy="5" r="1.2" />
      </g>
    </g>
  )
}

export default function App() {
  const [drawing, setDrawing] = useState(0)

  return (
    <main className="page">
      <section className="paper" aria-label="Kara kalem çiçek buketi çizimi">
        <header className="topline">
          <span className="eyebrow">BİR DEMET İYİLİK</span>
          <span className="edition">No. 01 <i /> 2026</span>
        </header>

        <div className="caption caption-left" aria-hidden="true"><span>çiçeklerin dili</span><b>SESSİZCE ANLATIR</b></div>
        <div className="caption caption-right" aria-hidden="true"><span>elde çizildi</span><b>╱ 01 — 05</b></div>

        <svg key={drawing} className="bouquet" viewBox="0 0 700 700" role="img" aria-labelledby="art-title art-desc">
          <title id="art-title">Kara kalem çiçek buketi</title>
          <desc id="art-desc">Her sayfa açılışında yeniden çizilen, kurdeleyle bağlanmış beş çiçekten oluşan siyah beyaz buket.</desc>
          <defs>
            <pattern id="paper-grain" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="2" r=".45" fill="#292724" opacity=".15" />
              <circle cx="6" cy="5" r=".35" fill="#292724" opacity=".12" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="700" height="700" fill="url(#paper-grain)" opacity=".22" />

          <g className="stems">
            <path className="draw" d="M350 608 C344 530 350 442 350 214" />
            <path className="draw" d="M342 605 C320 514 275 415 220 270" />
            <path className="draw" d="M358 604 C384 510 437 400 480 260" />
            <path className="draw" d="M347 580 C333 492 310 416 292 342" />
            <path className="draw" d="M356 582 C370 495 392 421 407 350" />
            <path className="draw stem-echo" d="M337 593 C316 509 270 414 215 276" />
            <path className="draw stem-echo" d="M364 593 C391 499 443 402 485 266" />
          </g>

          <g className="leaves">
            <path className="draw leaf" d="M300 438 C252 429 221 398 218 362 C255 358 290 383 300 438Z" />
            <path className="draw leaf" d="M400 438 C448 427 479 395 482 359 C445 357 410 382 400 438Z" />
            <path className="draw leaf" d="M278 500 C237 493 207 468 202 434 C238 431 270 455 278 500Z" />
            <path className="draw leaf" d="M422 500 C463 493 493 468 498 434 C462 431 430 455 422 500Z" />
            <path className="draw leaf" d="M328 473 C294 452 278 421 285 391 C316 402 333 432 328 473Z" />
            <path className="draw leaf" d="M372 473 C406 452 422 421 415 391 C384 402 367 432 372 473Z" />
            <path className="draw leaf-vein" d="M295 430 Q258 397 226 371 M405 430 Q442 397 474 369 M268 490 Q239 460 211 441 M432 490 Q461 460 489 441" />
          </g>

          <g className="blossoms">
            {flowers.map((flower) => <Flower key={flower.id} {...flower} />)}
          </g>

          <g className="wrapping">
            <path className="draw wrap-back" d="M256 492 Q350 527 444 492 L411 600 Q350 628 289 600Z" />
            <path className="draw wrap-fold" d="M256 492 Q350 527 444 492 M289 600 Q350 565 411 600 M350 522 L350 618" />
            <path className="draw ribbon" d="M322 551 C294 530 266 540 252 568 C276 580 302 573 326 558Z" />
            <path className="draw ribbon" d="M378 551 C406 530 434 540 448 568 C424 580 398 573 374 558Z" />
            <path className="draw ribbon-tail" d="M333 565 C321 583 316 607 313 624 L348 608 L350 570Z" />
            <path className="draw ribbon-tail" d="M367 565 C379 583 384 607 387 624 L352 608 L350 570Z" />
            <ellipse className="draw knot" cx="350" cy="557" rx="17" ry="13" />
          </g>

          <g className="sketch-lines" aria-hidden="true">
            <path className="draw hatch" d="M300 552l15 19 M307 547l16 19 M384 548l-15 20 M392 552l-15 20 M329 586l15 19 M371 586l-15 19" />
            <path className="draw hatch" d="M341 236q9 12 18 2 M211 272q8 11 16 4 M476 265q9 10 18 2" />
          </g>
        </svg>

        <footer className="footer">
          <p>Her başlangıçta, yeniden açan bir çiçek.</p>
          <button className="redraw" onClick={() => setDrawing((value) => value + 1)} aria-label="Buketi yeniden çiz">
            <span className="refresh-icon" aria-hidden="true">↻</span> Yeniden çiz
          </button>
        </footer>
      </section>
    </main>
  )
}
