import type { ResultCode } from '../lib/types';

// 결과 유형별 캐릭터 이미지 (원본: /img/*.png 1254px → 웹용 512px 사본)
// 이미지를 교체하려면 src/assets/characters/{코드}.png 파일만 바꾸면 된다.
import EF from '../assets/characters/EF.png';
import EN from '../assets/characters/EN.png';
import HF from '../assets/characters/HF.png';
import HN from '../assets/characters/HN.png';
import JF from '../assets/characters/JF.png';
import JN from '../assets/characters/JN.png';
import PF from '../assets/characters/PF.png';
import PN from '../assets/characters/PN.png';
import WF from '../assets/characters/WF.png';
import WN from '../assets/characters/WN.png';

// 시작 화면 배너용 경량 사본 (192px) — 분야별 대표 캐릭터 5종
import bannerEN from '../assets/characters/banner/EN.png';
import bannerHN from '../assets/characters/banner/HN.png';
import bannerJN from '../assets/characters/banner/JN.png';
import bannerPN from '../assets/characters/banner/PN.png';
import bannerWN from '../assets/characters/banner/WN.png';

export const BANNER_CHARACTERS = [
  { code: 'HN', src: bannerHN },
  { code: 'JN', src: bannerJN },
  { code: 'EN', src: bannerEN },
  { code: 'WN', src: bannerWN },
  { code: 'PN', src: bannerPN },
] as const satisfies readonly { code: ResultCode; src: string }[];

export const CHARACTERS = {
  JN,
  JF,
  HN,
  HF,
  EN,
  EF,
  WN,
  WF,
  PN,
  PF,
} as const satisfies Record<ResultCode, string>;
