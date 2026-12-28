import { PATTERNS_PART_1 } from './patterns-1.js';
import { PATTERNS_PART_2 } from './patterns-2.js';

export const CATEGORIES = ['일상/습관', '감정/상태', '계획/의도', '의견/대화', '요청/상황/질문'];

// 학습 전 카드의 초기 상태. 패턴 본문 파일에는 내용만 두고, 여기서 공통으로 붙인다.
export const DEFAULT_PROGRESS = Object.freeze({
  mySentence: '',
  status: 'new',
  intervalDays: 0,
  nextReviewDate: null,
  reviewCount: 0
});

export const SEED_PATTERNS = [...PATTERNS_PART_1, ...PATTERNS_PART_2].map((item) => ({
  ...item,
  ...DEFAULT_PROGRESS,
  isCustom: false
}));
