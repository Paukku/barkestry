import { Dog } from '../domain/dog';

interface Look {
  coat: string;
  shade: string;
  light: string;
  eye: string;
  ears: 'pointed' | 'folded';
  longHair: boolean;
}

const LOOKS: Record<string, Look> = {
  'Long-haired Collie': {
    coat: '#c27a3a',
    shade: '#8f5224',
    light: '#fff6e8',
    eye: '#3b2413',
    ears: 'folded',
    longHair: true
  },
  Husky: {
    coat: '#66717f',
    shade: '#444d5a',
    light: '#f7f9fb',
    eye: '#3f9bd8',
    ears: 'pointed',
    longHair: false
  },
  'White Shepherd': {
    coat: '#fbf7ef',
    shade: '#ddd3c2',
    light: '#ffffff',
    eye: '#4a2f1b',
    ears: 'pointed',
    longHair: false
  }
};

/** Draws a sitting dog in layers, from the tail at the back to the face. */
export function DogPicture({ dog }: { dog: Dog }) {
  const look = LOOKS[dog.breed] ?? LOOKS.Husky;

  return (
    <svg viewBox="0 0 240 260" role="img" aria-label={`${dog.name}, a ${dog.breed}`}>
      <ellipse cx="120" cy="246" rx="82" ry="10" fill="#24502f" opacity="0.35" />
      <Tail look={look} />
      <Body look={look} />
      <Ears look={look} />
      <Head look={look} />
      <Face look={look} isTired={dog.energy < 20} isHungry={dog.hunger > 90} />
    </svg>
  );
}

function Tail({ look }: { look: Look }) {
  return (
    <g>
      <path d="M168 222 C214 226 232 186 210 158 C206 184 190 196 164 196 Z" fill={look.shade} />
      <path d="M210 158 C222 172 222 186 214 198 C208 190 206 174 210 158 Z" fill={look.light} />
    </g>
  );
}

function Body({ look }: { look: Look }) {
  return (
    <g>
      <path d="M120 120 C74 124 56 190 62 240 H178 C184 190 166 124 120 120 Z" fill={look.coat} />
      <path d="M62 240 C54 206 70 190 88 198 C98 210 98 228 94 240 Z" fill={look.shade} />
      <path d="M178 240 C186 206 170 190 152 198 C142 210 142 228 146 240 Z" fill={look.shade} />
      {look.longHair ? (
        <path
          d="M76 138 C70 164 84 178 90 170 C92 192 106 198 112 186 C116 204 126 204 130 186 C136 198 150 190 150 170 C158 178 170 162 164 138 Z"
          fill={look.light}
        />
      ) : (
        <path d="M88 142 C88 176 104 202 120 206 C136 202 152 176 152 142 Z" fill={look.light} />
      )}
      <path d="M96 186 V232 C88 234 86 244 94 246 H116 V190 Z" fill={look.light} />
      <path d="M144 186 V232 C152 234 154 244 146 246 H124 V190 Z" fill={look.light} />
      <path
        d="M100 246 V239 M108 246 V239 M132 246 V239 M140 246 V239"
        stroke={look.shade}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

function Ears({ look }: { look: Look }) {
  if (look.ears === 'folded') {
    return (
      <g>
        <path d="M74 66 C68 40 74 22 86 18 C100 24 104 40 104 52 Z" fill={look.shade} />
        <path d="M166 66 C172 40 166 22 154 18 C140 24 136 40 136 52 Z" fill={look.shade} />
        <path d="M86 18 C72 22 64 34 66 46 C78 44 88 36 86 18 Z" fill={look.coat} />
        <path d="M154 18 C168 22 176 34 174 46 C162 44 152 36 154 18 Z" fill={look.coat} />
      </g>
    );
  }
  return (
    <g>
      <path d="M70 70 C64 40 68 16 76 6 C94 16 106 34 108 52 Z" fill={look.shade} />
      <path d="M170 70 C176 40 172 16 164 6 C146 16 134 34 132 52 Z" fill={look.shade} />
      <path d="M78 58 C74 40 76 28 80 20 C90 28 96 38 98 50 Z" fill="#e8a9a0" />
      <path d="M162 58 C166 40 164 28 160 20 C150 28 144 38 142 50 Z" fill="#e8a9a0" />
    </g>
  );
}

function Head({ look }: { look: Look }) {
  return (
    <g>
      <path
        d="M120 38 C86 38 64 60 66 92 C60 102 62 114 72 118 C82 138 100 150 120 150 C140 150 158 138 168 118 C178 114 180 102 174 92 C176 60 154 38 120 38 Z"
        fill={look.coat}
      />
      {/* The light mask leaves a dark stripe on the forehead of a husky. */}
      <path
        d={
          look.longHair
            ? 'M120 40 C112 62 112 78 102 96 C84 106 88 142 120 148 C152 142 156 106 138 96 C128 78 128 62 120 40 Z'
            : 'M120 84 C110 62 86 62 82 82 C72 96 76 142 120 148 C164 142 168 96 158 82 C154 62 130 62 120 84 Z'
        }
        fill={look.light}
      />
    </g>
  );
}

interface FaceProps {
  look: Look;
  isTired: boolean;
  isHungry: boolean;
}

function Face({ look, isTired, isHungry }: FaceProps) {
  return (
    <g>
      {isTired ? (
        <path
          d="M86 90 Q95 98 104 90 M136 90 Q145 98 154 90"
          fill="none"
          stroke="#2a211c"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ) : (
        <g>
          <circle cx="95" cy="88" r="9" fill="#2a211c" />
          <circle cx="145" cy="88" r="9" fill="#2a211c" />
          <circle cx="95" cy="88" r="6.5" fill={look.eye} />
          <circle cx="145" cy="88" r="6.5" fill={look.eye} />
          <circle cx="95" cy="88" r="3.5" fill="#17110e" />
          <circle cx="145" cy="88" r="3.5" fill="#17110e" />
          <circle cx="98" cy="85" r="2.2" fill="#fff" />
          <circle cx="148" cy="85" r="2.2" fill="#fff" />
        </g>
      )}
      {/* A happy dog shows its tongue, a hungry one looks sad. */}
      {!isTired && !isHungry && (
        <path d="M110 126 H130 V136 C130 148 110 148 110 136 Z" fill="#e8707a" />
      )}
      <path
        d={
          isHungry
            ? 'M120 114 V122 M104 132 Q120 116 136 132'
            : 'M120 114 V122 M100 122 Q110 132 120 122 Q130 132 140 122'
        }
        fill="none"
        stroke="#2a211c"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path d="M108 104 C108 98 132 98 132 104 C132 112 124 117 120 117 C116 117 108 112 108 104 Z" fill="#2a211c" />
      <ellipse cx="116" cy="104" rx="4" ry="1.8" fill="#fff" opacity="0.5" />
    </g>
  );
}
