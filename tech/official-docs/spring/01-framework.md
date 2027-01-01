# Spring Framework 문서

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-framework/reference/index.html
- https://docs.spring.io/spring-framework/reference/overview.html
- https://spring.io/projects
- https://start.spring.io

## 레퍼런스 목차

Framework 레퍼런스 홈은 문서를 다음 구역으로 나눈다.

| 구역 | 문서가 적는 범위 |
| --- | --- |
| Overview | 역사, 설계 철학, 피드백, 시작하기 |
| Core | IoC 컨테이너, 이벤트, 리소스, i18n, 검증, 데이터 바인딩, 타입 변환, SpEL, AOP, AOT |
| Testing | Mock 객체, TestContext, Spring MVC Test, WebTestClient |
| Data Access | 트랜잭션, DAO, JDBC, R2DBC, O/R 매핑, XML 마샬링 |
| Web Servlet | Spring MVC, WebSocket, SockJS, STOMP |
| Web Reactive | Spring WebFlux, WebClient, WebSocket, RSocket |
| Integration | REST 클라이언트, JMS, JCA, JMX, 이메일, 작업, 스케줄링, 캐싱, 관측 |
| Languages | Kotlin, Groovy, 동적 언어 |
| Appendix | Spring properties |
| Wiki | What's New, 업그레이드 노트, 지원 버전 |

## “Spring”이 가리키는 것

개요는 “Spring”이 맥락에 따라 Spring Framework 자체일 수도 있고, 그 위에 쌓인 프로젝트 가족 전체일 수도 있다고 한다. 이 레퍼런스는 기반인 Spring Framework에 초점을 둔다. Framework는 모듈로 나뉘며, 애플리케이션은 필요한 모듈을 고른다. 중심은 설정 모델과 의존성 주입을 포함한 코어 컨테이너다. 그 위에 메시징, 트랜잭션 데이터와 영속성, 웹을 받치고, 서블릿 기반 Spring MVC와 반응형 Spring WebFlux를 함께 제공한다.

Spring Framework 6.0부터는 Java 17 이상이 필요하다고 개요가 적는다. 확인 시점 프로젝트 목록에는 Spring Framework 7.1.1이 표시되었다. 개요 페이지의 6.0 설명은 그 페이지가 직접 적은 역사 설명이다.

## 설계 원칙

개요가 적는 원칙은 다음과 같다.

- 모든 수준에서 선택을 준다. 예를 들어 코드를 바꾸지 않고 설정으로 영속성 제공자를 바꿀 수 있다.
- 다양한 관점을 수용한다. 일을 처리하는 방식을 하나로 못 박지 않는다.
- 강한 하위 호환을 유지한다.
- API 설계를 중요하게 본다.
- 코드 품질의 기준을 높게 둔다. 의미 있는 javadoc과 패키지 사이 순환 의존이 없는 구조를 강조한다.

## 시작하기

개요는 Spring을 처음 시작하면 Spring Boot 기반 애플리케이션을 만들어 Framework를 쓰기 시작하라고 권한다. Boot는 Framework 위에 있고, 설정보다 관례를 앞세우며, 가능한 빨리 실행되게 설계되었다고 한다. [start.spring.io](https://start.spring.io)로 기본 프로젝트를 만들거나 Getting Started 가이드를 따르라고 한다. 이 start.spring.io 주소는 Framework 개요와 Boot 튜토리얼이 직접 안내한 주소다.

코어 컨테이너, MVC, WebFlux의 상세 장은 목차만 보고 본문을 펼치지 않았다.
