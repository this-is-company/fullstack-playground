# web 따라 만들기

완성된 화면은 `../web` 입니다. 여기는 그 화면을 직접 다시 적는 프로젝트이고, 조회조건 구현은 비어 있습니다.

화면은 http://localhost:5178 이고, `/api`는 완성본과 같이 `http://localhost:8142`로 넘깁니다. API는 `../api`에서 띄웁니다.

```bash
cd web_workbook && npm install && npm run dev
```

값을 들고 있는 방식은 Ant Design Form입니다. 셀렉트에서 고른 값은 Form에 있고, 조회를 눌렀을 때의 복사본만 부모의 `submitted`에 둡니다.

`../web/src`와 같은 파일을 아래 순서로 만듭니다. 설명은 `../docs/frontend-guide.md`의 Form 경우입니다.

1. `src/lookup/types.ts`
2. `src/lookup/catalog.ts`
3. `src/lookup/hierarchy.ts`
4. `src/lookup/api.ts`
5. `src/lookup/queries.ts`
6. `src/lookup/selection.ts`
7. `src/lookup/formValues.ts`
8. `src/lookup/ItemPopup.tsx`
9. `src/lookup/QueryConditions.tsx`
10. `src/lookup/index.ts`
11. `src/demo/exampleLayout.ts`
12. `src/demo/LayoutEditor.tsx`
13. `src/App.tsx` — 지금 안내 문구를 조회 화면으로 바꿉니다.

`src/main.tsx`는 이미 QueryClient와 Ant Design 로케일을 넣어 두었습니다.
