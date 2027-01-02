# 세계화와 NLS

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/globalization-support-features.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/initial-nls-parameter-values.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/viewing-nls-parameter-values.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/changing-nls-parameter-values.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/individual-nls-parameters.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/using-unicode-globalized-applications.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/globalization-support-for-oracle-ai-database-free/setting-language-and-locale-preferences-for-client-connections.html

세계화 지원은 어디에서나 동시에 실행되는 다국어 애플리케이션을 만들게 한다. 애플리케이션은 사용자의 언어와 로캘 설정으로 화면을 그리고 데이터를 처리한다. 예전에는 이를 National Language Support(NLS)라고 불렀지만, NLS는 세계화 지원의 일부다. NLS는 국가 언어를 고르고 특정 문자 집합으로 데이터를 저장하는 능력이며, NLS 파라미터로 구현한다.

## 언어와 영토

언어 지원은 Oracle이 지원하는 문자 집합으로 인코딩되는 문자의 언어를 저장하고 처리하고 검색하게 한다. Unicode 데이터베이스와 데이터 타입으로 현대 언어 대부분을 지원한다. Get Started 책이 말하는 언어 지원은 텍스트를 저장하는 능력만이 아니라, 로캘에 맞춰 날짜의 월 이름을 번역하고 문화적 규칙으로 텍스트를 정렬하는 추가 기능이다. 일부 언어에서는 서버 메시지와 유틸리티 화면을 번역해 제공한다.

영토 지원은 지역에 따른 문화 규칙을 다룬다. 기본 시각 형식, 날짜 형식, 숫자와 통화 규칙은 영토 설정에 따른다. 세션의 NLS 파라미터를 바꾸면 영토가 AMERICA여도 기본 통화를 유로, 보조 통화를 엔으로 둘 수 있다고 책이 적는다.

## 파라미터를 보고 바꾸기

SQL Developer를 제외하면 NLS 파라미터의 초기값은 데이터베이스 초기화 파라미터가 정한다. DBA가 초기화 파라미터 파일에서 값을 정할 수 있고, 다음에 데이터베이스를 시작할 때 적용된다. SQL Developer에서 초기값의 예는 `NLS_LANGUAGE` AMERICAN, `NLS_TERRITORY` AMERICA, `NLS_DATE_FORMAT` DD-MON-RR, `NLS_CHARACTERSET` AL32UTF8, `NLS_LENGTH_SEMANTICS` BYTE다. 전체 표는 초기값 페이지에 있다.

Get Started 책은 현재 값을 SQL Developer의 보고서 National Language Support Parameters로 본다. View 메뉴에서 Reports를 열고, Data Dictionary Reports, About Your Database, National Language Support Parameters를 고른 뒤 연결 `hr_conn`을 선택한다.

값을 바꾸는 방법은 여러 가지다.

- SQL Developer의 현재와 이후 연결 모두에 적용: Tools, Preferences, Database, NLS.
- 클라이언트에서 대응하는 NLS 환경 변수를 바꾼다. 클라이언트에서만 환경 변수가 파라미터 값을 덮어쓴다. Linux 예는 `setenv NLS_SORT FRENCH`다. 환경 변수는 플랫폼에 따라 다를 수 있다.
- 현재 세션에만 적용:

```sql
ALTER SESSION SET parameter_name=parameter_value
  [ parameter_name=parameter_value ]... ;
```

세션에서 바꾼 값은 그 세션에서만 앞의 설정을 덮어쓴다. 책은 `ALTER SESSION`으로 다른 로캘 설정을 시험할 수 있다고 한다. 현재 SQL 함수 호출에만 적용하는 방법도 있다.

학습할 때는 날짜를 문자로 주고받을 때 세션의 날짜 형식과 언어가 결과에 영향을 준다는 점을 먼저 확인한다. `TO_DATE`와 `TO_CHAR`의 형식 모델은 SQL 조회의 변환 함수 절과 이어진다. [05-dml-and-transactions.md](05-dml-and-transactions.md)의 DML 예는 `'01-JAN-07'`과 `TO_DATE('01-JAN-07', 'dd-mon-yy')`를 쓴다. 형식 모델을 명시하면 세션의 기본 날짜 형식에 덜 기대게 된다.

Free 설치 가이드는 클라이언트 접속의 언어와 로캘을 로캘 선호와 I/O 장치 문자 집합에 맞게 설정하라고 한다. OCI로 붙는 애플리케이션은 `NLS_LANG`과 이름이 `NLS_`로 시작하는 설정으로 로캘과 클라이언트 문자 집합을 정한다. `NLS_LANG`의 문자 집합은 I/O 장치가 쓰는 인코딩과 맞아야 한다. Linux에서는 터미널 인코딩이고, Windows에서는 GUI의 ANSI 코드 페이지나 콘솔의 OEM 코드 페이지다. 클라이언트 문자 집합을 잘못 정하면 데이터가 손실될 수 있다. JDBC로 붙는 Java 애플리케이션은 `NLS_LANG`을 쓰지 않고, Java VM의 기본 로캘을 데이터베이스 언어와 영토 설정에 대응시킨다. Java는 내부적으로 Unicode를 쓰므로 클라이언트 문자 집합은 항상 Unicode다.

## Unicode

Get Started 책은 Unicode 데이터를 넣고 꺼낼 수 있고, 데이터베이스와 클라이언트 사이에서 데이터가 투명하게 변환된다고 한다. SQL과 PL/SQL에서 Unicode 문자열 리터럴을 나타내는 방법은 `N'string'`, `NCHR(number)`, `UNISTR`이다. 상세는 Globalization Support Guide를 보라고 한다. What’s New는 26ai의 SQL 개선으로 Unicode 15.0 지원을 든다.

세계화 기능 장은 Unicode를 데이터베이스에 저장하는 두 방법을 적는다. Unicode 데이터베이스를 만들어 `CHAR`, `VARCHAR2`, `CLOB`, `LONG`에 UTF-8 문자를 저장하거나, 국가 문자 타입 `NCHAR`, `NVARCHAR2`, `NCLOB`을 쓴다.

`NLS_LENGTH_SEMANTICS`는 `CHAR`, `VARCHAR2`, `LONG` 열의 길이를 바이트로 셀지 문자로 셀지 정한다. 기본값은 `BYTE`다. 이 설정은 파라미터를 바꾼 뒤에 선언한 열에만 적용된다. 책의 예에서는 `BYTE`일 때 `VARCHAR2(20)`이 `VARCHAR2(20 BYTE)`로, `CHAR`일 때 `VARCHAR2(20 CHAR)`로 보인다.

## 펼치지 않은 범위

- Get Started 책의 개별 NLS 파라미터 페이지. 파라미터 수가 많아 확인 방법과 역할 그룹만 적었다.
- Globalization Support Guide의 문자 집합 선택과 이전, 로캘 데이터 사용자 정의, 언어 정렬, Unicode 프로그래밍.
- 번역된 메시지 언어의 전체 목록.
- Free 가이드의 세계화 지원 상세.
