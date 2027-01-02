# Oracle Database 문서가 다루는 범위

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/database/
- https://docs.oracle.com/en/database/oracle/oracle-database/
- https://docs.oracle.com/en/database/oracle/oracle-database/26/
- https://docs.oracle.com/en/database/oracle/oracle-database/23/
- https://docs.oracle.com/en/database/oracle/oracle-database/26/books.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/administration.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/development.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/ai.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/install.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/patching.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/upgrade.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/licensing.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/reference.html
- https://docs.oracle.com/en/error-help/db/index.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/intro_about.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/this-document.html
- https://livesql.oracle.com/

## 문서 입구

[https://docs.oracle.com/en/database/](https://docs.oracle.com/en/database/)는 Oracle Database 계열 문서의 입구다. Oracle AI Database, Autonomous AI Database, 관련 제품, 클라우드 서비스, 데이터 통합, MySQL 등 다른 데이터베이스, Big Data, Enterprise Manager의 문서 입구를 안내한다.

제품 문서 입구는 [https://docs.oracle.com/en/database/oracle/oracle-database/](https://docs.oracle.com/en/database/oracle/oracle-database/)이다. 현재 릴리스는 Oracle AI Database 26ai이며, 26ai를 AI, 마이크로서비스, 그래프, 문서, 공간, 관계형 애플리케이션 개발을 위한 수렴형 데이터베이스로 소개한다. 온프레미스, Exadata, OCI, Azure·Google Cloud·AWS의 Oracle Database, Always Free Autonomous Database, Free 에디션을 안내한다. 같은 페이지에 21c, 19c와 그 이전 릴리스 문서도 남아 있다.

이전 주소 [https://docs.oracle.com/en/database/oracle/oracle-database/23/](https://docs.oracle.com/en/database/oracle/oracle-database/23/)는 확인 시점에 26ai Get Started 페이지와 같은 내용을 보여 준다.

## 26ai 문서 메뉴

26ai 문서의 왼쪽 메뉴는 다음이다.

| 메뉴 | 주소 | 문서가 모으는 것 |
| --- | --- | --- |
| Get Started | [26/](https://docs.oracle.com/en/database/oracle/oracle-database/26/) | What’s New, Concepts, 라이선스 앱, 동작 변경, 아키텍처 그림, Quickstart, Live SQL, 릴리스 노트, 개발 입구, LiveLabs, Free |
| Administration | [administration.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/administration.html) | Administrator’s Guide, Concepts, Database Reference, 백업과 복구, Data Guard, Multitenant, RAC, 성능, 유틸리티, 파티셔닝 |
| Development | [development.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/development.html) | Get Started with Database Development, SQL·PL/SQL, 샘플 스키마, JDBC, JSON, Graph, Spatial, 드라이버 |
| AI, ML, and Analytics | [ai.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/ai.html) | Vector Search, Select AI, Machine Learning, Graph Analytics, AI Enablement |
| Error Help | [error-help/db](https://docs.oracle.com/en/error-help/db/index.html) | 데이터베이스 오류 메시지 도움말 |
| Install | [install.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/install.html) | Free·Enterprise·Client·Instant Client·RAC 설치, 릴리스 노트 |
| Patching | [patching.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/patching.html) | 분기 Release Update, 패치 권장 절차 |
| Upgrade | [upgrade.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/upgrade.html) | Upgrade Guide, AutoUpgrade |
| Licensing | [licensing.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/licensing.html) | 라이선스 사용자 매뉴얼, Features and Licensing |
| Security | [security.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/security.html) | Security Guide, TDE, Data Redaction, Database Vault, SQL Firewall |
| Reference | [reference.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/reference.html) | Concepts, Database Reference |
| Books | [books.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/books.html) | 26ai 책장 전체와 ZIP 다운로드 |

Get Started 페이지는 개발자가 먼저 열 주소로 다음을 모은다.

- What’s New: [nfcoa](https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/intro_about.html). 26ai를 다음 장기 지원 릴리스로 적고, AI와 개발 생산성에 초점을 둔 새 기능을 소개한다.
- Database Concepts: [cncpt](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/index.html). 아키텍처와 관리자·개발자가 알아야 할 필수 주제를 다룬다. 표지는 Release 26, November 2026이다.
- Live SQL: [https://livesql.oracle.com/](https://livesql.oracle.com/). Get Started 페이지는 이 주소를 Run SQL with Oracle Live SQL로 안내한다. 확인 시점에 같은 주소는 Oracle FreeSQL 변경 기록을 보여 준다. 변경 기록 Version 26.12.0, November 25, 2026은 Oracle AI Database 26ai를 버전 26.4로 올렸다고 적는다. Version 26.7.0은 기존 23ai 데이터베이스를 26ai로 옮겼다고 적는다.
- Free 설치 가이드: Linux는 [xeinl](https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinl/index.html), Windows는 [xeinw](https://docs.oracle.com/en/database/oracle/oracle-database/26/xeinw/index.html)이다. Install 메뉴의 Windows Free 안내 문구에는 Release 23이 보이지만, Windows 가이드 제목은 26ai다.
- Quickstart: Get Started 페이지가 LiveLabs 워크숍으로 연결한다.
- Features and Licensing App: Get Started 페이지가 [https://apex.oracle.com/database-features/](https://apex.oracle.com/database-features/)로 연결한다. 확인 시점에는 이 주소가 403을 돌려 앱 본문은 보지 못했다.
- Behavior Changes: 업그레이드 가이드의 해당 절로 연결된다.

개발 입구로 Get Started 페이지가 직접 안내하는 항목은 JSON Relational Duality, Application Usage Domains and Annotations, Sagas, JavaScript Stored Procedures, SQL Property Graphs, Machine Learning, python-oracledb, node-oracledb, ODPI-C다.

## 학습자가 먼저 여는 책

학습 순서는 Get Started with Database Development가 가장 가깝다. 이 책은 애플리케이션 개발자를 위한 문서 세트의 입구라고 밝히며, 기본 개념, SQL과 PL/SQL의 기본 기능, 다른 책으로의 참조, 간단한 애플리케이션의 개발과 배포를 다룬다. 목차는 [tdddg/toc.htm](https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/toc.htm)에 있다.

| 책 | 입구 | 이 노트에서 쓰는 범위 |
| --- | --- | --- |
| Get Started with Database Development | [tdddg](https://docs.oracle.com/en/database/oracle/oracle-database/26/tdddg/) | 접속, 조회, DML, 스키마 객체, PL/SQL 입문, 샘플 앱 |
| Database Concepts | [cncpt](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/index.html) | 도입, 스키마 객체, SQL, 트랜잭션, 아키텍처, AI |
| SQL Language Reference | [sqlrf](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/) | SQL 도구, NULL, 조인, 집계. 문장별 레퍼런스는 주소만 |
| SQL*Plus User’s Guide | [sqpug](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/) | 시작, 접속, CONNECT |
| Sample Schemas | [comsc](https://docs.oracle.com/en/database/oracle/oracle-database/26/comsc/) | HR을 비롯한 샘플 스키마 |
| Administrator’s Guide | [admin](https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/) | 관리 시작, 사용자와 권한 |
| Security Guide | [dbseg](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/) | 보안이 다루는 축 |
| JSON Developer’s Guide | [adjsn](https://docs.oracle.com/en/database/oracle/oracle-database/26/adjsn/) | JSON 저장 방식을 고르는 기준 |
| JSON-Relational Duality | [jsnvu](https://docs.oracle.com/en/database/oracle/oracle-database/26/jsnvu/) | 같은 데이터를 테이블과 문서로 보는 개요 |
| Vector Search User’s Guide | [vecse](https://docs.oracle.com/en/database/oracle/oracle-database/26/vecse/) | VECTOR 타입과 유사도 검색 개요 |

책장은 HTML로 볼 수 있고, ZIP으로 26ai 책 전체를 받을 수 있다고 적는다. 제품 문서 입구의 26ai 책장 다운로드 표시는 확인 시점에 27-Mar-2026이다. 주간 확인 때는 제품 입구와 [books.html](https://docs.oracle.com/en/database/oracle/oracle-database/26/books.html)을 다시 연다. Linux Free 설치 가이드 표지는 October 2026이고, Windows Free 설치 가이드 표지는 26ai for Microsoft Windows, February 2026이다.

## 이 폴더의 공부 순서

1. 문서 범위는 이 노트.
2. 제품이 무엇인지 [02-concepts.md](02-concepts.md).
3. 설치 없이 Live SQL, 또는 Free를 설치한 뒤 [03-connecting.md](03-connecting.md)로 접속.
4. HR 샘플로 [04-sql-queries.md](04-sql-queries.md), [05-dml-and-transactions.md](05-dml-and-transactions.md), [06-schema-objects.md](06-schema-objects.md).
5. 이어서 PL/SQL, 데이터 사전, 사용자·보안, JSON·벡터, 드라이버, 세계화.

SQL Developer 화면의 상세 조작은 [../oracle-sql-developer/](../oracle-sql-developer/)에 따로 있다. 이 폴더는 데이터베이스 문서가 SQL Developer를 접속·탐색 도구로 쓰는 범위만 적는다.

## 펼치지 않은 범위

- 21c, 19c와 그 이전 릴리스 문서. 제품 입구에 목록만 있고, 현재 학습 대상은 26ai다.
- Autonomous AI Database, MySQL, Big Data, Enterprise Manager 문서.
- Error Help의 메시지별 페이지.
- LiveLabs 워크숍 본문, Quickstart 실습 화면, 아키텍처 다이어그램.
- Features and Licensing App의 기능별 행. 확인 시점에 앱 주소가 403을 돌려 본문을 확인하지 못했다.
- 책장에 있는 Gateway, OLAP, Precompiler, Spatial 개별 매뉴얼 본문.
- Upgrade Guide, 패치 정책 문서의 절차.
- What’s New의 기능별 상세 페이지. 하이라이트만 [10-json-vectors-and-ai.md](10-json-vectors-and-ai.md)에 적었다.
