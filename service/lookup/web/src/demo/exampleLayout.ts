import type { LayoutItem } from '../lookup'

/** 순서를 바꾸고, 라벨을 덮어쓰고, 작업조를 숨긴 뒤 추가 조건 4개를 사이에 넣는다. */
export const EXAMPLE_LAYOUT: LayoutItem[] = [
  { key: 'region', label: '권역' },
  { key: 'company', label: '회사', multiple: true },
  { key: 'year' },
  { key: 'division', label: '본부', multiple: true },
  { key: 'status' },
  { key: 'plant' },
  { key: 'grade', label: '품질등급' },
  { key: 'line' },
  { key: 'item', label: '제품' },
  { key: 'crew', hidden: true },
]
