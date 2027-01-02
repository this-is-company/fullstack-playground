# 스키마 객체

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/schema-objects.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/data-definition-language-ddl-statements.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-tables.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-views.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-sequences.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-synonyms.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-application-usage-domains.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-annotations.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/tables-and-table-clusters.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/indexes-and-index-organized-tables.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/partitions-views-and-other-schema-objects.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-integrity.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Data-Types.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/adfns/sql-data-types.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-TABLE.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-VIEW.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-INDEX.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-SEQUENCE.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-SYNONYM.html

DDL은 스키마 객체를 만들고 바꾸고 지우는 문장이다. DDL 앞뒤에서 데이터베이스가 암시적 `COMMIT`을 내므로 DDL은 롤백할 수 없다. 객체를 만들 때는 SQL Language Reference의 이름 규칙을 지켜야 한다. 일부 DDL에는 `OR REPLACE`가 있어, 같은 이름과 타입의 객체를 바꿀 수 있다. SQL Developer가 코드를 만들 때는 항상 `OR REPLACE`를 넣는다고 책이 적는다.

Get Started 책의 테이블 튜토리얼은 HR로 접속했다고 전제한다. 화면 도구와 SQL을 둘 다 보여 주며, 이 노트는 SQL을 기준으로 한다.

## 데이터 타입

테이블을 만들 때는 열마다 SQL 데이터 타입을 지정한다. `DATE` 열은 `'01-MAY-05'`를 담을 수 있지만 숫자 2나 문자열 `'shoe'`는 담을 수 없다. 데이터 타입은 기본 제공 타입과 사용자 정의 타입으로 나뉜다. PL/SQL에는 추가 타입이 있다.

SQL Language Reference는 값마다 데이터 타입이 있고, 그 타입이 값을 다루는 방식을 정한다고 한다. `NUMBER`는 더할 수 있지만 `RAW`는 더할 수 없다. Development Guide는 가장 알맞고 가장 구체적인 타입을 쓰라고 한다. 올바른 타입은 무결성을 높이고, 구체적인 타입은 저장 공간을 줄이며, 성능에도 영향을 준다.

학습자가 테이블에서 자주 보는 타입은 `NUMBER`, `VARCHAR2`, `DATE`, `CHAR`다. JSON은 SQL 타입 `JSON`을, 벡터는 `VECTOR`를 쓴다. JSON과 벡터는 [10-json-vectors-and-ai.md](10-json-vectors-and-ai.md)에 있다.

## 테이블 만들기

테이블은 사용자 데이터를 담는 기본 단위다. 행은 기록이고 열은 필드다. Get Started 책은 이후 튜토리얼에서 쓸 `PERFORMANCE_PARTS`, `EVALUATIONS`, `SCORES`를 만든다.

```sql
CREATE TABLE EVALUATIONS (
  EVALUATION_ID    NUMBER(8,0),
  EMPLOYEE_ID      NUMBER(6,0),
  EVALUATION_DATE  DATE,
  JOB_ID           VARCHAR2(10),
  MANAGER_ID       NUMBER(6,0),
  DEPARTMENT_ID    NUMBER(4,0),
  TOTAL_SCORE      NUMBER(3,0)
);
```

성공하면 `Table created.`가 나온다. SQL Developer의 Create Table 도구로도 같은 테이블을 만들 수 있고, 만든 뒤 SQL 탭에서 `CREATE TABLE` 문을 볼 수 있다.

Concepts는 테이블이 직원 같은 엔티티를 기술한다고 한다. 열에는 이름, 데이터 타입, 너비를 준다. 무결성 제약으로 열의 규칙을 둘 수 있고, 여러 테이블에 걸친 제약은 SQL assertion으로 정의할 수 있다고 도입 장이 적는다. 인덱스는 테이블과 논리적으로도 물리적으로도 독립이라, 인덱스를 지워도 테이블과 다른 인덱스는 그대로다.

## 제약

제약은 열이 가질 수 있는 값을 제한한다. 제약을 어기는 변경은 오류가 나고 그 변경은 롤백된다. 이미 데이터가 있는 테이블에 제약을 더할 때 기존 데이터가 제약을 어기면 오류가 난다. 제약은 켜고 끌 수 있으며, 기본은 켜진 상태다. 책은 가능하면 애플리케이션 로직보다 제약을 쓰라고 한다. 데이터베이스가 제약 검사를 더 빠르게 하기 때문이다.

| 제약 | 하는 일 | HR 예의 의미 |
| --- | --- | --- |
| NOT NULL | 값이 NULL이 될 수 없다 | 모든 직원은 성이 있어야 한다 |
| UNIQUE | 같은 열 또는 열 조합의 값이 중복될 수 없다. NULL은 허용할 수 있다 | 이메일이 없을 수는 있어도, 다른 직원과 같을 수는 없다 |
| PRIMARY KEY | NOT NULL과 UNIQUE의 결합 | 모든 직원은 고유한 직원 번호가 있어야 한다 |
| FOREIGN KEY | 한 테이블의 값이 다른 테이블의 값과 맞아야 한다 | `JOB_ID`는 `JOBS`에 있는 값이어야 한다 |
| CHECK | 값이 지정한 조건을 만족해야 한다 | 나이 열을 둔다면 `CHECK (EMPLOYEE_AGE >= 18)` |
| REF | REF 열과 그 열이 가리키는 객체의 관계를 기술한다 | 객체 타입을 쓸 때 |

CHECK는 다른 제약으로 표현할 수 없을 때만 쓰라고 책이 권한다. 이미 있는 테이블에 제약을 더할 때는 SQL Developer 도구나 `ALTER TABLE`을 쓴다.

## 뷰

뷰는 질의 결과를 테이블처럼 보여 준다. 테이블을 쓸 수 있는 대부분의 자리에서 뷰를 쓸 수 있다. 여러 테이블에 흩어진 정보를 자주 볼 때 유용하다.

SQL Developer의 Create View로 Sales 부서 직원의 이름과 급여를 보여 주는 `SALESFORCE`를 만드는 예가 책에 있다. SQL로는 네 테이블을 조인하는 뷰를 만든다.

```sql
CREATE VIEW EMP_LOCATIONS AS
SELECT e.EMPLOYEE_ID,
  e.LAST_NAME || ', ' || e.FIRST_NAME NAME,
  d.DEPARTMENT_NAME DEPARTMENT,
  l.CITY CITY,
  c.COUNTRY_NAME COUNTRY
FROM EMPLOYEES e, DEPARTMENTS d, LOCATIONS l, COUNTRIES c
WHERE e.DEPARTMENT_ID = d.DEPARTMENT_ID AND
 d.LOCATION_ID = l.LOCATION_ID AND
 l.COUNTRY_ID = c.COUNTRY_ID
ORDER BY LAST_NAME;
```

이 뷰는 이후 `INSTEAD OF` 트리거 예에서 다시 쓰인다. 트리거는 [07-plsql-and-triggers.md](07-plsql-and-triggers.md)에 있다.

## 시퀀스

시퀀스는 고유한 순차 값을 만드는 스키마 객체다. 기본 키가 필요할 때 쓴다. 값은 의사열 `NEXTVAL`과 `CURRVAL`로 읽는다. 시퀀스를 만든 뒤에는 먼저 `NEXTVAL`로 첫 값을 받아야 하고, 그다음에야 `CURRVAL`이 현재 값을 돌려준다.

HR 스키마에는 부서, 직원, 위치용 시퀀스가 있다. 책은 테이블 기본 키에 쓸 시퀀스 이름을 그 목적에 맞게 지으라고 하고, `TABLE_NAME_SEQUENCE` 규칙을 쓴다.

```sql
CREATE SEQUENCE evaluations_sequence
INCREMENT BY 1
START WITH 1 ORDER;
```

SQL Developer의 Create Sequence 도구로도 같은 시퀀스를 만들 수 있다.

## 동의어

동의어는 다른 스키마 객체의 별칭이다. 소유자와 위치를 숨기는 보안 목적, 긴 이름을 짧게 쓰는 편의 목적, 이름이 바뀐 객체를 애플리케이션이 옛 이름으로 계속 부르게 하는 목적으로 쓴다. `DEPARTMENTS`가 `DIVISIONS`로 바뀌면 `DEPARTMENTS` 동의어를 만들어 애플리케이션을 고치지 않을 수 있다.

```sql
CREATE SYNONYM EMPL FOR EMPLOYEES;
```

책의 화면 튜토리얼은 동의어 이름을 `EMP`로 만들고, 동등한 SQL은 `EMPL`로 적는다. 둘 다 `EMPLOYEES`를 가리키는 별칭 예다.

## 인덱스

인덱스는 하나 이상의 테이블 열에 만드는 선택적 객체이며, 검색을 빠르게 할 수 있다. Get Started 책은 인덱스 추가·변경·삭제를 SQL Developer의 Create Index, Edit Index 도구로 보여 준다. Concepts는 인덱스가 특정 행이나 행 범위를 자주 찾을 때 쓸모 있고, 데이터와 독립이라 인덱스를 지워도 애플리케이션은 계속 동작한다고 한다. 다만 인덱스가 없으면 같은 질의가 느려질 수 있다.

## 데이터 사용 도메인

데이터 사용 도메인은 신용카드 번호, 이메일, 생년월일, 우편번호처럼 현실의 쓰임을 가벼운 타입 수정자로 묶는다. 데이터의 쓰임을 한곳에서 정의하고 다른 애플리케이션과 공유한다.

```sql
CREATE DOMAIN email AS VARCHAR2(30)
CONSTRAINT EMAIL_C CHECK (REGEXP_LIKE (email, '^(\S+)\@(\S+)\.(\S+)$'))
DISPLAY '---' || SUBSTR(email, INSTR(email, '@') + 1);
```

```sql
DROP DOMAIN email;
```

어떤 열에라도 연결된 도메인은 그냥 지울 수 없다. `DROP DOMAIN ... FORCE`는 모든 열에서 도메인을 떼고 지운다. 그 열들에 붙어 있던 도메인 지식은 사라지므로 주의해서 쓴다.

## 스키마 주석

스키마 주석은 테이블, 뷰, 열, 인덱스, 도메인에 붙이는 자유 형식 텍스트다. 애플리케이션이 확장 사용 속성을 등록하고 처리하기 위한 가벼운 메타데이터다. 객체를 만드는 `CREATE` 문에 적을 수 있다.

```sql
CREATE TABLE employees
(
    id NUMBER(5) PRIMARY KEY ANNOTATIONS (Identity, Display 'Employee Name'),
    ename VARCHAR2(50) ANNOTATIONS(Display 'Employee Name'),
    salary NUMBER ANNOTATION(Display 'Employee Name', Confidential)
) ANNOTATIONS (Display 'Employee Table');
```

주석 목록은 `USER_ANNOTATIONS`, `ALL_ANNOTATIONS`, `DBA_ANNOTATIONS`와 사용·값 뷰로 본다. `USER_*`는 자신이 소유한 객체, `ALL_*`는 접근할 수 있는 객체, `DBA_*`는 데이터베이스 전체다.

## 객체 지우기

테이블을 지울 때는 `DROP TABLE`을 쓴다. 행만 지우는 `DELETE`와 다르다. 인덱스, 뷰, 시퀀스, 동의어도 각각의 `DROP` 문으로 지운다. 객체를 만든 뒤 SQL Developer Connections에 바로 안 보이면 Refresh를 누른다.

## 펼치지 않은 범위

- `CREATE TABLE` 레퍼런스의 파티션, 조직 방식, LOB, 임시 테이블, 외부 테이블 옵션.
- 테이블 클러스터, 인덱스 구성 테이블, 파티션의 Concepts 상세.
- `CREATE INDEX`의 비트맵, 함수 기반, 도메인 인덱스 문법.
- 구체화 뷰. Administrator’s Guide의 해당 부에 있다.
- 제약의 지연 가능 여부, 비활성화, 예외 테이블. Development Guide와 Administrator’s Guide에 있다.
- 도메인과 주석의 Development Guide 상세 장.
- 객체 이름 규칙과 따옴표 식별자의 SQL Language Reference 본문.
