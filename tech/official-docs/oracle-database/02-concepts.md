# Database Concepts 도입

확인일: 2027-01-01

공식 출처:

- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/index.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/introduction-to-oracle-database.html

Database Concepts 표지는 Release 26, November 2026으로 표기되어 있다. 도입 장은 정보 시스템, 스키마 객체, 데이터 접근, 트랜잭션 관리, 아키텍처를 예고한다.

데이터베이스는 하나의 단위로 다루는, 관련된 정보의 조직된 모음이다. DBMS는 데이터의 저장, 조직, 검색을 제어하는 소프트웨어이며, 보통 커널 코드, 데이터 딕셔너리, 질의 언어를 갖는다.

관계 모델에는 구조, 연산, 무결성 규칙이 있다. 테이블은 행과 열로 관계를 나타낸다. RDBMS는 애플리케이션이 무엇을 요구하는 논리 연산과, 데이터베이스가 어떻게 수행하는 물리 연산을 구분한다. Oracle AI Database는 핵심이 RDBMS이며 객체-관계 모델로 확장되었다고 문서가 설명한다.

Oracle AI Database는 하나의 엔진에서 관계형 데이터와 JSON, 그래프, 공간 데이터, 텍스트, 벡터를 다루는 수렴형 데이터베이스다. 이 기능들은 트랜잭션, 보안, 백업과 복구, 고가용성, 감사, 질의 최적화를 공유한다. 예를 들어 고객 데이터는 테이블에, 유연한 속성은 JSON에, 의미 검색용 임베딩은 벡터에 두고 SQL로 한 질의에서 결합할 수 있다고 문서가 설명한다.

도입 장 이후의 Schema Objects와 아키텍처 상세는 이 노트에서 펼치지 않았다.
