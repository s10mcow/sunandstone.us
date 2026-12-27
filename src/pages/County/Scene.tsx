import { County } from "./counties";

const Hills = () => (
  <>
    <path
      fill="#93c3c6"
      d="M0 150C120 95 210 120 330 82C450 44 560 118 700 90C850 58 960 20 1100 62C1230 100 1330 70 1440 96V400H0Z"
    />
    <path
      fill="#5f9c97"
      d="M0 205C150 150 260 190 400 148C540 108 640 178 790 160C950 140 1060 98 1200 134C1310 162 1380 146 1440 156V400H0Z"
    />
    <path
      fill="#357263"
      d="M0 262C140 214 300 240 460 212C620 184 760 236 920 222C1090 206 1250 184 1440 222V400H0Z"
    />
    <path
      fill="#3c8fae"
      d="M0 292C220 268 420 284 640 276C900 266 1160 262 1440 280V330H0Z"
    />
    <path
      fill="#7cc0d3"
      d="M0 300C260 282 520 296 760 288C1000 282 1240 286 1440 296V304C1200 296 980 292 760 298C500 306 240 294 0 312Z"
    />
  </>
);

// A row of longleaf pines behind a tidal creek.
const PINES = [
  40, 120, 175, 265, 330, 425, 520, 575, 680, 760, 835, 930, 990, 1090, 1165,
  1240, 1330, 1400,
];
const Lowcountry = () => (
  <>
    <path
      fill="#8fbfae"
      d="M0 212C240 196 500 208 760 198C1010 190 1240 204 1440 196V400H0Z"
    />
    <path
      stroke="#4a3a2a"
      strokeWidth="5"
      d={PINES.map((x, i) => `M${x} 262V${130 + (i % 4) * 16}`).join("")}
    />
    {PINES.map((x, i) => (
      <path
        key={x}
        fill={i % 3 ? "#357263" : "#2b5f52"}
        d={`M${x - 36} ${166 + (i % 4) * 16}C${x - 30} ${128 + (i % 4) * 16} ${
          x - 14
        } ${112 + (i % 4) * 16} ${x} ${104 + (i % 4) * 16}C${x + 14} ${
          112 + (i % 4) * 16
        } ${x + 30} ${128 + (i % 4) * 16} ${x + 36} ${166 + (i % 4) * 16}Z`}
      />
    ))}
    <path
      fill="#357263"
      d="M0 246C200 232 420 244 700 236C980 230 1220 242 1440 234V400H0Z"
    />
    <path
      fill="#3c8fae"
      d="M0 286C260 262 430 306 700 284C960 264 1180 304 1440 276V330H0Z"
    />
    <path
      fill="#7cc0d3"
      d="M0 304C260 284 440 318 700 300C960 284 1190 316 1440 292V300C1190 324 960 292 700 308C440 326 260 294 0 314Z"
    />
  </>
);

export default function Scene({ kind }: { kind: County["scene"] }) {
  return (
    <svg
      className="county-scene"
      aria-hidden="true"
      viewBox="0 0 1440 400"
      preserveAspectRatio="xMidYMax slice"
    >
      {kind === "hills" ? <Hills /> : <Lowcountry />}
      <path
        fill="#a8b84a"
        d="M0 326C240 300 470 322 720 316C980 308 1200 306 1440 322V400H0Z"
      />
      <path
        fill="#8a9c37"
        d="M0 362C260 336 560 372 860 352C1080 338 1280 346 1440 358V400H0Z"
      />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="10 8"
        d="M150 380L330 338L610 346L560 392Z"
      />
      <path
        stroke="#5a3d25"
        strokeWidth="6"
        strokeLinecap="round"
        d="M150 382V322M330 340V284M610 348V290M560 394V332"
      />
      <path
        fill="#e8502a"
        d="M153 322L191 330L153 344ZM333 284L369 292L333 305ZM613 290L650 298L613 311ZM563 332L601 341L563 355Z"
      />
    </svg>
  );
}
