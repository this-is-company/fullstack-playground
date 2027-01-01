# Spring Boot 문서 구성

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/index.html
- https://docs.spring.io/spring-boot/reference/index.html
- https://docs.spring.io/spring-boot/tutorial/first-application/index.html
- https://spring.io/learn

확인 시점 Spring Boot 문서의 버전 표기는 4.2.1이다. 문서 홈의 제목은 Spring Boot이다. 레퍼런스 페이지 본문은 “This section provides information on using the features and capabilities of Spring Boot.”라고만 짧게 시작하고, 실제 목차는 같은 문서의 탐색 메뉴에 있다.

## 레퍼런스 탐색 메뉴의 큰 구역

레퍼런스 페이지에서 확인한 탐색 메뉴는 학습 순서로 다음을 앞에 둔다.

- Overview, Documentation, System Requirements, Installing Spring Boot, Upgrading Spring Boot
- Tutorials, Developing Your First Spring Boot Application
- Reference 아래: Developing with Spring Boot, Core Features, Web, Data, IO, Messaging, Security, Testing

Developing with Spring Boot에는 Build Systems, Structuring Your Code, Configuration Classes, Auto-configuration, Spring Beans and Dependency Injection, `@SpringBootApplication`, Running Your Application, Developer Tools, Packaging Your Application for Production이 있다.

Core Features에는 SpringApplication, Externalized Configuration, Profiles, Logging, Internationalization, AOP, JSON, Task Execution and Scheduling, Development-time Services, 직접 만드는 자동 구성, Kotlin Support, SSL이 있다.

그 아래 메뉴에는 Packaging, Production-ready Features(Actuator), How-to Guides, Build Tool Plugins(Maven, Gradle), Spring Boot CLI, API 문서, 설정 메타데이터 명세, 부록의 자동 구성 클래스 목록이 이어진다.

## 처음 읽을 페이지

처음 Spring Boot를 실행해 보려면 레퍼런스 메뉴가 가리키는 [Developing Your First Spring Boot Application](https://docs.spring.io/spring-boot/tutorial/first-application/index.html)을 연다. 그 내용은 [03-first-boot-app.md](03-first-boot-app.md)에 정리했다.

짧은 실습 가이드는 Spring 팀이 모은 [https://spring.io/learn](https://spring.io/learn)에 있다. 이 페이지는 Messaging, REST APIs, Data Access, Security, Web 같은 분류와 예상 시간을 보여 주는 가이드 목록이며, 레퍼런스 매뉴얼 전체는 아니다.

자동 구성 클래스 부록과 Actuator REST API의 개별 페이지는 메뉴에 이름이 있으나, 이 노트에서는 본문을 펼치지 않았다.
