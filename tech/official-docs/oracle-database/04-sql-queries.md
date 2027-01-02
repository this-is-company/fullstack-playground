# 학습자가 쓰는 SQL 조회

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/selecting-table-data.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Introduction-to-Oracle-SQL.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Joins.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Aggregate-Functions.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-Queries-and-Subqueries.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/sql.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/comsc/introduction-to-sample-schemas.html

SQL Language Reference는 SQL을 모든 프로그램과 사용자가 Oracle AI Database의 데이터에 접근하는 문장 집합이라고 한다. 도구가 SQL을 숨겨도, 그 도구는 요청을 실행할 때 SQL을 쓴다. Get Started 책의 조회 튜토리얼은 HR 샘플이 설치되어 있고, SQL Developer에서 `HR`로 접속했다고 전제한다. SQL*Plus에서는 `SQL>` 뒤에, SQL Developer에서는 Worksheet에 같은 문장을 넣는다.

## 질의의 기본 형태

질의, 즉 `SELECT`는 하나 이상의 테이블이나 뷰에서 데이터를 고른다. 가장 단순한 형태는 다음과 같다.

```sql
SELECT select_list FROM source_list
```

`select_list`는 가져올 열이고, `source_list`는 그 열이 있는 테이블이나 뷰다. 다른 SQL 문 안에 들어간 질의는 서브쿼리다. `ORDER BY`가 없으면 결과 행의 순서는 정해져 있지 않다.

SQL Developer에서는 Worksheet에 질의를 넣고 Run Statement를 누른다. Clear는 Worksheet를 비운다. Worksheet는 질의만이 아니라 어떤 SQL 문이든 실행할 수 있다.

모든 열을 고르는 예:

```sql
SELECT * FROM EMPLOYEES;
```

책은 비밀번호나 카드 번호처럼 민감한 열이 있는 테이블에서 `SELECT *`를 쓰지 말라고 주의한다.

특정 열만 고르는 예:

```sql
SELECT FIRST_NAME, LAST_NAME, DEPARTMENT_ID FROM EMPLOYEES;
```

책의 결과 예는 107행이다.

## 열 별칭

결과의 기본 머리글은 열 이름이다. 별칭은 열 이름 바로 뒤에 적는다. 별칭은 그 질의 동안만 열 이름을 바꾸고, 데이터베이스의 열 이름은 바꾸지 않는다. 큰따옴표가 없으면 머리글은 대문자로 나온다.

```sql
SELECT FIRST_NAME First, LAST_NAME last, DEPARTMENT_ID DepT
FROM EMPLOYEES;
```

큰따옴표로 감싸면 대소문자가 유지되고 공백을 넣을 수 있다.

```sql
SELECT FIRST_NAME "Given Name", LAST_NAME "Family Name"
FROM EMPLOYEES;
```

## WHERE로 조건 걸기

지정한 조건에 맞는 행만 고르려면 `WHERE`를 쓴다. 조건은 SQL 조건이면 된다.

부서 90만 고르기:

```sql
SELECT FIRST_NAME, LAST_NAME, DEPARTMENT_ID
FROM EMPLOYEES
WHERE DEPARTMENT_ID = 90;
```

성이 `Ma`로 시작하는 직원:

```sql
SELECT FIRST_NAME, LAST_NAME
FROM EMPLOYEES
WHERE LAST_NAME LIKE 'Ma%';
```

`%`는 임의 길이의 문자열이다. 이름 안에 `ma`가 들어가면 `LIKE '%ma%'`를 쓴다. 부서 100, 110, 120은 `WHERE DEPARTMENT_ID IN (100, 110, 120)`으로 고른다.

두 조건을 함께 쓰는 예. 급여가 11000 이상이고 커미션 비율이 NULL이 아닌 직원:

```sql
SELECT FIRST_NAME, LAST_NAME, SALARY, COMMISSION_PCT "%"
FROM EMPLOYEES
WHERE (SALARY >= 11000) AND (COMMISSION_PCT IS NOT NULL);
```

## ORDER BY로 정렬하기

```sql
SELECT FIRST_NAME, LAST_NAME, HIRE_DATE
FROM EMPLOYEES
ORDER BY LAST_NAME;
```

기본 정렬은 오름차순이다. 정렬 기준 열은 선택 목록에 없어도 된다. SQL Developer에서는 `ORDER BY` 없이 열 이름을 두 번 눌러 정렬할 수도 있다고 책이 적는다.

## 여러 테이블에서 고르기

조인은 둘 이상의 테이블에서 행을 합치는 질의다. Get Started 책의 입문 예는 두 테이블이 같은 이름의 열을 공유한다고 전제하고, `FROM`에 테이블을 나열한 뒤 `WHERE`로 조인 조건을 적는다. 직원 이름과 부서 이름을 함께 보는 예:

```sql
SELECT EMPLOYEES.FIRST_NAME "First",
EMPLOYEES.LAST_NAME "Last",
DEPARTMENTS.DEPARTMENT_NAME "Dept. Name"
FROM EMPLOYEES, DEPARTMENTS
WHERE EMPLOYEES.DEPARTMENT_ID = DEPARTMENTS.DEPARTMENT_ID
ORDER BY DEPARTMENTS.DEPARTMENT_NAME, EMPLOYEES.LAST_NAME;
```

책의 결과 예는 106행이다. 한 테이블에만 있는 열 이름은 테이블 이름을 생략할 수 있지만, 양쪽 테이블에 있는 열은 한정해야 한다. 읽기 쉽게 하려면 테이블 별칭을 쓴다.

```sql
SELECT e.FIRST_NAME "First",
e.LAST_NAME "Last",
d.DEPARTMENT_NAME "Dept. Name"
FROM EMPLOYEES e, DEPARTMENTS d
WHERE e.DEPARTMENT_ID = d.DEPARTMENT_ID
ORDER BY d.DEPARTMENT_NAME, e.LAST_NAME;
```

SQL Language Reference는 조인을 더 넓게 설명한다. `FROM`에 테이블이 여러 개면 데이터베이스가 조인을 수행한다. 조인 조건은 서로 다른 테이블의 두 열을 비교하고, 조건이 참인 행 쌍을 결과에 넣는다. 조인 조건의 열은 선택 목록에 없어도 된다. 세 테이블 이상을 조인할 때는 두 테이블을 먼저 합친 뒤 다음 테이블을 합친다. 순서는 옵티마이저가 조인 조건, 인덱스, 통계를 보고 고른다.

자주 쓰는 형태는 다음과 같다.

- 동등 조인: 조인 조건이 등호인 조인.
- 셀프 조인: 같은 테이블을 두 번 쓰고 별칭으로 열을 한정한다. 직원과 관리자처럼 한 테이블 안의 관계를 볼 때 쓴다.
- 카티션 곱: 조인 조건이 없으면 한쪽의 모든 행을 다른 쪽의 모든 행과 짝짓는다. 각 100행이면 10,000행이 되므로, 카티션 곱이 필요할 때가 아니면 조인 조건을 항상 넣으라고 레퍼런스가 적는다.
- 내부 조인: 조인 조건을 만족하는 행만 돌려준다.
- 외부 조인: 조건을 만족하는 행에 더해, 짝이 없는 쪽의 행도 돌려주고 없는 열은 NULL로 채운다. `LEFT [OUTER] JOIN`, `RIGHT [OUTER] JOIN`, `FULL [OUTER] JOIN`을 `FROM`에 쓴다. 왼쪽 외부 조인과 오른쪽 외부 조인은 `WHERE` 절의 `(+)` 연산자로도 쓸 수 있다. Oracle은 `FROM` 절의 `OUTER JOIN` 문법을 `(+)`보다 쓰라고 권한다. `(+)`에는 `FROM` 절 조인 문법과 한 질의 블록에 함께 쓸 수 없는 등의 제한이 있다.

Concepts의 SQL 장은 옵티마이저가 지정한 데이터에 접근하는 가장 효율적인 방법을 고른다고 한다. 학습 단계에서는 원하는 결과를 SQL로 적고, 실행 계획은 나중에 본다.

## 연산자와 함수

선택 목록에는 테이블 데이터를 피연산자와 인수로 쓰는 식이 올 수 있다. Get Started 책은 산술 연산자, 숫자 함수, 연결 연산자, 문자 함수, 날짜 함수, 변환 함수, 집계 함수, NULL 관련 함수, `CASE`, `DECODE`를 예로 든다.

날짜 함수가 다루는 값에 대해 책은 `DATE`가 연, 월, 일, 시, 분, 초를 저장한다고 적는다. 타임스탬프는 초의 소수 부분을 더 저장하고, 시간대까지 저장하려면 `TIMESTAMP WITH TIME ZONE` 또는 `TIMESTAMP WITH LOCAL TIME ZONE`을 쓴다.

NULL을 다루는 예. 성이 `B`로 시작하고 커미션이 없으면 `Not Applicable`을 보여 준다.

```sql
SELECT LAST_NAME,
NVL(TO_CHAR(COMMISSION_PCT), 'Not Applicable') "COMMISSION"
FROM EMPLOYEES
WHERE LAST_NAME LIKE 'B%'
ORDER BY LAST_NAME;
```

`NVL2`는 값이 NULL이 아닐 때와 NULL일 때 서로 다른 식을 고른다.

## 집계와 GROUP BY

집계 함수는 행 묶음에서 한 결과 행을 돌려준다. `GROUP BY`가 없으면 조회한 테이블이나 뷰의 모든 행에 집계를 적용한다. `GROUP BY`가 있으면 그룹마다 한 행을 돌려준다. 선택 목록에는 집계 함수, `GROUP BY` 식, 상수, 또는 이것들로 만든 식만 올 수 있다.

관리자별 부하 직원 수:

```sql
SELECT MANAGER_ID "Manager",
COUNT(*) "Number of Reports"
FROM EMPLOYEES
GROUP BY MANAGER_ID
ORDER BY MANAGER_ID;
```

책은 한 직원이 관리자에게 보고하지 않는다고 하고, 그 직원을 다음처럼 찾는다.

```sql
SELECT e.FIRST_NAME,
e.LAST_NAME,
j.JOB_TITLE
FROM EMPLOYEES e, JOBS j
WHERE e.JOB_ID = j.JOB_ID
AND MANAGER_ID IS NULL;
```

결과 예는 Steven King, President다. 집계 결과가 조건을 만족하는 그룹만 남기려면 `HAVING`을 쓴다. `WHERE`는 그룹을 만들기 전의 행을 거르고, `HAVING`은 그룹을 만든 뒤의 집계 결과를 거른다.

레퍼런스는 `DISTINCT`와 `UNIQUE`가 같은 뜻이며 중복을 빼고 집계한다고 한다. 기본은 `ALL`이다. `COUNT(*)`, `GROUPING`, `GROUPING_ID`를 제외한 집계는 NULL을 무시한다. `COUNT`는 NULL을 돌려주지 않고 숫자나 0을 돌려준다. 행이 없거나 인수가 모두 NULL이면 나머지 집계는 NULL을 돌려준다.

## NULL

열에 값이 없으면 그 열은 NULL이다. `NOT NULL`이나 `PRIMARY KEY`가 아닌 어떤 데이터 타입의 열에도 NULL이 올 수 있다. 값을 모르거나 값이 의미가 없을 때 NULL을 쓴다. 숫자 0을 NULL로 나타내지 않는다. 길이 0인 문자열을 데이터베이스가 현재 NULL로 다루지만, 레퍼런스는 빈 문자열을 NULL과 같게 다루지 말라고 권한다.

NULL이 들어간 산술식은 NULL이다. 연결을 제외한 연산자는 NULL 피연산자를 받으면 NULL을 돌려준다. NULL인지는 `IS NULL`과 `IS NOT NULL`로만 검사한다. `= NULL`이나 `!= NULL`의 결과는 UNKNOWN이다. `WHERE`의 조건이 UNKNOWN이면 그 행은 결과에 나오지 않는다. `NOT FALSE`는 TRUE이지만 `NOT UNKNOWN`은 UNKNOWN이다.

## 샘플 스키마

문서와 교육 예의 공통 바닥은 샘플 스키마다. HR은 기본 주제를 소개하는 데 쓰고, CO는 JSON을 포함한 전자상거래 예에, SH는 많은 양의 데이터 예에 쓴다. OE, OC, PM은 더 이상 갱신되지 않지만 남아 있다. BI, IX, QS는 더 이상 제공되지 않는다.

## 펼치지 않은 범위

- SQL Language Reference의 `SELECT` 문법 도표, 계층 질의, 모델 절, 행 제한 절의 전체 옵션.
- 함수 레퍼런스의 함수별 페이지. 학습 책은 종류별 예만 보여 준다.
- 분석 함수, 윈도 절, `PIVOT`, 집합 연산자 `UNION`·`INTERSECT`·`MINUS`의 레퍼런스 본문.
- 조인 레퍼런스의 밴드 조인, 파티션 외부 조인, 안티조인·세미조인 상세.
- 서브쿼리 장의 상관 서브쿼리, `EXISTS`, 인라인 뷰 상세.
- SQL 처리 장의 파싱, 공유 풀, 옵티마이저 통계의 동작 설명.
