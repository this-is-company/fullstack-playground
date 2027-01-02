# 데이터 사전과 동적 성능 뷰

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-dictionary-and-dynamic-performance-views.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/exploring-oracle-database-sqlplus.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-annotations.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/reference.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/refrn/index.html

각 Oracle 데이터베이스의 읽기 전용 참조 테이블과 뷰를 통틀어 데이터 사전이라고 한다. 동적 성능 뷰는 데이터베이스가 열려 사용되는 동안 계속 갱신되는 특별한 뷰다.

## 데이터 사전이 담는 것

데이터 사전은 데이터베이스 내용을 기술하는 메타데이터다. Concepts가 드는 예는 다음과 같다.

- 모든 스키마 객체의 정의. 열의 기본값과 무결성 제약 정보를 포함한다.
- 스키마 객체에 할당되고 현재 쓰인 공간.
- 사용자 이름, 사용자에게 부여된 권한과 롤, 사용자와 관련된 감사 정보.

CDB에서는 사전 메타데이터가 CDB root와 PDB에 나뉜다. 사용자와 애플리케이션의 관점에서는 각 컨테이너의 사전이 따로 있다. 기본 테이블과 사용자가 볼 수 있는 사전 뷰는 `SYS`가 소유한다. CDB 전체의 메타데이터를 담는 사전은 시스템 테이블스페이스에만 저장된다.

객체 정의 전체를 꺼낼 때는 `DBMS_METADATA` 패키지와 `DBMS_DEVELOPER.GET_METADATA` 함수를 쓴다고 Concepts가 적는다.

## USER_, ALL_, DBA_

| 접두사 | 보여 주는 범위 | 학습자가 쓰는 때 |
| --- | --- | --- |
| `USER_` | 현재 사용자의 스키마. `OWNER` 열은 생략되고, 내용은 `ALL_`의 부분집합 | 내 객체, 내 제약, 내 인덱스 |
| `ALL_` | 내가 소유한 객체와, 공개 권한 또는 명시적 권한·롤로 접근할 수 있는 객체 | 다른 스키마의 객체를 볼 수 있는지 확인 |
| `DBA_` | 데이터베이스 전체. 관리자용 | 관리 작업 |

내 스키마의 객체:

```sql
SELECT OBJECT_NAME, OBJECT_TYPE
FROM   USER_OBJECTS
ORDER BY OBJECT_NAME;
```

접근할 수 있는 모든 객체:

```sql
SELECT OWNER, OBJECT_NAME, OBJECT_TYPE
FROM   ALL_OBJECTS
ORDER BY OWNER, OBJECT_NAME;
```

`ALL_` 뷰는 현재 켜진 롤을 따른다. Concepts의 예에서는 `SET ROLE ALL`일 때 `ALL_OBJECTS`가 68295행, `SET ROLE NONE`일 때 53771행이다. 저장 프로시저 안에서는 롤이 기본적으로 꺼져 있으므로, 개발자는 `ALL_` 뷰의 결과가 달라질 수 있음을 알아야 한다.

관리자용 예:

```sql
SELECT OWNER, OBJECT_NAME, OBJECT_TYPE
FROM   DBA_OBJECTS
ORDER BY OWNER, OBJECT_NAME;
```

Get Started 책의 HR 탐색은 `USER_OBJECTS`로 객체 목록을 보고, `USER_CONSTRAINTS`, `USER_INDEXES`, `USER_TRIGGERS`로 `DESCRIBE`에 없는 속성을 본다. 주석 목록은 `USER_ANNOTATIONS` 계열 뷰로 본다.

`USER_` 뷰에는 편의를 위한 짧은 공개 동의어가 있을 수 있다.

## DUAL

`DUAL`은 데이터 사전의 작은 테이블이다. 값을 한 번만 돌려받아야 할 때, 예를 들어 현재 날짜와 시각을 구할 때 쓴다. 모든 데이터베이스 사용자가 `DUAL`에 접근할 수 있다.

26ai의 What’s New는 `FROM` 없는 `SELECT`를 SQL 개선으로 든다. 그래도 Concepts는 알려진 결과를 보장하기 위해 `DUAL`을 참조할 수 있다고 적는다. 학습 예에서는 문서가 보여 주는 형태를 그대로 따른다.

## 동적 성능 뷰

동적 성능 뷰는 데이터베이스가 동작하는 동안 현재 활동을 기록하는 가상 테이블이다. 데이터베이스가 열려 사용되는 동안 계속 갱신되므로 동적이라고 부른다. 이름이 `V$`로 시작해서 V$ 뷰라고도 한다. Concepts가 담는 정보로 드는 것은 시스템·세션 파라미터, 메모리 사용과 할당, 파일 상태(RMAN 백업 파일 포함), 작업 진행, SQL 실행이다. 정적 사전 뷰와 달리, 인스턴스의 지금 상태를 본다. 뷰 이름과 열의 전체 목록은 Database Reference에 있다. 26ai Reference 메뉴는 Concepts와 Database Reference를 올린다.

## 펼치지 않은 범위

- Database Reference의 초기화 파라미터, 정적 사전 뷰, 동적 성능 뷰의 열 목록.
- 컨테이너 데이터 객체, 사전 캐시, 메타데이터 링크의 Concepts 상세.
- `DBMS_METADATA`의 변환 파라미터와 필터.
- 감사 뷰, 사용자·권한 뷰의 Security Guide 목록. 이름 규칙만 이 노트에 적었다.
