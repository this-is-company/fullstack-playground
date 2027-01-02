# Spring 학습 노트

확인일: 2027-01-02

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
- https://docs.spring.io/spring-boot/installing.html
- https://docs.spring.io/spring-boot/upgrading.html
- https://docs.spring.io/spring-boot/reference/actuator/index.html
- https://docs.spring.io/spring-framework/reference/core.html
- https://docs.spring.io/spring-framework/reference/testing.html
- https://docs.spring.io/spring-framework/reference/data-access.html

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
| [09-install-cli-upgrade.md](09-install-cli-upgrade.md) | 설치, CLI, 업그레이드 |
| [10-spring-application.md](10-spring-application.md) | `SpringApplication`의 시작, 배너, 가용성 |
| [11-external-config-advanced.md](11-external-config-advanced.md) | JSON 설정, 가져오기, 생성자 바인딩, 프로퍼티 부록 |
| [12-logging.md](12-logging.md) | 로그 형식, 수준, 파일, 구조화 로깅 |
| [13-devtools-and-dev-services.md](13-devtools-and-dev-services.md) | Devtools, Docker Compose, 개발용 Testcontainers |
| [14-i18n-aop-json.md](14-i18n-aop-json.md) | 메시지, AOP 자동 구성, JSON 매퍼 |
| [15-tasks-kotlin-ssl.md](15-tasks-kotlin-ssl.md) | 작업 실행, Kotlin, SSL 번들 |
| [16-custom-auto-configuration.md](16-custom-auto-configuration.md) | 직접 만드는 자동 구성과 스타터 |
| [17-web-advanced.md](17-web-advanced.md) | 서블릿 세부, WebFlux, 종료, 세션, GraphQL, HATEOAS |
| [18-data-advanced.md](18-data-advanced.md) | jOOQ, R2DBC, 나머지 NoSQL, 데이터 how-to |
| [19-io-messaging-security.md](19-io-messaging-security.md) | 캐시, 메일, 배치, 메시징, OAuth2, SAML2 |
| [20-actuator.md](20-actuator.md) | Actuator 엔드포인트와 REST API |
| [21-testing-advanced.md](21-testing-advanced.md) | 나머지 슬라이스, 테스트 유틸리티, Testcontainers |
| [22-packaging-build-howto.md](22-packaging-build-howto.md) | 네이티브, 컨테이너, 플러그인, 명세, How-to |
| [23-framework-beans-and-core.md](23-framework-beans-and-core.md) | 빈 스코프, SpEL, AOP, 검증, Framework 부록 |
| [24-framework-testing-and-data.md](24-framework-testing-and-data.md) | Framework 테스트, 트랜잭션, JDBC, ORM |
| [25-framework-web-and-integration.md](25-framework-web-and-integration.md) | MVC 나머지, WebFlux, 통합, Kotlin |

## 문서 입구

- Spring Boot 문서 홈: [https://docs.spring.io/spring-boot/index.html](https://docs.spring.io/spring-boot/index.html)
- Spring Boot 레퍼런스: [https://docs.spring.io/spring-boot/reference/index.html](https://docs.spring.io/spring-boot/reference/index.html)
- 첫 Boot 애플리케이션: [https://docs.spring.io/spring-boot/tutorial/first-application/index.html](https://docs.spring.io/spring-boot/tutorial/first-application/index.html)
- Spring Framework 레퍼런스: [https://docs.spring.io/spring-framework/reference/index.html](https://docs.spring.io/spring-framework/reference/index.html)

Boot 레퍼런스 페이지 본문은 기능과 사용법을 다룬다고만 짧게 시작하고, 실제 목차는 같은 문서의 탐색 메뉴에 있다. Framework 레퍼런스 홈은 Overview, Core, Testing, Data Access, Web Servlet, Web Reactive, Integration, Languages, Appendix, Wiki로 나뉜다.

## 펼치지 않은 범위

앞선 노트가 목차만 적었던 Boot·Framework 페이지는 위 파일에서 사용법 중심으로 펼쳤다. 공식 페이지를 통째로 옮기지는 않았다. 아직도 본문을 노트에 옮기지 않은 공식 자료는 다음과 같다. 각 항목의 이유는 해당 노트 끝에 다시 적었다.

- 공통 애플리케이션 프로퍼티 부록, deprecated 프로퍼티 부록, 의존성 버전 부록, 자동 구성 클래스 부록의 개별 행. 찾아보기용 목록이라 그룹과 주소만 적었다.
- Actuator REST API 각 페이지의 응답 필드 표. 호출 방법과 용도는 [20-actuator.md](20-actuator.md)에 적었다.
- How-to의 질문별 예 전체, Maven·Gradle 플러그인 파라미터 표와 API Javadoc
- Framework SpEL 언어 레퍼런스의 문법별 하위 페이지, MVC·WebFlux 핸들러 인자 하위 페이지의 나머지 시그니처
- Spring Boot·Spring Framework 위키의 이전 가이드와 What’s New 본문. 레퍼런스가 위키로 안내한다.
- Spring Security, Spring Data, Spring Cloud의 개별 프로젝트 문서. 이 폴더의 출처는 Spring Boot와 Spring Framework 공식 문서다. Boot 장은 해당 자동 구성을 다루고, 프로젝트 레퍼런스 본문은 열지 않았다.
- start.spring.io 사용자 가이드, Spring Modulith 문서. Boot 페이지가 주소를 안내하지만 Boot·Framework 레퍼런스가 아니다.

이전의 짧은 파일 `01-framework.md`, `02-boot-docs.md`, `03-first-boot-app.md`는 학습 노트로 바뀌어 있다.
