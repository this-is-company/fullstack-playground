# 접속과 탐색

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/oracle-database-access.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/connecting-oracle-database-sqlplus.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/connecting-oracle-database-sql-developer.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/connecting-oracle-ai-database-user-hr.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/exploring-oracle-database-sqlplus.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/sample-schema-hr.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/SQL-Plus-quick-start.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/starting-SQL-Plus.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/CONNECT.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Tools-Support.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/introduction.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/connecting-to-oracle-ai-database-free/connecting-locally-using-os-authentication.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/connecting-to-oracle-ai-database-free/net-services-listener-and-default-services.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/connecting-to-oracle-ai-database-free/connecting-to-oracle-ai-database-using-easy-connect-naming-method.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/licensing-restrictions.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/installing-oracle-ai-database-free/installing-oracle-ai-database-free-using-rpm-packages.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinw/introduction.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/getting-started-with-database-administration.html
- https://docs.oracle.com/en/database/oracle/sql-developer-command-line/
- https://livesql.oracle.com/
- https://www.oracle.com/database/free/get-started/

Oracle AI Database에는 클라이언트 프로그램으로만 접근한다. Get Started 책이 드는 기본 클라이언트는 SQL*Plus와 SQL Developer다. 클라이언트가 데이터베이스에 말하는 언어는 SQL이고, Oracle은 그 확장으로 PL/SQL을 제공한다.

설치 없이 연습하려면 26ai Get Started 페이지가 안내하는 [Live SQL](https://livesql.oracle.com/)을 연다. 확인 시점에 그 주소의 화면 이름은 Oracle FreeSQL이고, 변경 기록은 26ai 데이터베이스를 쓴다고 적는다. 로컬에서 쓰려면 Free 에디션을 설치한다.

## Free 에디션의 한도

Linux Free 설치 가이드는 Free가 CPU 두 코어, RAM 2 GB, 사용자 데이터 12 GB로 제한된다고 적는다. 사용자 데이터가 12 GB를 넘으면 `ORA-12954`가 난다. 한 논리 환경에는 Free를 하나만 설치할 수 있고, 두 번째 설치는 `ORA-00442`로 시작하지 않는다. 더 큰 자원이 필요하면 Enterprise Edition으로 올리라고 한다.

Linux에서 RPM으로 설치한 뒤 설정 스크립트를 실행하면 컨테이너 데이터베이스 `FREE`와 플러그형 데이터베이스 `FREEPDB1`이 만들어지고, 리스너가 기본 포트 1521에서 뜬다고 설치 가이드가 적는다. `SYS`, `SYSTEM`, `PDBADMIN`에 같은 비밀번호를 받는다. 비밀번호는 8자 이상, 대문자·소문자·숫자 하나씩을 권한다.

Windows Free 가이드 소개 페이지는 Free가 완전 무료 에디션이라고 하고, JDBC, OCI, .NET, SQL Developer, APEX, ORDS, SODA와 여러 스크립트 언어 드라이버를 개발 환경으로 안내한다.

## SQL*Plus로 접속하기

SQL*Plus는 모든 Oracle AI Database 설치에 포함되는 대화형·배치 질의 도구다. 명령줄에서 SQL*Plus 명령, SQL, PL/SQL, 운영체제 명령을 실행할 수 있다. SQL Developer 안에서도 SQL*Plus를 쓸 수 있다.

시작 절차는 다음과 같다.

1. 명령 프롬프트에서 `sqlplus`를 입력한다.
2. 사용자 이름을 입력한다.
3. 비밀번호를 입력한다. 비밀번호는 화면에 보이지 않는다.
4. `SQL>` 프롬프트가 나오면 문장을 실행할 수 있다.
5. 끝낼 때는 `exit`를 입력한다. SQL*Plus를 끝내도 데이터베이스 인스턴스는 내려가지 않는다.

Get Started 책의 예는 접속한 뒤 `SELECT COUNT(*) FROM employees;`를 실행하고 종료하는 흐름이다. 그 책의 화면 예는 이전 릴리스 버전 문자열을 보여 주므로, 실제 버전 문자열은 접속한 데이터베이스의 출력을 본다.

SQL*Plus 가이드는 사용자 이름과 비밀번호를 설치 때 받거나 데이터베이스 관리자에게 받으라고 한다. 이미 로그인한 뒤에는 `CONNECT`로 다른 사용자로 바꿀 수 있다. 비밀번호를 명령줄에 평문으로 넣는 것은 보안 위험이므로, 비밀번호를 생략하고 프롬프트에서 입력하라고 가이드가 경고한다.

```
CONNECT HR
```

`CONNECT`는 현재 트랜잭션을 커밋하고, 현재 사용자를 끊은 뒤 새 사용자로 다시 붙는다. 잘못된 이름과 비밀번호로 `CONNECT`하면 어느 데이터베이스에도 붙지 않은 상태가 된다. 계정이 만료되면 비밀번호를 바꾸라는 요청이 나오고, 잠긴 계정은 관리자가 풀기 전에는 접속할 수 없다. `DISCONNECT`는 SQL*Plus를 끝내지 않고 접속만 끊는다.

기본 데이터베이스가 아닌 곳에 붙으려면 접속 식별자나 넷 서비스 이름이 필요하다. Easy Connect 형식은 다음과 같다.

```
[//]host[:port][/service_name]
```

비밀번호를 빼고 접속 문자열을 쓸 때는 따옴표로 감싼다.

```
connect hr@"sales-server:1521/sales.us.example.com"
```

`sqlplus /nolog`는 접속 없이 SQL*Plus만 시작한다. 이후 `CONNECT`로 붙는다.

## Free에서 로컬 접속과 원격 접속

Linux Free 가이드는 설치 때 `oracle` 사용자에게 `SYSDBA` 권한이 주어진다고 한다. 운영체제 인증으로 root 컨테이너에 붙는 예는 다음과 같다. 이 방법은 리스너가 없어도 동작한다.

```
cd $ORACLE_HOME/bin
./sqlplus / as sysdba
```

리스너 상태를 보려면 `lsnrctl status`를 쓴다. Free가 기본으로 만드는 서비스는 `FREE`와 `FREEPDB1`이다. `FREE`는 CDB root(`CDB$ROOT`)에, `FREEPDB1`은 기본 PDB에 연결한다. PDB를 새로 만들면 그 PDB 이름과 같은 기본 서비스가 생긴다. 인스턴스를 내리면 리스너 상태에 접속 가능한 서비스가 보이지 않는다.

Easy Connect로 root에 붙는 예와 PDB에 붙는 예는 다음과 같다. 원격에서는 `localhost` 대신 데이터베이스 호스트 이름을 쓴다. 포트 1521이 아니면 포트를 적는다.

```
./sqlplus system@dbhost.example.com:1521
./sqlplus system@dbhost.example.com:1521/FREEPDB1
```

접속 문자열을 짧게 쓰려면 클라이언트 쪽 `ORACLE_HOME/network/admin/tnsnames.ora`에 별칭을 둘 수 있다. 리스너로 붙을 때는 서비스를 지정해야 한다. 서비스 없이 `host:port`만 적는 Easy Connect는 CDB root에 붙는다.

Administrator’s Guide는 로컬 접속에서는 환경 변수로 인스턴스를 가리키고, 원격 접속에서는 네트워크 주소와 서비스 이름을 지정한다고 적는다. CDB와 PDB가 공유하는 제어 파일·리두 로그를 관리할 때는 CDB root에 접속하고, 테이블스페이스처럼 컨테이너가 소유한 객체를 관리할 때는 그 컨테이너에 접속한다.

## SQL Developer로 접속하기

SQL Developer는 SQL과 PL/SQL을 위한 그래픽 IDE다. Get Started 책은 데이터베이스 기본 설치에 포함되거나 Oracle Technology Network에서 무료로 받는다고 적고, 내려받는 주소로 `http://www.oracle.com/technetwork/developer-tools/sql-developer/downloads/`를 적는다. 현재 SQL Developer 문서 위치는 [../oracle-sql-developer/](../oracle-sql-developer/)에 정리되어 있다. SQL Developer 폴더의 상세 화면 조작도 그 노트에 있다.

접속 절차의 요지는 다음과 같다.

1. SQL Developer를 시작한다. JDK가 없는 키트이면 처음 실행 때 JDK 경로를 묻는다.
2. Connections에서 New Connection을 누른다.
3. Connection Name, Username, Password를 넣는다. Save Password는 기본으로 꺼져 있고, 책은 보통 끈 채로 두라고 한다.
4. Oracle 탭이 안 보이면 Oracle 탭을 누른다. Get Started 책이 보여 주는 기본값은 Connection Type Basic, Role default, Hostname localhost, Port 1521이고, SID 옵션이 선택된 채 SID 칸에 `xe`가 들어 있다. Free 26ai에 붙일 때는 설치 가이드의 서비스 이름에 맞게 고친다. PDB에 붙는 서비스는 `FREEPDB1`이고, root에 붙는 서비스는 `FREE`다.
5. Test로 확인한다. 성공하면 Status가 Success로 바뀐다. 그다음 Connect를 누른다.

튜토리얼은 연결 이름을 `hr_conn`, 사용자 이름을 `HR`로 둔다.

## SQLcl, Database Actions, Live SQL

SQL Language Reference의 도구 절은 다음을 안내한다.

- SQL Developer: 객체를 찾아보고 만들고 고치고 지우며, PL/SQL을 디버그하고, SQL과 스크립트를 실행한다. 표준 데이터베이스 인증으로 스키마에 접속한다.
- SQLcl: 무료 명령줄 인터페이스. SQL과 PL/SQL을 대화형 또는 배치로 실행한다. SQL*Plus 스크립트를 지원하고, `DESC` 대신 `INFO` 같은 갱신된 명령을 둔다. SQLcl 문서 입구는 [https://docs.oracle.com/en/database/oracle/sql-developer-command-line/](https://docs.oracle.com/en/database/oracle/sql-developer-command-line/)이며, 확인 시점 현재 릴리스 표시는 26.3이다.
- Database Actions: ORDS가 제공하는 브라우저용 단일 페이지 도구. 워크시트, 데이터 사전 탐색, REST, SODA, DBA 콘솔을 제공한다.
- SQL*Plus: 서버 또는 클라이언트 설치에 포함되는 명령줄 도구.

Live SQL은 Get Started 페이지가 설치 없이 SQL을 실행하는 주소로 안내한다. 확인 시점의 같은 주소는 Oracle FreeSQL이다.

## HR 샘플로 접속하기

Get Started 책의 예와 튜토리얼은 HR 샘플 스키마를 쓴다. HR은 직원, 부서, 위치, 근무 이력을 담는다. 튜토리얼을 하려면 HR 샘플 스키마를 설치하고 사용자 `HR`로 접속해야 한다. SQL*Plus 가이드는 Oracle Database 21c부터 HR 샘플이 기본 설치에 포함되지 않고 GitHub 저장소에서 받는다고 적는다. 샘플이 설치되면 HR 계정은 기본적으로 잠겨 있고 비밀번호가 만료되어 있다. `ALTER USER` 시스템 권한이 있는 사용자로 접속한 뒤 다음처럼 잠금을 풀고 비밀번호를 정한다. 책은 보안 비밀번호를 쓰라고 하고, 기준은 Security Guide를 보라고 한다. SQL*Plus 가이드의 같은 작업 형태는 `ALTER USER HR IDENTIFIED BY your_password ACCOUNT UNLOCK;`이다.

```sql
ALTER USER HR ACCOUNT UNLOCK IDENTIFIED BY password;
```

이후 SQL*Plus에서는 사용자 `HR`로, SQL Developer에서는 연결 이름 `hr_conn`으로 접속한다.

## SQL*Plus로 스키마를 둘러보기

HR로 접속한 뒤 스키마 객체 목록은 정적 데이터 사전 뷰 `USER_OBJECTS`로 본다.

```sql
COLUMN OBJECT_NAME FORMAT A25
COLUMN OBJECT_TYPE FORMAT A25

SELECT OBJECT_NAME, OBJECT_TYPE FROM USER_OBJECTS
ORDER BY OBJECT_TYPE, OBJECT_NAME;
```

책의 결과 예에는 인덱스, 프로시저, 시퀀스, 테이블, 트리거, 뷰가 섞여 있고 34행이 선택된다. `EMPLOYEES`의 열 정의는 `DESCRIBE EMPLOYEES`로 본다. `EMPLOYEE_ID`는 `NUMBER(6)`이고 `NOT NULL`, `LAST_NAME`은 `VARCHAR2(25)`이고 `NOT NULL`, `HIRE_DATE`는 `DATE`다. 데이터는 `SELECT`로 본다.

```sql
SELECT LAST_NAME, FIRST_NAME, PHONE_NUMBER FROM EMPLOYEES
ORDER BY LAST_NAME;
```

책의 예에서는 107행이 선택된다. 제약, 인덱스, 트리거처럼 `DESCRIBE`에 나오지 않는 속성은 `USER_CONSTRAINTS`, `USER_INDEXES`, `USER_TRIGGERS` 같은 정적 사전 뷰로 본다. 사전 뷰의 쓰임은 [08-data-dictionary.md](08-data-dictionary.md)에 있다.

## 펼치지 않은 범위

- SQL*Plus 명령 레퍼런스 전체, 보고서 서식, HTML 출력, 스크립트 치환 변수.
- SQL Developer 설치와 화면별 마법사. SQL Developer 노트에 있다.
- SQLcl 26.3 사용자 가이드의 명령별 페이지.
- Free 설치의 커널 파라미터, 사일런트 설치, True Cache, 이전 XE에서 이전하는 절차.
- Windows Free 설치 단계. 소개와 접속에 필요한 범위만 확인했다.
- Enterprise Edition, Client, Instant Client, RAC 설치 가이드.
- IAM, Kerberos, 지갑을 쓰는 접속. Security Guide의 해당 장에 있다.
- `tnsnames.ora`와 로컬 네이밍 설정의 전체 절차. Net Services 문서에 있다.
