# 확인한 오류

`web_workbook`에서 `npx tsc --noEmit`을 실행했고, 지금은 오류 없이 통과합니다. 소스 파일은 고치지 않았습니다.

## 이미 해결한 것

`App.tsx`에서 `Form.useForm()`의 반환값을 통째로 `form`에 넣으면 TypeScript가 `Form`의 `form` 속성과 타입이 다르다고 표시합니다. `useForm`은 `[form]` 배열을 돌려주기 때문입니다.

지금은 `let [form] = Form.useForm()`으로 첫 값만 꺼내고 있어서 이 오류는 없습니다.

## 지금 파일 상태

| 파일 | 상태 |
|---|---|
| `src/App.tsx` | 타입 오류 없음. 조회조건 카드와 빈 `Form`이 있음 |
| `src/lookup/types.ts` | 비어 있음. 아직 다른 파일이 import하지 않아 컴파일 오류는 아님 |

`types.ts`를 빈 채로 가져다 쓰면 그때 오류가 납니다. 그 파일에는 조건 키와 값 타입을 적습니다. 내용은 `notes/questions.md`의 types.ts 항목과 `web/src/lookup/types.ts`에 있습니다.
