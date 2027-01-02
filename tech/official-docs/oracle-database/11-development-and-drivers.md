# 애플리케이션 개발과 드라이버

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/oracle-database-access.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/application.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-schemas-application.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/granting-privileges-schemas.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-schema-objects-and-loading-data.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/development-and-deployment-environments.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/installation-scripts.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/recommended-programming-practices.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/recommended-security-practices.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/adfns/connection_strategies.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/adfns/toc.htm
- https://docs.oracle.com/en/database/oracle/oracle-database/26/jjdbc/JDBC-getting-started.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Tools-Support.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinw/introduction.html
- https://python-oracledb.readthedocs.io/en/latest/index.html
- https://python-oracledb.readthedocs.io/en/latest/user_guide/introduction.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/development.html

Get Started 책은 SQL*Plus와 SQL Developer 말고도 여러 클라이언트, 언어, 도구가 있다고 하고, 일부는 데이터베이스와 함께 설치되지 않아 따로 받아야 한다고 적는다. 어떤 프로그래밍 환경을 고를지는 Development Guide를 보라고 한다.

## 개발 책이 안내하는 접근 방법

| 방법 | Get Started 책이 적는 역할 |
| --- | --- |
| Oracle APEX | 프로그래밍 경험이 적어도 웹 애플리케이션을 빠르게 만드는 도구 |
| JDBC | Java가 SQL을 보내는 API. 연결 캐시, SQL·PL/SQL 타입 노출 |
| PHP | HTML 안에 데이터베이스 접근을 넣는 서버 쪽 스크립트 언어 |
| OCI | C에서 데이터베이스에 직접 접근하는 네이티브 API. Instant Client에 포함 |
| OCCI | C++용 네이티브 API. Instant Client에 포함 |
| ODBC | 여러 데이터 소스에 SQL을 보내는 API. Oracle 드라이버는 ODBC 3.51 |
| Pro\*C/C++, Pro\*COBOL | 소스에 SQL을 넣고 런타임 호출로 바꾸는 프리컴파일러 |
| ODP.NET, ODT, ASP.NET 공급자 | .NET에서 Oracle에 접근하고 Visual Studio와 연동 |
| OraOLEDB | COM 인터페이스로 데이터에 접근 |

SQL Language Reference는 OCI와 프리컴파일러가 절차적 언어 안에 표준 SQL을 넣는 방법이라고 적는다. Free Windows 가이드는 Python, Node.js, PHP, Go, R, Ruby, Rust 드라이버도 안내한다. 26ai Get Started 페이지가 직접 연결하는 드라이버 문서는 python-oracledb, node-oracledb, ODPI-C다.

## JDBC로 접속하고 질의하기

JDBC Developer’s Guide의 시작 장은 드라이버별 정보를 처음 세 작업에 넣고, 나머지 작업은 표준 JDBC 코드를 쓴다고 한다. 순서는 패키지 가져오기, 연결 열기, `Statement` 만들기, 질의 실행과 `ResultSet` 받기, 결과 처리, 결과와 문장 닫기, 데이터 변경, 커밋, 연결 닫기다.

연결은 `OracleDataSource`를 만들고 `getConnection`을 호출한다. URL을 지정하면 호스트, 포트, 서비스 이름 같은 다른 속성은 무시된다. Thin 드라이버로 서비스 `orcl`에 붙는 예:

```java
OracleDataSource ods = new OracleDataSource();
String url = "jdbc:oracle:thin:@myhost:5221/orcl";
ods.setURL(url);
ods.setUser("HR");
ods.setPassword("hr");
Connection conn = ods.getConnection();
```

가이드의 예는 설명용 비밀번호를 코드에 적는다. SQL*Plus 가이드는 비밀번호를 평문으로 두지 말라고 하므로, 실제 애플리케이션에서는 설정이나 비밀 저장소에서 읽는다. 이 노트는 공식 예가 보여 주는 접속 형태만 옮긴다.

Free PDB에 붙일 때는 [03-connecting.md](03-connecting.md)의 서비스 이름 `FREEPDB1`을 URL의 서비스 자리에 넣으면 된다. Easy Connect와 같은 호스트·포트·서비스 조합이다.

## python-oracledb

26ai 문서가 연결하는 python-oracledb 소개는 이 모듈을 Oracle Database에 접근하는 오픈 소스 Python 모듈이라고 한다. 추가 라이브러리 없이 쓸 수 있고, Oracle이 유지한다. Python Database API v2.0을 따르며, SQL과 PL/SQL 실행, 데이터 프레임, 빠른 적재, NoSQL 스타일 문서 API, 메시지 큐, 알림, 데이터베이스 기동과 종료를 다룬다. PyPI, conda-forge, yum.oracle.com에서 받을 수 있고, 소스는 GitHub에 있다.

확인 시점 소개 페이지의 문서 버전 표시는 26.3.0b1이다. 테스트 대상으로 Python 3.10부터 3.15, Oracle Database 26, 21, 19를 적는다. cx_Oracle의 후속이며, 새 개발에는 cx_Oracle을 쓰지 말라고 한다.

기본은 Thin 모드다. Oracle Client 라이브러리 없이 Oracle Net으로 데이터베이스 12.1 이상에 직접 붙는다. Thick 모드는 애플리케이션 설정으로 Client 라이브러리를 불러오며, 추가 기능을 쓰고 라이브러리 버전에 따라 11.2 이상에 붙을 수 있다. `tnsnames.ora` 같은 선택적 네트워크 설정 파일도 쓸 수 있다.

Free 가이드가 연결하는 소개 주소는 [https://oracle.github.io/python-oracledb/](https://oracle.github.io/python-oracledb/)이고, 26ai Get Started 페이지가 연결하는 주소는 Read the Docs다. 둘 다 python-oracledb 문서다.

## 연결 풀

Development Guide의 연결 전략 장은 애플리케이션이 연결을 다루는 방식을 설계 지침으로 적는다. 연결은 클라이언트 프로세스와 인스턴스 사이의 물리 경로이고, 세션은 로그인 상태를 나타내는 인스턴스 메모리의 논리 단위다. 정적 풀은 연결 수가 고정되어 있고, 유휴 연결이 없으면 요청을 기다리게 하거나 오류를 낸다. 동적 풀은 요청이 늘면 연결을 더 만들며, 연결 폭풍과 과다 구독이 생기기 쉽다. Oracle Real-World Performance 그룹은 동적 풀보다 정적 풀을 쓰라고 권한다. SQL 요청마다 로그인하고 로그아웃하는 방식은 자원 소모가 커서 잘 확장되지 않는다고 같은 장이 적는다. 런타임 연결 로드 밸런싱은 OCI, OCCI, JDBC, ODP.NET에서 지원한다.

## 샘플 애플리케이션이 보여 주는 구조

Get Started 책의 마지막 부분은 간단한 애플리케이션을 만들고 배포한다. 사용자는 직원의 관리자와 애플리케이션 관리자다. 일반 사용자는 부서의 직원 목록, 한 직원의 근무 이력과 기본 정보를 보고, 급여를 바꿀 수 있다.

스키마는 역할에 따라 나눈다.

- `app_data`: 데이터와 테이블·뷰·트리거·시퀀스
- `app_code`: 일반 사용자용 패키지
- `app_admin`: 관리자용 패키지
- `app_user`, `app_admin_user`: 접속하는 사용자

스키마를 만든 뒤 최소 권한을 주고, 객체를 만들고 데이터를 넣고, 패키지를 만든다. 배포는 개발 환경과 배포 환경을 나누고, 설치 스크립트로 다른 환경에 설치하는 절차다. SQL Developer의 Cart와 Database Export Wizard로 스크립트를 만들 수 있다. 시퀀스와 트리거를 만드는 스크립트는 다시 실행할 때 주의할 점이 있다고 책이 따로 적는다. 설치 뒤에는 객체 유효성을 확인하고 스크립트를 보관한다.

권한과 사용자 생성 SQL은 [09-users-security-and-admin.md](09-users-security-and-admin.md)에 있다.

## 프로그래밍 권고

Get Started 책은 계측 패키지로 추적 정보를 남기라고 한다. `DBMS_APPLICATION_INFO`는 모듈별 성능을 추적하게 하고, `DBMS_SESSION`은 세션 정보와 설정을 다루며, `UTL_FILE`은 운영체제 텍스트 파일을 읽고 쓴다. 통계 수집과 애플리케이션 추적도 같은 장에서 다룬다. 확장 가능한 애플리케이션을 위한 바인드 변수 사용은 보안 권고와 이어진다.

## 펼치지 않은 범위

- JDBC 가이드의 드라이버 종류, 연결 캐시, 문장 캐시, 데이터 타입 매핑, 고가용성 장.
- python-oracledb 사용자 가이드의 연결, 풀, SODA, AQ, 파이프라인 API.
- node-oracledb, ODPI-C, OCI, OCCI, ODBC, .NET, PHP, Go, Ruby, Rust 문서 본문.
- Development Guide의 설계 기초, 성능, 정규식, 플래시백, 사가, 에디션 기반 재정의.
- 샘플 애플리케이션 패키지와 설치 스크립트의 전체 소스.
- SQL Developer Cart와 Export Wizard의 화면 단계.
- APEX App Builder 사용자 가이드.
- ORDS REST API 레퍼런스.
