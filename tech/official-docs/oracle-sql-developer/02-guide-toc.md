# 사용자 가이드 목차와 작은 데이터베이스 튜토리얼

확인일: 2027-01-01

공식 출처:

- https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/toc.htm
- https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/sql-developer-concepts-usage.html
- https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/sql-developer-tutorial.html
- https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/changes-this-release.html

[목차](https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/toc.htm)의 큰 장은 다음과 같다.

1. Changes in Release 26.2 for Oracle SQL Developer User's Guide
2. SQL Developer Concepts and Usage
3. SQL Developer: Migrating Third-Party Databases
4. SQL Developer: Oracle REST Data Services Support
5. SQL Developer Tutorial: Creating Objects for a Small Database
6. SQL Developer Dialog Boxes and Wizards

[2장](https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/sql-developer-concepts-usage.html)은 SQL Developer를 SQL*Plus의 그래픽 버전으로 소개한다. 객체를 찾아보고 만들고 고치고 삭제하고, SQL 문과 스크립트를 실행하고, PL/SQL을 편집하고 디버그하고, 데이터를 조작하고 내보내고, 보고서를 보고 만들 수 있다고 한다. 대상 Oracle Database 스키마에는 표준 인증으로 연결한다. MySQL과 Microsoft SQL Server, Sybase Adaptive Server, IBM DB2 같은 일부 서드파티 데이터베이스에도 연결해 메타데이터와 데이터를 볼 수 있다고 한다. 같은 장은 사용자 인터페이스, 데이터베이스 객체, 연결, 데이터 수정, 함수와 프로시저 실행과 디버그, SQL Worksheet, 스니펫, 객체 찾기, 버전 관리, DBA 기능, 작업 일정, Cart, 공간 데이터, Change Manager, Kafka에 대한 Oracle SQL 접근, 보고서, 환경 설정을 이어서 다룬다.

[5장 튜토리얼](https://docs.oracle.com/en/database/oracle/sql-developer/26.2/rptug/sql-developer-tutorial.html)은 단순화한 도서관 데이터베이스의 객체를 만든다. 단계는 BOOKS, PATRONS, TRANSACTIONS 테이블 만들기, 시퀀스 만들기, 데이터 넣기, 뷰 만들기, PL/SQL 프로시저 만들기, 선택적으로 프로시저 디버그와 SQL Worksheet 쿼리다. 문서는 이 테이블이 실제 도서관에는 부족하다고 적는다. 예를 들어 책은 한 권만 둘 수 있다. 다른 튜토리얼은 Help의 Start Page에 있다고 안내한다.

대화 상자 장과 마이그레이션 장의 절차는 이 노트에서 펼치지 않았다.
