# Framework 빈 세부, 코어 기능

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-framework/reference/core.html
- https://docs.spring.io/spring-framework/reference/core/beans.html
- https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html
- https://docs.spring.io/spring-framework/reference/core/beans/environment.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-primary.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-qualifiers.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/value-annotations.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/resource.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/postconstruct-and-predestroy-annotations.html
- https://docs.spring.io/spring-framework/reference/core/expressions.html
- https://docs.spring.io/spring-framework/reference/core/resources.html
- https://docs.spring.io/spring-framework/reference/core/validation.html
- https://docs.spring.io/spring-framework/reference/core/aop.html
- https://docs.spring.io/spring-framework/reference/core/resilience.html
- https://docs.spring.io/spring-framework/reference/core/aot.html
- https://docs.spring.io/spring-framework/reference/core/null-safety.html
- https://docs.spring.io/spring-framework/reference/core/databuffer-codec.html
- https://docs.spring.io/spring-framework/reference/appendix.html
- https://github.com/spring-projects/spring-framework/wiki

IoC와 빈의 입구, MVC 컨트롤러의 기본은 [08-framework-ioc-beans-mvc.md](08-framework-ioc-beans-mvc.md)와 [03-dependency-injection-and-configuration.md](03-dependency-injection-and-configuration.md)에 있다. Core 입구는 IoC 컨테이너와 AOP, AOT를 이 부분의 중심으로 소개한다.

## 빈 스코프와 생명주기

빈 정의는 인스턴스를 만드는 레시피다. 스코프는 그 레시피에서 몇 개의 객체를, 어떤 수명으로 만들지를 정한다.

| 스코프 | 의미 |
| --- | --- |
| `singleton` | 기본값. 컨테이너마다 인스턴스 하나 |
| `prototype` | 요청할 때마다 새 인스턴스 |
| `request` | HTTP 요청마다 하나. 웹 컨텍스트에서만 |
| `session` | HTTP 세션마다 하나. 웹 컨텍스트에서만 |
| `application` | `ServletContext` 수명. 웹 컨텍스트에서만 |
| `websocket` | WebSocket 수명. 웹 컨텍스트에서만 |

스레드 스코프는 기본 등록되지 않는다. 사용자 정의 스코프도 등록할 수 있다. 싱글톤이 프로토타입에 의존하면 주입 시점에 한 번만 연결되므로, 매번 새 프로토타입이 필요하면 메서드 주입이나 `ObjectProvider`를 쓴다.

지연 초기화는 빈을 컨테이너 시작 때가 아니라 처음 필요할 때 만든다. `depends-on`은 초기화 순서를 강제한다. 자동 연결은 타입이나 이름으로 협력 객체를 찾는다. 생성자 주입이 Boot의 권장이다.

`@PostConstruct`는 의존성 주입이 끝난 뒤, `@PreDestroy`는 빈이 제거되기 전에 호출된다. 초기화는 `InitializingBean`이나 `@Bean(initMethod=...)`로도 할 수 있다.

## `@Primary`, 한정자, `@Value`, `@Resource`

타입으로 자동 연결할 후보가 여러 개면 `@Primary`가 우선한다. 후보 중 primary가 정확히 하나면 그 빈이 주입된다. `@Fallback`은 다른 후보가 없을 때 쓰는 예비 빈이다.

더 구체적으로 고르려면 `@Qualifier`를 주입 지점과 빈에 붙인다. 사용자 정의 한정자 애너테이션도 만들 수 있다. 제네릭 타입도 한정자로 쓸 수 있다.

`@Value`는 프로퍼티나 SpEL을 필드·파라미터에 넣는다. `@Value("${app.name}")`는 프로퍼티를, `@Value("#{systemProperties['user.timezone']}")`는 SpEL을 쓴다. 기본값은 `@Value("${app.name:local}")`다.

`@Resource`는 이름으로 주입하는 Jakarta 애너테이션이다. 이름이 없으면 필드나 세터 이름을 쓴다. `@Autowired`와 달리 타입보다 이름이 먼저다.

JSR-330의 `@Inject`, `@Named`, `@Singleton`도 쓸 수 있다. `Provider`는 지연·선택 주입에 해당한다.

## Environment, BeanFactory, 이벤트, 리소스

`Environment`는 프로파일과 프로퍼티를 모델링한다. 프로파일은 활성일 때만 등록되는 빈 정의의 이름 있는 묶음이다. 프로퍼티는 파일, 시스템 프로퍼티, 환경 변수, JNDI 등에서 온다. 코드에서는 `environment.getProperty("app.name")`로 읽는다. Boot의 외부화 설정은 이 추상화 위에 있다.

`BeanFactory`는 빈을 꺼내는 낮은 수준 API다. 애플리케이션 코드는 보통 `ApplicationContext`와 주입을 쓴다. `ApplicationContext`는 이벤트 발행, 메시지, 리소스 로드를 더한다.

애플리케이션 이벤트는 `ApplicationEventPublisher`로 내고, `@EventListener`로 받는다. 트랜잭션이 끝난 뒤에 처리하려면 `@TransactionalEventListener`를 쓴다.

`Resource`는 클래스패스, 파일, URL 등 위치와 무관하게 자원을 읽는 추상화다. `ResourceLoader`와 `ResourcePatternResolver`로 읽고, 빈 프로퍼티에 `classpath:`, `file:` 경로를 줄 수 있다. 국제화 메시지는 `MessageSource`와 `messages.properties`다. Boot의 메시지 자동 구성은 [14-i18n-aop-json.md](14-i18n-aop-json.md)에 있다.

## 검증, 바인딩, 타입 변환, SpEL

Framework의 `Validator`는 웹 계층에 묶이지 않는 검증 계약이다. `DataBinder`는 사용자 입력을 객체에 묶고, 검증과 함께 쓴다. Bean Validation은 `LocalValidatorFactoryBean`으로 연결한다. 타입 변환은 `ConversionService`가 하고, 포매팅은 `Formatter`와 `@DateTimeFormat` 같은 애너테이션으로 한다. MVC 컨트롤러 검증은 [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md)에 있다.

SpEL은 런타임에 객체 그래프를 조회하고 다루는 표현 언어다. 메서드 호출과 문자열 템플릿을 지원하며, Spring과 독립적으로도 쓸 수 있다. `@Value("#{...}")`와 `@Cacheable`의 키, 보안 표현식 등에서 쓰인다. 리터럴, 프로퍼티, 메서드, 연산자, 컬렉션 선택·투영, 빈 참조 `@beanName`이 언어의 중심이다. 언어 레퍼런스의 하위 페이지는 각 문법의 짧은 설명이다. 사용의 출발점은 SpEL 장 입구다.

## AOP, 복원력, null 안전, 버퍼, AOT

AOP는 트랜잭션처럼 여러 타입에 걸친 관심사를 애스펙트로 모듈화한다. IoC는 AOP에 의존하지 않는다. Spring AOP는 프록시로 동작하고, `@AspectJ` 애너테이션 또는 스키마로 애스펙트를 쓴다. 포인트컷은 AspectJ 표현식을 쓴다. Boot의 기본 프록시 설정은 [14-i18n-aop-json.md](14-i18n-aop-json.md)에 있다. 프로그래밍 방식의 `ProxyFactory`와 TargetSource는 AOP API 장에 있다.

Framework 7.0부터 코어에 `@Retryable`과 `@ConcurrencyLimit`이 있다. `@Retryable`은 메서드나 타입에 붙여 재시도 횟수, 대기, 대상 예외를 정한다. 프로그램 방식의 재시도 API도 있다.

null 안전 장은 JSpecify 애너테이션으로 API의 null 가능성을 표시하는 방법을 적는다. Kotlin은 이 애너테이션을 엄격히 본다.

`DataBuffer`와 코덱은 반응형 스택이 바이트를 다루는 추상화다. WebFlux와 R2DBC가 이 타입을 쓴다.

AOT 처리는 빌드 때 빈 정의와 프록시를 미리 준비한다. 주로 GraalVM 네이티브 이미지에 쓰이며, JVM 배포에도 쓸 수 있다. Boot의 AOT 사용은 [22-packaging-build-howto.md](22-packaging-build-howto.md)에 있다.

Core Appendix는 XML 스키마, 사용자 정의 XML, 애플리케이션 시작 단계를 다룬다. Boot 사용자는 XML보다 Java 설정을 쓴다.

## Framework 부록과 Wiki

[Appendix](https://docs.spring.io/spring-framework/reference/appendix.html)는 여러 모듈에 걸친 Spring properties를 다룬다. `SpringProperties`는 JVM 시스템 프로퍼티, `SpringProperties.setProperty`, 클래스패스 루트의 `spring.properties`로 설정한다. Boot의 `application.properties`와는 다른 낮은 수준 설정이다.

레퍼런스 홈의 Wiki는 [Spring Framework Wiki](https://github.com/spring-projects/spring-framework/wiki)로 연결되며, What’s New, Upgrade Notes, Supported Versions 같은 버전 간 정보를 둔다. 레퍼런스 본문이 아니라 위키다. 올릴 때는 해당 버전의 업그레이드 노트를 본다.

## 이 노트에서 펼치지 않은 공식 페이지

- IoC 장의 XML 전용 세부, 컨테이너 확장점의 콜백 인터페이스 예 전체
- SpEL 언어 레퍼런스의 문법별 하위 페이지. 각 페이지는 짧은 문법 설명이다.
- AOP의 스키마 기반 설정과 AOP API의 프로그래밍 방식 예 전체
- Wiki의 What’s New와 업그레이드 노트 본문. 레퍼런스가 위키로 안내한다.
