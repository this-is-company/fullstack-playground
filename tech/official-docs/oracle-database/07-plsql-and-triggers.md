# PL/SQL과 트리거

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/oracle-database-access.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/stored-subprograms.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/packages.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/pl-sql-identifiers.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/pl-sql-data-types.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-standalone-subprograms.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-and-managing-packages.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/declaring-and-assigning-values-variables-and-constants.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/controlling-program-flow.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/using-records-and-cursors.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/using-associative-arrays.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/handling-exceptions-runtime-errors.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/triggers.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-triggers.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/lnpls/overview.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/lnpls/advantages-pl-sql.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/server-side-programming.html

PL/SQL은 SQL의 Oracle 확장이다. 선언적 SQL과 명령형 제어 사이를 메우려고 조건과 반복을 더한다. 상수, 변수, 프로시저, 함수, 타입, 트리거를 선언할 수 있고, 실행 중 오류인 예외를 처리할 수 있다. 프로시저, 함수, 패키지, 타입, 트리거는 데이터베이스에 저장해 여러 프로그램 인터페이스에서 다시 쓸 수 있다.

PL/SQL 소스의 기본 단위는 블록이다. 블록은 선택적인 선언부, 필수인 실행부, 선택적인 예외 처리부로 이루어진다. 데이터베이스에 저장되지 않은 블록은 익명 블록이다.

PL/SQL Language Reference는 PL/SQL을 이식 가능하고 성능이 높은 트랜잭션 처리 언어로 소개한다. 장점으로 SQL과의 밀접한 통합, 높은 성능, 높은 생산성, 이식성, 확장성, 관리 용이성, 객체 지향 지원을 든다.

## 저장 서브프로그램

서브프로그램은 특정 문제를 풀거나 관련 작업을 수행하는 SQL·PL/SQL 문의 단위다. 호출자가 매개변수 값을 넘긴다. 프로시저는 보통 동작을 수행하고, 함수는 값을 계산해 돌려준다. 다른 서브프로그램이나 익명 블록 안에 선언한 중첩 서브프로그램은 그 바깥에서 호출할 수 없다.

저장 서브프로그램은 두 가지다.

- 독립 서브프로그램: 스키마 수준에서 만든다.
- 패키지 서브프로그램: 패키지 안에 만든다.

책은 독립 서브프로그램이 로직을 시험할 때 쓸모 있지만, 의도대로 동작한다고 확신하면 패키지에 넣으라고 권한다.

패키지는 관련 서브프로그램과, 그것들이 쓰는 선언된 커서와 변수를 한 단위로 저장한다. Oracle은 서브프로그램을 패키지에 넣으라고 권한다. 패키지는 구현 세부를 클라이언트에 숨길 수 있고, 바깥에서 호출할 때 패키지 이름으로 한정하므로 나중에 예약어가 생겨도 이름이 유지된다. 책의 예는 스키마 수준 프로시저 `CONTINUE`가 11g에서 `CONTINUE` 문이 생긴 뒤 컴파일되지 않게 된 경우다. 패키지 안의 `package_name.CONTINUE`는 그대로 컴파일된다.

식별자와 데이터 타입은 입문 책이 따로 소개한다. PL/SQL 타입에는 SQL 타입에 더해 PL/SQL 전용 타입이 있다. 변수와 상수에는 선언할 때나 실행부에서 값을 넣는다. 흐름 제어는 조건과 반복으로 한다. 레코드는 여러 필드를 한 변수로 다루고, 커서는 질의 결과를 행 단위로 가져온다. 연관 배열은 키로 값을 찾는 PL/SQL 컬렉션이다.

예외는 실행 중 오류다. 예외 처리부가 있으면 오류가 났을 때 그 부분으로 제어가 옮겨 간다. 처리하지 않은 예외는 호출자에게 전달된다.

## 트리거

트리거는 데이터베이스에 저장된 PL/SQL 단위이며, 활성 상태이면 지정한 사건에 자동으로 실행된다. 구조는 다음과 같다.

```
TRIGGER trigger_name
  triggering_event
  [ trigger_restriction ]
BEGIN
  triggered_action;
END;
```

트리거 이름은 스키마 안의 트리거끼리 고유해야 한다. 테이블 같은 다른 종류의 객체와 같은 이름을 쓸 수는 있지만, 책은 헷갈리지 않는 이름 규칙을 권한다.

활성 트리거는 발생 사건이 생기고 제한 조건이 참이거나 생략되면 동작을 실행한다. 발생 사건은 테이블, 뷰, 스키마, 데이터베이스에 붙으며 다음 중 하나다.

- DML 문
- DDL 문
- 데이터베이스 연산: `SERVERERROR`, `LOGON`, `LOGOFF`, `STARTUP`, `SHUTDOWN`

비활성 트리거는 사건이 생겨도 실행되지 않는다. 트리거는 기본으로 활성 상태로 만들어지며, 나중에 끄거나 다시 켤 수 있다. 서브프로그램과 달리 트리거는 직접 호출할 수 없고, 어떤 사용자나 애플리케이션이 일으킨 사건에만 반응한다. 처리되지 않은 오류가 나기 전에는 트리거가 실행 중인지 모를 수 있다.

단순 트리거는 사건 전(문장 수준 `BEFORE`), 사건 후(문장 수준 `AFTER`) 같은 시점 가운데 하나에서 실행된다. 행 수준 트리거는 영향받는 행마다 실행된다. Get Started 책은 트리거 만들기, 바꾸기, 끄기와 켜기, 컴파일과 의존성, 삭제를 다룬다. 뷰에 대한 변경을 가로채는 `INSTEAD OF` 트리거도 뷰 장과 이어진다.

HR 스키마를 탐색하면 `SECURE_EMPLOYEES`, `UPDATE_JOB_HISTORY` 트리거가 보인다. 트리거가 특정 데이터 접근을 제한하거나 기록을 남길 수 있다고 스키마 객체 소개가 적는다.

## 펼치지 않은 범위

- PL/SQL Language Reference의 패키지 본문, 컬렉션 메서드, 대량 바인딩, 동적 SQL, 컴파일 옵션.
- Get Started 책의 서브프로그램·패키지·커서·예외 예제 전체 소스. 개념과 쓰는 위치만 적었다.
- 트리거 작성 튜토리얼의 전체 소스와 복합 트리거, 폴더링.
- Java 저장 프로시저와 JavaScript MLE 모듈의 작성 절차. Java Developer’s Guide와 JavaScript Developer’s Guide에 있다.
- PL/Scope, 계층 프로파일러, 기본 블록 커버리지. Development Guide에 있다.
- 정의자 권한과 호출자 권한. Security Guide에 있다.
