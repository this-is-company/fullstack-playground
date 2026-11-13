# cascade

느린 계층 코드 API를 받아, Zustand store에 넣은 뒤 조회조건 셀렉트를 채우는 샘플입니다.

| 경로 | 역할 | 포트 |
|------|------|------|
| `api/` | Spring Boot + MyBatis + H2 | **8140** |
| `web/` | Vite + React + Zustand | **5175** |

## 실행

```bash
cd api && ./gradlew bootRun
cd web && npm install && npm run dev
```

화면: http://localhost:5175  
기동은 팀 180만 행을 넣느라 약 15초 걸립니다. 메모리 DB라 프로세스를 다시 띄울 때마다 넣습니다.

## Zustand가 store인가

맞습니다. `create()`로 만드는 객체가 store입니다. 이 샘플의 store는 셀렉트 **옵션**만 가집니다. 지금 고른 사업부·부서·팀 id는 화면 state입니다.

셀렉트는 store를 읽고, API를 직접 호출하지 않습니다.

## 왜 한 응답에 3개를 넣지 않는가

사업부 → 부서 → 팀 순서로, 위를 골라야 아래를 조회합니다.

| 호출 | 테이블 |
|------|--------|
| `GET /api/catalog/divisions` | `division` |
| `GET /api/catalog/divisions/{id}/departments` | `department` |
| `GET /api/catalog/departments/{id}/teams` | `team` |

응답이 늦으면 요청 번호를 비교해서, 이미 지난 사업부·부서의 응답은 store에 넣지 않습니다. 화면의 「끝나기 전에 다음 사업부로 바꾸기」가 그 경우입니다. 같은 상위 값을 다시 고르면 API를 다시 치지 않고 store에 있던 목록을 씁니다.

## 200ms는 행을 얼마나 넣어야 하나

이 맥의 H2 2.2에서 직접 재봤습니다.

| 조회 | 건수 | 시간 |
|------|------|------|
| `WHERE department_id = ?` | 100만 | 1ms 미만 |
| `name_key NOT LIKE '%/retired'` 를 팀 테이블에서 훑기 | 480만 | 팀 약 800ms, 부서 약 550ms, 사업부 약 930ms |
| 같은 조회 | **180만** (20 × 30 × 40코드 × 75행) | 사업부 350–390ms, 부서 200–250ms, 팀 약 300ms |

부모 id만 비교하면 인덱스가 없어도 수백만 건이 1ms대입니다. H2가 컬럼 최소·최대로 청크를 건너뛰기 때문입니다. 그래서 조회는 폐기 접미사(`/retired`)를 이름 키에서 확인하고, `division_id + 0`, `department_id + 0` 으로 그 건너뛰기를 막아 두었습니다.

팀 코드마다 75행을 둔 이유는 셀렉트 개수를 늘리지 않으려고입니다. 화면에는 사업부 20, 부서 30, 팀 40만 나오고, 그중 마지막 1행은 `/retired` 라서 빠집니다. 보조 인덱스와 FK는 일부러 없습니다. H2는 FK를 만들면 그 컬럼에 인덱스를 같이 만듭니다.
