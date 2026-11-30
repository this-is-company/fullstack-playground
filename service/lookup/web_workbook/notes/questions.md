# 연습 중 질문

`web_workbook`을 직접 만들면서 나온 질문과 답입니다.

## 무엇부터 하나

처음에는 `src/lookup/types.ts`부터 적는 순서였습니다. 그 다음 이야기는 설정 파일을 먼저 직접 만드는 쪽이 낫다는 것이었습니다.

설정 순서는 이렇습니다.

1. `package.json`을 적고 `npm install`
2. `tsconfig.json`
3. `vite.config.ts` — 포트 5178, `/api`는 `http://localhost:8142`
4. `index.html`
5. `src/main.tsx` — `QueryClient`로 앱을 감쌈
6. 그 다음 화면과 `types.ts`

이미 만들어 둔 설정 파일은 `web/`의 같은 파일과 비교하면 됩니다.

## 화면은 어디에 적나

보이는 페이지는 `src/App.tsx`입니다. 조회조건 카드를 둔 것은 맞는 자리입니다. 카드 아래에는 조회값 카드가 하나 더 있습니다. 셀렉트와 조회 버튼은 나중에 그 조회조건 카드 안에 넣습니다.

## QueryClient가 무엇인가

서버에서 받아 온 결과를 기억해 두는 저장소입니다. `useQuery`는 이 저장소를 통해 같은 요청을 다시 보내지 않고 이미 받아 둔 데이터를 돌려줍니다. 고른 값 자체는 `QueryClient`가 아니라 Form이 들고 있습니다.

`src/main.tsx`에서 앱 전체에 하나를 만들고 `QueryClientProvider`로 감쌉니다. 지금 설정은 실패하면 한 번만 다시 시도하고, 창으로 다시 들어와도 자동으로 다시 받지 않습니다.

## types.ts에는 무엇을 넣나

빈 파일이 아닙니다. 함수 없이 조건의 이름과 값 모양만 적습니다.

- `CONDITION_KEYS`: company, division, plant, line, crew, item, region, year, status, grade
- `Option`: `code`, `name`
- `CASCADE_KEYS`: 앞의 다섯 셀렉트. 단일이면 길이 1, 복수면 여러 개
- `Selection`: 다섯 셀렉트는 `Option[]`, 품목과 추가 조건은 `Option` 하나
- `LayoutItem`: 키, 라벨, 숨김, 복수
- `HierarchyRow`: 법인, 사업부, 공장 한 줄
- `ItemQuery`: 다섯 코드는 배열, `keyword`는 문자열 하나
- `Extras`: 지역, 연도, 상태, 등급 목록

완성본은 `web/src/lookup/types.ts`입니다.

## Form.useForm은 왜 배열인가

`Form.useForm()`은 Form 객체를 그대로 주지 않고, 원소가 하나인 배열로 줍니다. `useState`가 `[값, 바꾸는 함수]`를 주는 것과 같은 방식입니다. 지금은 form만 들어 있으므로 첫 칸만 꺼냅니다.

```tsx
const [form] = Form.useForm()
```

`let form = Form.useForm()`처럼 배열 전체를 넣으면 `Form`의 `form` 속성과 타입이 맞지 않아 빨간색이 납니다.

## API가 실행되지 않을 때

8142 포트에 조회 API가 이미 떠 있으면 `./gradlew bootRun`이 포트 사용 중으로 멈춥니다. 이미 응답하면 다시 켜지 않아도 됩니다. 주소는 `http://localhost:8142/api/conditions/hierarchy`입니다.

새로 띄울 때만 기존 Java 프로세스를 끝낸 뒤 `service/lookup/api`에서 `./gradlew bootRun`을 합니다.

## WebStorm을 터미널에서 여는 법

현재 폴더를 열 때는 다음을 씁니다.

```bash
open -a WebStorm .
```

앱만 열 때는 `open -a WebStorm`입니다.
