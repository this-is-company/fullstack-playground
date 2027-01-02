# Boot가 쓰는 Spring Framework 핵심: IoC, 빈, MVC

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-framework/reference/index.html
- https://docs.spring.io/spring-framework/reference/overview.html
- https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
- https://docs.spring.io/spring-framework/reference/core/beans/basics.html
- https://docs.spring.io/spring-framework/reference/core/beans/definition.html
- https://docs.spring.io/spring-framework/reference/core/beans/java/basic-concepts.html
- https://docs.spring.io/spring-framework/reference/web/webmvc.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html

Boot 애플리케이션의 설정, 빈, 웹 요청 처리는 Framework가 제공한다. Boot 쪽 사용법은 앞의 노트에 있고, 이 노트는 Boot 사용자가 알아야 할 Framework 개념과 동작을 정리한다. 확인 시점 Framework 레퍼런스의 문서 버전 표기는 7.1.1이다.

## Framework가 무엇인가

개요는 Spring이 Java 엔터프라이즈 애플리케이션을 만들기 쉽게 한다고 설명한다. JVM의 대안으로 Groovy와 Kotlin을 지원하고, 애플리케이션 필요에 따라 여러 아키텍처를 만들 수 있다. Spring Framework 6.0부터 Spring은 Java 17 이상을 요구한다고 개요가 적는다. 확인 시점 Boot 시스템 요구 사항 페이지는 Spring Framework 7.1.1 이상을 요구한다.

“Spring”은 맥락에 따라 Framework 자체일 수도 있고, 그 위에 쌓인 프로젝트 가족 전체일 수도 있다. 이 레퍼런스는 기반인 Spring Framework에 초점을 둔다. Framework는 모듈로 나뉘며, 애플리케이션은 필요한 모듈을 고른다. 중심은 설정 모델과 의존성 주입을 포함한 코어 컨테이너다. 그 위에 메시징, 트랜잭션 데이터와 영속성, 웹을 받치고, 서블릿 기반 Spring MVC와 반응형 Spring WebFlux를 함께 제공한다.

Framework jar는 모듈 경로에도 올릴 수 있다. `Automatic-Module-Name` 매니페스트 항목이 jar 이름과 독립된 모듈 이름, 예를 들어 `spring.core`, `spring.context`를 정의한다. jar 이름은 `spring-core`, `spring-context`처럼 `-`를 쓴다. 클래스패스에서도 동작한다.

오늘날에는 Boot의 도움으로 서블릿 컨테이너를 임베드한 애플리케이션을 만들고, 컨테이너를 바꾸기도 쉽다고 개요가 적는다. Spring Framework 5부터 WebFlux 애플리케이션은 서블릿 API를 직접 쓰지 않고 Netty처럼 서블릿 컨테이너가 아닌 서버에서도 실행될 수 있다.

개요가 적는 설계 원칙은 다음과 같다.

- 모든 수준에서 선택을 준다. 코드를 바꾸지 않고 설정으로 영속성 제공자를 바꿀 수 있다.
- 다양한 관점을 수용한다. 일을 처리하는 방식을 하나로 못 박지 않는다.
- 강한 하위 호환을 유지한다.
- API 설계를 중요하게 본다.
- 코드 품질의 기준을 높게 둔다.

처음 시작할 때는 Boot 기반 애플리케이션을 만들어 Framework를 쓰기 시작하라고 개요가 권한다.

레퍼런스 홈은 문서를 Overview, Core, Testing, Data Access, Web Servlet, Web Reactive, Integration, Languages, Appendix, Wiki로 나눈다. 이 노트는 그중 Boot 사용에 직접 필요한 IoC 컨테이너와 Spring MVC를 다룬다.

## IoC 컨테이너와 빈

이 장은 제어의 역전(IoC) 원칙의 Spring Framework 구현을 다룬다. 의존성 주입(DI)은 IoC의 특수한 형태다. 객체는 생성자 인자, 팩터리 메서드 인자, 또는 생성 후 설정되는 프로퍼티로만 의존성을 정의한다. IoC 컨테이너는 빈을 만들 때 그 의존성을 넣는다. 빈이 직접 클래스를 생성하거나 Service Locator로 의존성의 생성과 위치를 제어하는 것과 반대다.

`org.springframework.beans`와 `org.springframework.context` 패키지가 IoC 컨테이너의 기반이다. `BeanFactory`는 어떤 타입의 객체든 관리할 수 있는 설정 메커니즘을 제공한다. `ApplicationContext`는 `BeanFactory`의 하위 인터페이스이며 다음을 더한다.

- Spring AOP 기능과의 쉬운 통합
- 국제화에 쓰는 메시지 리소스 처리
- 이벤트 발행
- 웹 애플리케이션용 `WebApplicationContext` 같은 애플리케이션 계층 컨텍스트

`BeanFactory`는 설정 프레임워크와 기본 기능을 제공하고, `ApplicationContext`는 더 엔터프라이즈에 가까운 기능을 더한다. `ApplicationContext`는 `BeanFactory`의 완전한 상위 집합이며, 이 장의 설명은 `ApplicationContext`를 기준으로 한다.

Spring에서 애플리케이션의 뼈대를 이루고 Spring IoC 컨테이너가 관리하는 객체를 빈이라고 한다. 빈은 Spring IoC 컨테이너가 만들고, 조립하고, 관리하는 객체다. 그 밖의 점에서는 애플리케이션의 다른 객체와 같다. 빈과 빈 사이의 의존은 컨테이너가 쓰는 설정 메타데이터에 반영된다.

## 컨테이너 개요

`ApplicationContext`는 Spring IoC 컨테이너를 나타내며, 빈을 만들고, 구성하고, 조립한다. 컨테이너는 설정 메타데이터를 읽어 어떤 컴포넌트를 다룰지 지시받는다. 설정 메타데이터는 애너테이션이 붙은 컴포넌트 클래스, 팩터리 메서드가 있는 설정 클래스, 외부 XML 파일, Groovy 스크립트로 표현할 수 있다.

독립 실행 애플리케이션에서는 `AnnotationConfigApplicationContext`나 `ClassPathXmlApplicationContext`를 만드는 일이 흔하다. 대부분의 시나리오에서는 사용자가 컨테이너를 직접 만들 필요가 없다. Spring Boot 시나리오에서는 공통 설정 관례에 따라 애플리케이션 컨텍스트가 암시적으로 부트스트랩된다.

애플리케이션 클래스와 설정 메타데이터를 합치면, `ApplicationContext`가 만들어지고 초기화된 뒤 완전히 구성되고 실행 가능한 시스템이 된다.

설정 메타데이터는 개발자가 컨테이너에게 컴포넌트를 어떻게 만들고 조립할지 알려 주는 것이다. 컨테이너는 그 메타데이터가 어떤 형식으로 쓰였는지와 분리되어 있다. 요즘은 많은 개발자가 Java 기반 설정을 고른다.

- 애너테이션 기반 설정: 애플리케이션 컴포넌트 클래스의 애너테이션으로 빈을 정의한다.
- Java 기반 설정: 애플리케이션 클래스 바깥의 Java 설정 클래스로 빈을 정의한다. `@Configuration`, `@Bean`, `@Import`, `@DependsOn`을 쓴다.

Spring 설정은 컨테이너가 관리해야 할 빈 정의를 적어도 하나, 보통 여러 개 포함한다. Java 설정은 보통 `@Configuration` 클래스 안의 `@Bean` 메서드를 쓰며, 각 메서드가 빈 정의 하나에 해당한다. 빈 정의는 서비스 계층 객체, 저장소나 DAO 같은 영속성 객체, 웹 컨트롤러 같은 표현 객체, JPA `EntityManagerFactory` 같은 인프라 객체에 대응한다. 세밀한 도메인 객체는 보통 컨테이너에 구성하지 않는다. 도메인 객체를 만들고 로드하는 일은 저장소와 비즈니스 로직의 책임인 경우가 많다.

XML 설정은 최상위 `<beans/>` 안의 `<bean/>` 요소로 빈을 구성한다. `id`는 빈 정의를 식별하고, `class`는 정규화된 클래스 이름이다. Boot는 Java 기반 설정을 선호하므로, XML 예는 Framework가 설정을 어떻게 표현하는지 보여 주는 수준으로만 둔다.

컨테이너를 쓰는 가장 단순한 방법은 `ApplicationContext`에서 빈을 꺼내는 것이다. `T getBean(String name, Class<T> requiredType)`로 빈 인스턴스를 가져올 수 있다. Boot 애플리케이션에서는 보통 애플리케이션 코드가 `getBean`을 직접 호출하기보다, 생성자 주입으로 필요한 빈을 받는다. 주입 사용법은 [03-dependency-injection-and-configuration.md](03-dependency-injection-and-configuration.md)에 있다.

## 빈 정의

Spring IoC 컨테이너는 하나 이상의 빈을 관리한다. 빈은 컨테이너에 준 설정 메타데이터로 만들어진다. 컨테이너 안에서 빈 정의는 `BeanDefinition` 객체로 표현되며, 다음 메타데이터를 담는다.

- 패키지를 포함한 클래스 이름. 보통 빈의 실제 구현 클래스
- 스코프, 생명주기 콜백처럼 컨테이너 안에서의 빈 동작
- 빈이 일하는 데 필요한 다른 빈에 대한 참조. 협력자 또는 의존성이라고도 한다
- 새로 만든 객체에 설정할 값. 예를 들어 커넥션 풀의 크기 제한이나 연결 수

`@Bean`과 `@Configuration`의 사용은 의존성 주입 노트에 정리했다. `@Configuration` 클래스의 `@Bean` 메서드끼리 호출하면 컨테이너가 기존 빈을 재사용하도록 연결하고, lite 모드에서는 직접 호출이 매번 새 인스턴스를 만든다는 점이 Boot 설정 클래스를 읽을 때 중요하다.

## Spring MVC

Spring Web MVC는 서블릿 API 위에 만든 원래의 웹 프레임워크이며, Spring Framework에 처음부터 포함되어 있다. 공식 이름은 소스 모듈 `spring-webmvc`에서 왔고, 흔히 Spring MVC라고 부른다. Spring Framework 5.0은 반응형 스택 웹 프레임워크 Spring WebFlux를 도입했다. 이 노트는 Spring MVC를 다룬다.

Boot 문서는 Spring MVC를 풍부한 모델-뷰-컨트롤러 웹 프레임워크로 소개하고, `@Controller`와 `@RestController`, `@RequestMapping`으로 요청을 처리한다고 설명한다. 상세 정보는 Framework 레퍼런스에 있다고 Boot 문서가 가리킨다. 컨트롤러, 매핑, 검증, 오류 처리의 사용법은 [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md)에 있다.

### DispatcherServlet

Spring MVC는 프론트 컨트롤러 패턴으로 설계되었다. 중심 서블릿인 `DispatcherServlet`이 요청 처리의 공유 알고리즘을 제공하고, 실제 일은 구성 가능한 위임 컴포넌트가 한다. 이 모델은 유연하고 여러 작업 흐름을 지원한다.

`DispatcherServlet`은 다른 서블릿과 같이 서블릿 명세에 따라 선언하고 매핑해야 한다. Java 설정이나 `web.xml`을 쓴다. `DispatcherServlet`은 Spring 설정으로 요청 매핑, 뷰 해석, 예외 처리 등에 필요한 위임 컴포넌트를 찾는다.

서블릿 컨테이너가 자동 탐지하는 프로그래밍 방식 등록 예는 Framework 문서에 있다. `WebApplicationInitializer`에서 `AnnotationConfigWebApplicationContext`를 만들고, `DispatcherServlet`을 등록한 뒤 `/app/*`에 매핑한다. 같은 일을 `web.xml`의 `DispatcherServlet` 선언과 매핑으로도 할 수 있다.

Spring Boot는 다른 초기화 순서를 따른다. 서블릿 컨테이너의 생명주기에 기대지 않고, Spring 설정으로 자신과 임베디드 서블릿 컨테이너를 부트스트랩한다. `Filter`와 `Servlet` 선언은 Spring 설정에서 발견되어 서블릿 컨테이너에 등록된다. 자세한 내용은 Spring Boot 문서를 보라고 Framework 페이지가 안내한다.

Boot의 서블릿 웹 장도 임베디드 컨테이너를 자동 구성한다고 설명한다. 첫 튜토리얼에서는 `spring-boot-starter-webmvc`가 Tomcat과 Spring MVC를 넣으면, `SpringApplication`이 Spring을 시작하고 자동 구성된 Tomcat을 시작한다. Boot MVC 자동 구성은 `@EnableWebMvc`를 대신하며 둘은 함께 쓸 수 없다.

### 애너테이션 컨트롤러와 MVC가 요청을 처리하는 방식

`@Controller`와 `@RestController`는 요청 매핑, 입력, 예외 처리를 애너테이션으로 표현한다. `@RestController`의 메서드는 응답 본문에 직접 쓴다. `@Controller` 메서드는 `Model`에 값을 넣고 뷰 이름을 반환하는 방식을 쓸 수 있다.

Boot의 자동 구성은 `ContentNegotiatingViewResolver`, 정적 리소스, 변환기, `HttpMessageConverter`를 더한다. JSON 응답은 기본적으로 Jackson 변환기가 만든다. 오류가 나면 Boot는 `/error` 매핑을 제공하고, 필요하면 Framework의 `@ControllerAdvice`와 RFC 9457 Problem Details를 함께 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

Framework 레퍼런스 목차에서 이번 노트 묶음이 본문을 펼치지 않은 큰 구역:

- Core의 Events, Resources, i18n, 검증·데이터 바인딩·타입 변환의 나머지, SpEL, AOP, Resilience, Null-safety, Data Buffers and Codecs, AOT, Core Appendix
- Testing 장 전체. Boot 테스트 노트가 Boot 쪽 테스트를 다루고, Framework 테스트 장은 이름만 확인했다.
- Data Access의 트랜잭션, DAO, JDBC, R2DBC, ORM, XML 마샬링 상세. Boot 데이터 접근 노트는 Boot SQL·NoSQL 장을 중심으로 적었다.
- Web Servlet의 Filters, HTTP Message Conversion, Functional Endpoints, URI Links, Asynchronous Requests, CORS, View Technologies, MVC Config, WebSockets
- Web Reactive, Integration, Languages, Appendix, Wiki

IoC 컨테이너 장에서 펼치지 않은 페이지:

- Dependencies and Configuration in Detail, depends-on, Lazy-initialized Beans, Autowiring Collaborators, Method Injection
- Bean Scopes, Customizing the Nature of a Bean, Bean Definition Inheritance, Container Extension Points
- `@Primary`와 한정자, `@Resource`, `@Value`, `@PostConstruct`와 `@PreDestroy`, JSR-330 애너테이션
- `@Bean`과 `@Configuration`의 상세 페이지, 컨테이너 인스턴스화, 설정 클래스 조합, 프로그래밍 방식 빈 등록
- Environment Abstraction, ApplicationContext의 추가 기능, BeanFactory API
