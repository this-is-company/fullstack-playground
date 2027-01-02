# DML과 트랜잭션

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/dml-and-transactions.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/data-manipulation-language-dml-statements.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/transactions.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-concurrency-and-consistency.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/UPDATE.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DELETE.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MERGE.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COMMIT.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ROLLBACK.html

DML은 이미 있는 테이블의 데이터를 넣고 바꾸고 지우는 문장이다. 트랜잭션은 데이터베이스가 한 단위로 다루는 하나 이상의 SQL 문이다. 모두 수행되거나 하나도 수행되지 않는다. DML의 효과는 그 문장을 포함한 트랜잭션을 커밋하기 전에는 확정되지 않는다.

SQL*Plus에서는 `SQL>` 뒤에, SQL Developer에서는 Worksheet에 DML을 넣는다. SQL Developer에서 바뀐 객체를 보려면 Connections에서 객체 유형을 고른 뒤 Refresh를 눌러야 할 수 있다.

## INSERT

행을 넣는 권장 형태는 열 목록과 값 목록을 함께 적는 것이다.

```sql
INSERT INTO table_name (list_of_columns)
VALUES (list_of_values);
```

열 목록의 각 열에는 값 목록의 같은 위치에 유효한 값이 있어야 한다. 넣기 전에 테이블의 열과 유효한 값을 알아야 한다. SQL*Plus에서는 `DESCRIBE EMPLOYEES`로 확인한다.

모든 값을 아는 예:

```sql
INSERT INTO EMPLOYEES (
  EMPLOYEE_ID, FIRST_NAME, LAST_NAME, EMAIL, PHONE_NUMBER,
  HIRE_DATE, JOB_ID, SALARY, COMMISSION_PCT, MANAGER_ID, DEPARTMENT_ID
)
VALUES (
  10, 'George', 'Gordon', 'GGORDON', '650.506.2222',
  '01-JAN-07', 'SA_REP', 9000, .1, 148, 80
);
```

`NOT NULL`이 아닌 열은 목록에서 빼면 기본값이 NULL이 된다. 책은 `SALARY`를 빼고 넣는 예를 보여 준 뒤, 나중에 `UPDATE`로 급여를 채운다. `LAST_NAME`처럼 `NOT NULL`인 열을 빼면 오류가 난다.

## UPDATE

```sql
UPDATE table_name
SET column_name = value [, column_name = value]...
[ WHERE condition ];
```

`WHERE`가 있으면 조건을 만족하는 행만 바꾼다. 아직 급여를 몰랐던 직원의 급여를 채우는 예:

```sql
UPDATE EMPLOYEES
SET SALARY = 8500
WHERE LAST_NAME = 'Keats';
```

부서 80의 커미션을 올리는 예. 책의 결과 예는 34행이 갱신된다.

```sql
UPDATE EMPLOYEES
SET COMMISSION_PCT = COMMISSION_PCT + 0.05
WHERE DEPARTMENT_ID = 80;
```

## DELETE

```sql
DELETE FROM table_name [ WHERE condition ];
```

`WHERE`가 있으면 조건을 만족하는 행만 지운다. `WHERE`를 빼면 테이블의 모든 행을 지우지만, 빈 테이블은 남는다. 테이블 자체를 없애려면 `DROP TABLE`을 쓴다.

```sql
DELETE FROM EMPLOYEES
WHERE HIRE_DATE = TO_DATE('01-JAN-07', 'dd-mon-yy');
```

SQL Developer의 Insert Row, Data 창, Delete Selected Row(s)로도 같은 일을 할 수 있다고 Get Started 책이 적는다. 화면 절차는 SQL Developer 노트에 가깝고, 이 노트는 SQL 형태를 기준으로 한다.

`MERGE`는 원본에 따라 대상 행을 갱신하거나 삽입하는 문장이다. 레퍼런스에 문법이 있으나, Get Started 책의 입문 범위는 INSERT·UPDATE·DELETE다.

## 트랜잭션 제어

여러 작업을 한 단위로 묶어야 하는 업무가 있다. 책의 예는 관리자가 퇴사하면 `JOB_HISTORY`에 행을 넣고, 그 관리자에게 보고하던 직원의 `MANAGER_ID`를 고치는 일이다. `INSERT`와 `UPDATE`를 한 트랜잭션으로 묶어야 한다.

| 문장 | 하는 일 |
| --- | --- |
| `SAVEPOINT` | 나중에 되돌아갈 지점을 표시한다. 선택이며 여러 개를 둘 수 있다. |
| `COMMIT` | 트랜잭션을 끝내고 변경을 영구히 하며, 저장점을 지우고 잠금을 푼다. |
| `ROLLBACK` | 현재 트랜잭션 전체, 또는 지정한 저장점 이후의 변경만 되돌린다. |

명시적으로 커밋하지 않은 채 프로그램이 비정상 종료하면, 데이터베이스는 마지막 커밋되지 않은 트랜잭션을 자동으로 롤백한다. 책은 애플리케이션이 `COMMIT`이나 `ROLLBACK`으로 트랜잭션을 명시적으로 끝내라고 권한다. SQL Developer에는 Commit Changes와 Rollback Changes 아이콘도 있다.

커밋 전에는 변경이 자신에게는 보이지만 다른 사용자에게는 보이지 않고, `ROLLBACK`으로 되돌릴 수 있다. 커밋 후에는 이후에 실행되는 다른 사용자의 문장에 변경이 보이고, `ROLLBACK`으로 되돌릴 수 없다.

DDL 문 앞뒤에서는 데이터베이스가 암시적 `COMMIT`을 낸다. 그래서 DDL은 롤백할 수 없다. DDL은 [06-schema-objects.md](06-schema-objects.md)에 있다.

`REGIONS`에 행을 넣고 확인한 뒤 커밋하는 예:

```sql
INSERT INTO regions (region_id, region_name) VALUES (5, 'Africa');
SELECT * FROM REGIONS ORDER BY REGION_ID;
COMMIT;
```

전체 롤백은 트랜잭션을 끝내고, 모든 변경을 되돌리고, 저장점을 지우고, 잠금을 푼다. 저장점까지 롤백하면 트랜잭션은 끝나지 않고, 그 저장점 이후의 변경만 되돌린다.

Concepts는 문장 수준 읽기 일관성과 잠금을 트랜잭션 관리의 바탕으로 설명한다. 학습 단계에서는 커밋 전 변경이 다른 세션에 보이지 않는다는 점과, 여러 DML을 한 단위로 끝낸다는 점을 먼저 익힌다.

## 펼치지 않은 범위

- `INSERT`의 다중 테이블 삽입, `INSERT ALL`, 서브쿼리 삽입의 레퍼런스 문법.
- `UPDATE`와 `DELETE`의 조인, 반환 절, 오류 로깅 절.
- `MERGE`의 전체 문법과 예.
- `COMMIT`의 주석, 쓰기 대기, 분산 트랜잭션 옵션.
- 자율 트랜잭션, 세션리스 트랜잭션, XA. Development Guide의 고급 장에 있다.
- 잠금 유형, 격리 수준, Flashback의 상세. Concepts 장에 있다.
