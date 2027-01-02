# Spring 학습 노트

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/index.html
- https://docs.spring.io/spring-boot/reference/index.html
- https://docs.spring.io/spring-framework/reference/index.html

Spring에는 하나의 통합 매뉴얼 홈이 없고, 프로젝트별 문서가 있다. 이 폴더는 Spring Boot 문서와, Boot 사용자가 필요로 하는 Spring Framework 레퍼런스를 따라 사용법을 정리한다. 확인 시점 문서 버전은 Spring Boot 4.2.1, Spring Framework 7.1.1이다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://docs.spring.io/spring-boot/index.html
- https://docs.spring.io/spring-boot/reference/index.html
- https://docs.spring.io/spring-boot/tutorial/first-application/index.html
- https://docs.spring.io/spring-framework/reference/index.html
- https://docs.spring.io/spring-framework/reference/overview.html

## 이 폴더의 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-boot-and-first-application.md](01-boot-and-first-application.md) | Boot가 하는 일, 요구 사항, 첫 웹 애플리케이션 시작 |
| [02-structure-starters-properties.md](02-structure-starters-properties.md) | 코드 구조, 스타터, `application.properties`와 YAML, 프로파일 |
| [03-dependency-injection-and-configuration.md](03-dependency-injection-and-configuration.md) | 설정 클래스, 자동 구성, 생성자 주입, `@SpringBootApplication` |
| [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md) | 컨트롤러, 요청 매핑, 검증, 오류 처리 |
| [05-data-access.md](05-data-access.md) | Boot 문서가 다루는 SQL 데이터 접근과 NoSQL 입구 |
| [06-testing.md](06-testing.md) | `@SpringBootTest`, MockMvc, 슬라이스 테스트, Testcontainers |
| [07-packaging-and-running.md](07-packaging-and-running.md) | 로컬 실행, 실행 가능 jar, war 배포 |
| [08-framework-ioc-beans-mvc.md](08-framework-ioc-beans-mvc.md) | Boot가 쓰는 IoC, 빈, Spring MVC |

## 문서 입구

- Spring Boot 문서 홈: [https://docs.spring.io/spring-boot/index.html](https://docs.spring.io/spring-boot/index.html)
- Spring Boot 레퍼런스: [https://docs.spring.io/spring-boot/reference/index.html](https://docs.spring.io/spring-boot/reference/index.html)
- 첫 Boot 애플리케이션: [https://docs.spring.io/spring-boot/tutorial/first-application/index.html](https://docs.spring.io/spring-boot/tutorial/first-application/index.html)
- Spring Framework 레퍼런스: [https://docs.spring.io/spring-framework/reference/index.html](https://docs.spring.io/spring-framework/reference/index.html)

Boot 레퍼런스 페이지 본문은 기능과 사용법을 다룬다고만 짧게 시작하고, 실제 목차는 같은 문서의 탐색 메뉴에 있다. Framework 레퍼런스 홈은 Overview, Core, Testing, Data Access, Web Servlet, Web Reactive, Integration, Languages, Appendix, Wiki로 나뉜다.

## 펼치지 않은 범위

요청한 주제라도 공식 절이 너무 크면 공식 목차를 따르고, 각 노트 끝에 펼치지 않은 공식 페이지를 적었다. 폴더 전체에서 본문을 펼치지 않은 큰 구역은 다음과 같다.

- Boot: Installing의 CLI 세부, Upgrading, Developer Tools, Logging, Internationalization, AOP, JSON, Task Execution and Scheduling, Development-time Services, 직접 만드는 자동 구성, Kotlin Support, SSL
- Boot Web: Reactive Web Applications, Graceful Shutdown, Spring Security, Spring Session, GraphQL, HATEOAS
- Boot Data: SQL 페이지의 jOOQ·R2DBC·Envers와, NoSQL 페이지의 Neo4j·Elasticsearch·Cassandra·Couchbase·LDAP 본문
- Boot: IO의 캐싱·배치·메일·REST 클라이언트, Messaging, Security, Actuator, How-to Guides 전체, CLI, 설정 메타데이터 명세, 자동 구성 클래스 부록
- Boot Packaging: GraalVM Native Images, AOT, 컨테이너 이미지
- Framework: Testing, Data Access 상세, WebFlux, WebSocket, Integration, Languages
- Spring Security, Spring Data, Spring Cloud의 개별 프로젝트 문서

이전의 짧은 파일 `01-framework.md`, `02-boot-docs.md`, `03-first-boot-app.md`는 위 학습 노트로 바꿨다.
