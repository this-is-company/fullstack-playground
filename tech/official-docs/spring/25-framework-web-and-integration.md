# Framework 웹, 통합, 언어

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-framework/reference/web.html
- https://docs.spring.io/spring-framework/reference/web/webmvc.html
- https://docs.spring.io/spring-framework/reference/web/webmvc-client.html
- https://docs.spring.io/spring-framework/reference/web-reactive.html
- https://docs.spring.io/spring-framework/reference/web/webflux.html
- https://docs.spring.io/spring-framework/reference/web/webflux-webclient.html
- https://docs.spring.io/spring-framework/reference/web/websocket.html
- https://docs.spring.io/spring-framework/reference/rsocket.html
- https://docs.spring.io/spring-framework/reference/integration.html
- https://docs.spring.io/spring-framework/reference/integration/rest-clients.html
- https://docs.spring.io/spring-framework/reference/integration/cache.html
- https://docs.spring.io/spring-framework/reference/integration/scheduling.html
- https://docs.spring.io/spring-framework/reference/integration/jms.html
- https://docs.spring.io/spring-framework/reference/integration/jmx.html
- https://docs.spring.io/spring-framework/reference/integration/email.html
- https://docs.spring.io/spring-framework/reference/integration/observability.html
- https://docs.spring.io/spring-framework/reference/languages.html
- https://docs.spring.io/spring-framework/reference/languages/kotlin.html
- https://docs.spring.io/spring-framework/reference/languages/groovy.html

MVC 컨트롤러의 기본은 [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md)와 [08-framework-ioc-beans-mvc.md](08-framework-ioc-beans-mvc.md)에 있다. Web Reactive 입구는 Reactive Streams 기반의 논블로킹 웹을 다루고, 서블릿 스택은 Web on Servlet Stack을 보라고 한다. Integration 입구는 REST 클라이언트, JMS, JMX 등과의 통합을 나열한다. Language Support 입구는 Kotlin과 Apache Groovy를 나열한다.

## Spring MVC의 나머지

`DispatcherServlet`은 핸들러 매핑, 핸들러 어댑터, 뷰 해석, 예외 해석에 요청을 넘긴다. 필터는 `Filter`와 `DelegatingFilterProxy`로 Spring 빈을 서블릿 필터로 연결한다. HTTP 메시지 변환은 `HttpMessageConverter`가 본문을 객체로 바꾼다.

핸들러 메서드는 `@RequestParam`, `@PathVariable`, `@RequestHeader`, `@CookieValue`, `@ModelAttribute`, `@RequestBody`, `HttpEntity`를 인자로 받을 수 있다. 반환은 뷰 이름, `@ResponseBody`, `ResponseEntity`, `HttpEntity`다. 파일 업로드는 `MultipartFile`이다. 리다이렉트할 때 데이터는 `RedirectAttributes`의 flash 속성으로 넘긴다.

함수형 엔드포인트는 `RouterFunction`과 `HandlerFunction`으로 라우팅과 처리를 나눈다. URI는 `ServletUriComponentsBuilder`로 만든다. 비동기 요청은 `Callable`, `DeferredResult`, `WebAsyncTask`를 반환한다. 범위 요청은 리소스 응답에서 지원한다.

CORS는 `@CrossOrigin` 또는 MVC 설정의 `addCorsMappings`다. API 버전은 요청에서 버전을 해석하고 핸들러를 고른다. 뷰 기술은 Thymeleaf, FreeMarker, JSP, Jackson 뷰 등이 있다. MVC 설정은 `@EnableWebMvc`와 `WebMvcConfigurer`로 한다. Boot에서는 `@EnableWebMvc` 없이 `WebMvcConfigurer`만 추가하는 방식을 권한다.

보안 맥락은 Spring Security와 통합한다. HTTP/2와 캐싱 헤더도 MVC 장에 있다.

## WebFlux와 WebClient

WebFlux는 논블로킹이고 역압을 지원하며, Netty와 서블릿 컨테이너에서 실행된다. MVC와 나란히 있으며, 한쪽만 쓰거나 MVC 컨트롤러와 반응형 `WebClient`를 함께 쓸 수 있다. 애너테이션 모델은 MVC와 같고 반환 타입에 `Mono`와 `Flux`를 쓴다. 함수형 모델은 `RouterFunction`이다. `DispatcherHandler`가 요청을 처리한다.

`WebClient`는 반응형 HTTP 클라이언트다.

```java
WebClient client = WebClient.create("https://example.org");
Mono<Person> person = client.get()
    .uri("/persons/{id}", id)
    .retrieve()
    .bodyToMono(Person.class);
```

`retrieve()`는 본문을 바로 꺼내고, `exchangeToMono()`는 상태와 헤더를 직접 다룬다. 필터로 요청을 가로챌 수 있다. 테스트는 `WebTestClient` 또는 mock 서버를 쓴다.

반응형 라이브러리는 Reactor가 기본이다. RxJava 타입으로의 적응도 지원한다. WebFlux의 CORS, 보안, 뷰, 버전, 테스트 장은 MVC와 대응하는 주제를 반응형으로 다룬다.

## WebSocket, STOMP, RSocket

WebSocket 장은 서버 엔드포인트, SockJS 대체, STOMP 메시징을 다룬다. STOMP는 `@EnableWebSocketMessageBroker`로 켜고, `@MessageMapping`으로 메시지를 받는다. 단순 브로커 또는 외부 브로커 릴레이를 고른다. 사용자별 목적지는 `/user` 접두사로 보낸다.

RSocket은 반응형 애플리케이션 프로토콜이다. 서버와 `RSocketRequester` 클라이언트를 구성한다. Boot 쪽 자동 구성은 [19-io-messaging-security.md](19-io-messaging-security.md)에 있다.

## REST 클라이언트

Framework는 동기 플루언트 `RestClient`, 반응형 `WebClient`, deprecated된 `RestTemplate`, 애너테이션 인터페이스 기반 HTTP Service Client를 제공한다. `RestTemplate`은 `RestClient`를 위해 deprecated다.

```java
RestClient restClient = RestClient.create("https://example.org");
Person person = restClient.get()
    .uri("/persons/{id}", id)
    .retrieve()
    .body(Person.class);
```

HTTP Service Client는 `@HttpExchange` 인터페이스를 선언하고 프록시로 호출한다. Boot는 빌더를 자동 구성한다.

서블릿 장의 REST Clients 페이지는 `RestClient`와 `WebClient`로 가는 짧은 안내이며, 상세는 Integration의 REST Clients 장에 있다.

## 캐시, 작업, JMS, JMX, 메일, 관측

캐시 추상화는 여러 캐시 구현을 코드 변경 없이 쓰게 한다. `@EnableCaching` 뒤 `@Cacheable`, `@CachePut`, `@CacheEvict`를 메서드에 붙인다. JSR-107 애너테이션도 지원한다. Boot의 제공자 선택은 [19-io-messaging-security.md](19-io-messaging-security.md)에 있다.

`TaskExecutor`와 `TaskScheduler`는 비동기 실행과 스케줄링의 추상화다. `@EnableAsync`와 `@Async`, `@EnableScheduling`과 `@Scheduled`로 쓴다. cron은 `@Scheduled(cron = "0 0 * * * *")`처럼 적는다.

JMS는 `JmsClient`와 `JmsTemplate`으로 보내고, `@JmsListener`로 받는다. `JmsClient`가 최근의 플루언트 API다. JCA 메시지 엔드포인트와 JMS 네임스페이스도 장에 있다.

JMX는 `@ManagedResource`와 `@ManagedOperation`으로 빈을 MBean으로 내보내거나, `MBeanExporter`로 내보낸다. 메일 장은 `JavaMailSender`로 메일을 보내는 방법을 다룬다. 관측 장은 Micrometer Observation으로 계측하는 방법을 다룬다. Checkpoint Restore와 AOT cache의 Framework 쪽 설명도 Integration에 있다.

Integration Appendix는 관련 참고를 모은다. JCA는 JMS 장의 메시지 엔드포인트 절로 다뤄진다.

## Kotlin과 Groovy

Kotlin 지원의 시작은 start.spring.io에서 Boot 프로젝트를 만드는 것이다. 지연, 긴 연결, 스트리밍이면 WebFlux를, JPA 같은 블로킹 기술이면 MVC를 권한다. 확장 함수, null 안전, 코루틴, 애너테이션, 빈 등록 DSL, 웹 사용이 하위 페이지에 있다. 빈 등록 DSL 페이지는 “Programmatic Bean Registration”을 보라고 한 줄만 적는다. 공부할 본문은 그 안내가 가리키는 프로그래밍 방식 빈 등록 절이다.

Groovy는 빈 정의 DSL과 동적 언어 빈을 지원한다. 오늘날 Boot 애플리케이션의 중심 설정은 Java 또는 Kotlin이다. 동적 언어 지원의 상세는 Groovy 장에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- MVC·WebFlux 핸들러 메서드의 인자·반환 하위 페이지 각각. 위 절이 사용의 중심을 적고, 세부 시그니처는 해당 페이지에 있다.
- 뷰 기술별 하위 페이지와 STOMP의 브로커·보안·테스트 하위 페이지
- JMS, JMX, 캐시의 XML 설정 페이지
- Kotlin 장의 하위 페이지 전체 예. Boot Kotlin 노트와 Framework Kotlin 입구를 먼저 본다.
- Groovy 장의 세부. 현재 Boot 학습의 기본 경로는 Java다.
