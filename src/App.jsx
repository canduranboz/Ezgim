import './App.css'

const petals = [
  { cx: 350, cy: 235, rx: 38, ry: 66, rotate: -72 },
  { cx: 350, cy: 235, rx: 38, ry: 66, rotate: -36 },
  { cx: 350, cy: 235, rx: 38, ry: 66, rotate: 0 },
  { cx: 350, cy: 235, rx: 38, ry: 66, rotate: 36 },
  { cx: 350, cy: 235, rx: 38, ry: 66, rotate: 72 },
]

export default function App() {
  return (
    <main className="page">
      <section className="paper" aria-label="Elle çizilen çiçek buketi">
        <header className="topline">
          <span>EL ÇİZİMİ</span>
          <span>Ezgim</span>
        </header>

        <svg className="bouquet" viewBox="0 0 700 700" role="img">
          <g className="stems">
            <path className="draw" d="M350 600 C348 548 347 500 348 426 C349 370 350 320 350 270" />
            <path className="draw" d="M344 586 C315 520 282 454 248 376 C222 315 215 267 214 232" />
            <path className="draw" d="M356 588 C382 520 412 452 448 372 C476 312 485 262 484 224" />
            <path className="draw" d="M340 548 C300 525 270 488 244 446" />
            <path className="draw" d="M360 548 C400 524 430 488 456 445" />
          </g>

          <g className="leaves">
            <path className="draw leaf" d="M302 430 C254 422 222 389 220 350 C258 352 295 375 302 430Z" />
            <path className="draw leaf" d="M398 430 C446 421 477 388 478 349 C440 352 405 375 398 430Z" />
            <path className="draw leaf" d="M272 512 C232 506 202 480 198 446 C230 444 265 468 272 512Z" />
            <path className="draw leaf" d="M428 512 C468 506 498 480 502 446 C470 444 435 468 428 512Z" />
            <path className="draw leaf" d="M326 488 C286 474 262 440 266 406 C300 414 323 444 326 488Z" />
            <path className="draw leaf" d="M374 488 C414 474 438 440 434 406 C400 414 377 444 374 488Z" />
          </g>

          <g className="main-flower">
            {petals.map((petal, index) => (
              <ellipse
                key={index}
                className="draw petal"
                cx={petal.cx}
                cy={petal.cy}
                rx={petal.rx}
                ry={petal.ry}
                transform={`rotate(${petal.rotate} 350 235)`}
              />
            ))}
            <circle className="draw center" cx="350" cy="235" r="34" />
          </g>

          <g className="side-flower flower-left">
            <circle className="draw blossom" cx="214" cy="232" r="30" />
            <circle className="draw blossom-dot" cx="214" cy="232" r="12" />
            <path className="draw tiny-petal" d="M214 202 C195 183 180 190 184 210 C190 226 201 222 214 202Z" />
            <path className="draw tiny-petal" d="M214 202 C233 183 248 190 244 210 C238 226 227 222 214 202Z" />
          </g>

          <g className="side-flower flower-right">
            <circle className="draw blossom" cx="484" cy="224" r="30" />
            <circle className="draw blossom-dot" cx="484" cy="224" r="12" />
            <path className="draw tiny-petal" d="M484 194 C465 175 450 182 454 202 C460 218 471 214 484 194Z" />
            <path className="draw tiny-petal" d="M484 194 C503 175 518 182 514 202 C508 218 497 214 484 194Z" />
          </g>

          <g className="wrapper">
            <path className="draw ribbon-fill" d="M292 548 C320 566 380 566 408 548 L385 616 C355 634 345 634 315 616Z" />
            <path className="draw bow-left" d="M318 566 C288 548 260 558 248 585 C276 594 300 585 318 566Z" />
            <path className="draw bow-right" d="M382 566 C412 548 440 558 452 585 C424 594 400 585 382 566Z" />
            <circle className="draw bow-knot" cx="350" cy="566" r="18" />
          </g>
        </svg>

        <button className="redraw" onClick={() => window.location.reload()}>
          Tekrar çiz
        </button>
      </section>
    </main>
  )
}
