# 사용자, 보안, 관리 시작

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/getting-started-with-database-administration.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/managing-users-and-securing-the-database.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/toc.htm
- https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/about-oracle-database-security.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/introduction-to-oracle-database-security.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/creating-schemas-application.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/granting-privileges-schemas.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/recommended-security-practices.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-USER.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/GRANT.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/intro_feature_highlights.html

관리를 시작하려면 사용자 유형, 보안, 권한 같은 기본 개념을 알고, 데이터베이스에 명령과 SQL을 보내고, 비밀번호 파일을 만들 수 있어야 한다고 Administrator’s Guide의 시작 장이 적는다. 26ai 책장에는 Get Started with Database Development가 있고, 관리 입문은 이 Getting Started 장이다.

## 사용자 유형

시작 장은 데이터베이스 관리자, 보안 담당자, 네트워크 관리자, 애플리케이션 개발자, 애플리케이션 관리자, 데이터베이스 사용자를 구분한다. 관리자의 일로 문서가 적는 것은 설치와 업그레이드, 저장 공간 계획, 테이블스페이스와 기본 객체 생성, 사용자 등록과 보안, 라이선스 준수, 접근 감시, 성능, 백업과 복구, 지원 요청이다.

관리 작업의 순서는 하드웨어 평가, 소프트웨어 설치, 데이터베이스 계획, 생성과 기동, 백업, 사용자 등록, 설계 구현, 다시 백업, 성능 조정, Release Update 설치, 다른 호스트로 전개다. 학습자는 이 목록을 관리 문서의 지도로 읽고, 실제 설치·백업 절차는 해당 가이드를 연다.

SQL*Plus는 관리의 기본 명령줄이다. 기동과 종료, 초기화 파라미터, 사용자와 객체 생성, DML, 질의에 쓴다. 접속 방법은 [03-connecting.md](03-connecting.md)에 있다.

## 사용자 계정

데이터베이스에 접속하려면 미리 정의된 사용자 이름이 필요하다. 계정 정보는 데이터 사전에 저장된다. 사용자를 만들 때 지정하는 속성은 사용자 이름, 인증 방법, 기본 테이블스페이스, 임시 테이블스페이스, 다른 테이블스페이스와 할당량, 사용자 프로파일이다.

Get Started 책의 샘플 애플리케이션은 `CREATE USER`와 `DROP USER` 권한이 있는 사용자로 접속한 뒤 스키마를 만든다. 이미 있으면 객체까지 함께 지운다.

```sql
DROP USER schema_name CASCADE;
```

데이터를 담는 스키마는 테이블스페이스와 할당량을 주고, 애플리케이션 사용자는 접속만 할 수 있게 만든다.

```sql
CREATE USER schema_name IDENTIFIED BY password
DEFAULT TABLESPACE USERS
QUOTA UNLIMITED ON USERS
ENABLE EDITIONS;
```

```sql
CREATE USER schema_name IDENTIFIED BY password
ENABLE EDITIONS;
```

책은 보안 비밀번호를 쓰라고 하고, 기준은 Security Guide를 보라고 한다. HR 계정을 풀 때도 같은 주의를 적는다.

미리 정의된 관리 계정으로 Administrator’s Guide가 드는 것은 `SYS`, `SYSTEM`, `SYSBACKUP`, `SYSDG`, `SYSKM`, `SYSRAC`, `SYSMAN`, `DBSNMP`다. 이 계정은 지우면 안 된다고 한다. `SYS`는 데이터베이스를 만들 때 모든 시스템 권한과 미리 정의된 롤을 받는다.

## 권한과 롤

권한과 롤은 데이터 접근과 실행할 수 있는 SQL을 제한한다.

| 종류 | 의미 |
| --- | --- |
| 시스템 권한 | 특정 데이터베이스 작업을 허용한다. 보통 관리자가 부여한다. |
| 객체 권한 | 특정 객체에 대한 접근을 제어한다. |
| 롤 | 권한과 다른 롤의 모음. 여러 권한을 한 번에 주기 쉽게 한다. |

권한을 줄 수 있는 사용자는 다른 사용자에게 권한과 롤을 줄 수 있다. 시작점은 관리자다.

샘플 애플리케이션은 최소 권한만 준다. `app_data`에는 접속, 테이블·뷰·트리거·시퀀스 생성, HR의 네 테이블에 대한 `SELECT`를 준다.

```sql
GRANT CREATE SESSION TO app_data;
GRANT CREATE TABLE, CREATE VIEW, CREATE TRIGGER, CREATE SEQUENCE TO app_data;
GRANT SELECT ON HR.DEPARTMENTS TO app_data;
GRANT SELECT ON HR.EMPLOYEES TO app_data;
GRANT SELECT ON HR.JOB_HISTORY TO app_data;
GRANT SELECT ON HR.JOBS TO app_data;
```

`app_code`와 `app_admin`에는 접속, 프로시저 생성, 동의어 생성을 준다. `app_user`와 `app_admin_user`에는 접속과 동의어 생성만 준다. Get Started 책의 보안 권고는 애플리케이션 스키마 객체에 권한을 줄 때 최소 권한 원칙을 쓰라는 것이다. 사용자와 중간 계층에는 그 일을 하는 데 필요한 가장 적은 권한만 준다. SQL 주입을 막는 가장 효과적인 방법으로는 문자열 리터럴 대신 바인드 변수를 쓰라고 한다.

What’s New는 26ai에서 스키마 수준 시스템 권한, 개발자용 Developer 롤, 데이터베이스에 포함된 SQL Firewall을 새 기능으로 든다.

## 보안 문서가 다루는 축

Security Guide 소개는 보안 노력을 다음 영역에 두라고 한다.

- 사용자 계정과 비밀번호 프로파일, 자원 한도.
- 인증: 데이터베이스, 운영체제, 네트워크, 멀티티어, 전역 사용자, 애플리케이션 서버. Microsoft Active Directory 사용자도 데이터베이스에서 직접 인증할 수 있다. 강한 인증으로 Kerberos, RADIUS, 인증서 기반 인증을 든다.
- 권한과 롤, 권한 분석, 정의자 권한과 호출자 권한, PL/SQL 패키지의 세밀한 접근 제어.
- 애플리케이션 보안과 애플리케이션 컨텍스트.
- Transparent Sensitive Data Protection으로 민감 열을 찾아 분류하고 보호.
- 네트워크 암호화: TLS와 네이티브 네트워크 암호화. Thin JDBC 클라이언트의 보안 접속도 안내한다.
- 감사: 통합 감사 정책으로 사용자 작업, 스키마 변경, 로그온을 기록한다. Administrator’s Guide는 26ai에서 전통적 감사가 지원 종료되었고 통합 감사를 쓰라고 권한다.

26ai Security 메뉴에는 Security Guide 말고도 Database Vault, Enterprise User Security, Data Safe, Data Redaction, Transparent Data Encryption, Label Security, SQL Firewall, Real Application Security, Deep Data Security가 있다. Enterprise User Security는 Administrator’s Guide가 26ai에서 deprecated라고 적는다.

## 26ai 관리 가이드의 변경

Administrator’s Guide 시작 장은 26ai의 새 기능 목록이 너무 길어 New Features 책을 보라고 한다. deprecated로 적힌 것은 Oracle Persistent Memory Database와 Enterprise User Security다. 지원이 끝난 것으로 적힌 것에는 Data Recovery Advisor와 관련 RMAN 명령, 원래의 EXP Export 유틸리티, EM Express, 전통적 감사가 포함된다. 같은 장은 Oracle Data Pump Export(`expdp`)를 쓰라고 권한다. 뒤쪽 설명에는 이전 릴리스와의 가져오기·내보내기를 위해 원래의 IMP와 EXP도 남아 있다고 적혀 있으므로, 새 작업은 Data Pump 문서를 본다.

## 펼치지 않은 범위

- Administrator’s Guide의 프로세스·메모리 관리, 제어 파일, 리두 로그, 테이블스페이스, 데이터 파일, undo, 스케줄러, 분산 데이터베이스, 구체화 뷰.
- 비밀번호 파일 작성 절차의 단계별 명령. 시작 장이 필요하다고만 적는다.
- Security Guide의 사용자 생성 세부, 인증 구성, 권한 부여 구문, 감사 정책 작성, TLS·Kerberos·RADIUS 설정.
- Database Vault, Label Security, TDE, Data Redaction, SQL Firewall 매뉴얼 본문.
- Backup and Recovery User’s Guide, Data Guard, RAC, Multitenant Administrator’s Guide.
- 26ai Install, Patching, Upgrade 메뉴의 단계별 절차.
- Enterprise Manager를 쓰는 보안 관리 화면.
