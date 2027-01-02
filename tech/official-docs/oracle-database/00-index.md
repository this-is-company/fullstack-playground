# Oracle Database 학습 노트

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/
- https://docs.oracle.com/en/database/oracle/oracle-database/
- https://docs.oracle.com/en/database/oracle/oracle-database/26/

이 폴더는 Oracle AI Database 26ai 공식 문서를 따라 사용법을 정리한다. 문서가 다루는 범위, 접속, 학습자가 쓰는 SQL, 스키마 객체, 그리고 개발자가 이어서 쓰는 주요 주제를 공식 예와 함께 적는다. Oracle Java는 [../oracle-java/](../oracle-java/)에, SQL Developer는 [../oracle-sql-developer/](../oracle-sql-developer/)에 있다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://docs.oracle.com/en/database/
- https://docs.oracle.com/en/database/oracle/oracle-database/
- https://docs.oracle.com/en/database/oracle/oracle-database/26/
- https://docs.oracle.com/en/database/oracle/oracle-database/23/
- https://docs.oracle.com/en/database/oracle/oracle-database/26/books.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/toc.htm
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/index.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/toc.htm
- https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/SQL-Plus-quick-start.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/index.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinw/index.html
- https://livesql.oracle.com/

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-docs.md](01-docs.md) | 문서 입구, 26ai 메뉴, 책장, 학습 입구 |
| [02-concepts.md](02-concepts.md) | 관계 모델, 수렴형 데이터베이스, 인스턴스와 멀티테넌트 |
| [03-connecting.md](03-connecting.md) | Free 설치 한도, SQL*Plus·SQL Developer·SQLcl·Live SQL(FreeSQL) 접속 |
| [04-sql-queries.md](04-sql-queries.md) | SELECT, 조건, 정렬, 조인, 함수, 집계, NULL |
| [05-dml-and-transactions.md](05-dml-and-transactions.md) | INSERT, UPDATE, DELETE, COMMIT, ROLLBACK, SAVEPOINT |
| [06-schema-objects.md](06-schema-objects.md) | 테이블, 제약, 뷰, 시퀀스, 동의어, 인덱스, 도메인, 주석 |
| [07-plsql-and-triggers.md](07-plsql-and-triggers.md) | 저장 서브프로그램, 패키지, 커서, 예외, 트리거 |
| [08-data-dictionary.md](08-data-dictionary.md) | `USER_`·`ALL_`·`DBA_` 뷰, `DUAL`, 동적 성능 뷰 |
| [09-users-security-and-admin.md](09-users-security-and-admin.md) | 사용자, 권한과 롤, 보안 입구, 관리 시작 |
| [10-json-vectors-and-ai.md](10-json-vectors-and-ai.md) | JSON, JSON Relational Duality, Vector Search, 26ai 새 기능 |
| [11-development-and-drivers.md](11-development-and-drivers.md) | JDBC, python-oracledb, 연결 풀, 샘플 애플리케이션 |
| [12-globalization.md](12-globalization.md) | 언어·영토 지원, NLS 파라미터, Unicode |

이전의 짧은 파일 `01-docs.md`, `02-concepts.md`는 위 학습 노트로 바꿨다. 공식 페이지를 통째로 옮기지는 않았다.

## 펼치지 않은 범위

학습자가 매일 쓰는 접속·SQL·스키마 객체와, 그다음에 필요한 개념·사전·보안·JSON·드라이버는 위 파일에서 사용법 중심으로 펼쳤다. 본문을 노트에 옮기지 않은 공식 자료는 다음과 같다. 각 항목의 이유는 해당 노트 끝에 다시 적었다.

- SQL Language Reference의 개별 문장 문법 도표, 함수·조건·연산자 페이지 전체. 찾아보기용 레퍼런스라 학습자가 쓰는 형태와 주소만 적었다.
- PL/SQL Language Reference의 장별 본문. Get Started 책의 입문 범위만 [07-plsql-and-triggers.md](07-plsql-and-triggers.md)에 적었다.
- Administrator’s Guide의 저장 구조·프로세스·메모리·백업 장, Backup and Recovery, RAC, Data Guard, ASM, Clusterware. 관리 시작 장만 [09-users-security-and-admin.md](09-users-security-and-admin.md)에 적었다.
- Security Guide의 Kerberos, RADIUS, TLS, Database Vault, Label Security, 감사 정책 구문. 보안이 다루는 축만 적었다.
- JSON Developer’s Guide, Vector Search User’s Guide, Graph, Spatial, Text, Machine Learning의 상세 장. 개요와 고르는 기준만 [10-json-vectors-and-ai.md](10-json-vectors-and-ai.md)에 적었다.
- JDBC·OCI·ODBC·.NET·프리컴파일러 매뉴얼 본문. 시작 단계만 [11-development-and-drivers.md](11-development-and-drivers.md)에 적었다.
- Enterprise Edition·RAC 설치 가이드, Upgrade Guide, 패치 RU 절차의 단계별 명령.
- LiveLabs 워크숍 화면, Interactive Technical Architecture Diagrams, Features and Licensing App. 라이선스 앱 주소는 확인 시점에 403을 돌려 기능별 행을 확인하지 못했다.
- Database 문서 입구에 있는 Autonomous AI Database, MySQL, Big Data, Enterprise Manager. Oracle AI Database 26ai 제품 문서가 아니다.
- NLS 파라미터 개별 페이지 전체. 그룹과 확인 방법만 [12-globalization.md](12-globalization.md)에 적었다.
- Get Started 책의 샘플 애플리케이션 패키지 전체 소스와 SQL Developer Cart 마법사 화면. 스키마·권한·배포의 절차만 적었다.
