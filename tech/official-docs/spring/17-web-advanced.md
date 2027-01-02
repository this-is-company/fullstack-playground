# 웹의 나머지: 서블릿 세부, WebFlux, 종료, 세션, GraphQL, HATEOAS

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/web/index.html
- https://docs.spring.io/spring-boot/reference/web/servlet.html
- https://docs.spring.io/spring-boot/reference/web/reactive.html
- https://docs.spring.io/spring-boot/reference/web/graceful-shutdown.html
- https://docs.spring.io/spring-boot/reference/web/spring-security.html
- https://docs.spring.io/spring-boot/reference/web/spring-session.html
- https://docs.spring.io/spring-boot/reference/web/spring-graphql.html
- https://docs.spring.io/spring-boot/reference/web/spring-hateoas.html

컨트롤러, 검증, 오류 처리의 기본은 [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md)에 있다. Web 장 입구는 임베디드 서버와 `spring-boot-starter-webmvc`·`spring-boot-starter-webflux`를 짧게 소개한다.

## 서블릿 웹의 나머지 절

경로 매칭과 콘텐츠 협상은 `spring.mvc.pathmatch`와 `spring.mvc.contentnegotiation`으로 바꾼다. 접미사 패턴 매칭은 기본으로 꺼져 있다.

`ConfigurableWebBindingInitializer`는 자동 구성이 등록한다. 직접 빈을 두면 그 초기화기가 쓰인다.

템플릿 엔진 자동 구성은 FreeMarker, Groovy, Thymeleaf, Mustache를 지원한다. 템플릿은 기본적으로 `classpath:/templates/`에서 찾는다. 캐시는 개발 중 devtools가 끈다.

환영 페이지는 정적 `index.html`이 있으면 그것을 쓰고, 없으면 컨트롤러 매핑을 본다. 파비콘은 `classpath:/favicon.ico` 또는 정적 위치에서 제공한다. 바꾸거나 끄려면 해당 정적 자원을 두거나 관련 설정을 바꾼다.

`MessageCodesResolver`는 검증 오류 코드를 만들 때 자동 등록된다.

### CORS

전역 CORS는 `WebMvcConfigurer.addCorsMappings`로 더한다. 메서드나 클래스에는 `@CrossOrigin`을 붙인다.

```java
@Configuration(proxyBeanMethods = false)
public class MyCorsConfiguration {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**");
            }
        };
    }
}
```

### API 버전

Boot는 Spring MVC의 API 버전 기능을 자동 구성과 함께 쓸 수 있다. 버전은 헤더, 쿼리 파라미터, 경로 등으로 받을 수 있고, `spring.mvc.apiversion.*`으로 전략을 고른다. 자세한 매핑 규칙은 Framework의 API Versioning 장에 있다.

### JAX-RS와 Jersey

JAX-RS는 Jersey 자동 구성으로 쓴다. `spring-boot-starter-jersey`를 넣고, 리소스와 프로바이더를 `ResourceConfig` 빈에 등록한다. Spring MVC와 같이 쓸 수는 있지만, 기본 서블릿 매핑이 겹치지 않게 경로를 나눈다.

### 임베디드 서블릿 컨테이너

서블릿, 필터, 리스너는 `@ServletComponentScan` 또는 `ServletRegistrationBean`, `FilterRegistrationBean`, `ServletListenerRegistrationBean`으로 등록한다. `ServletContextInitializer` 빈으로 컨텍스트를 직접 초기화할 수도 있다.

`ServletWebServerApplicationContext`는 임베디드 서버를 찾아 시작한다. 서버 포트는 `server.port`, 주소는 `server.address`, 컨텍스트 경로는 `server.servlet.context-path`다. 컨테이너를 바꾸려면 Tomcat 스타터를 빼고 Jetty 런타임 스타터를 넣는다.

컨테이너 커스터마이즈는 `WebServerFactoryCustomizer` 빈으로 한다. `server.*` 프로퍼티로 압축, HTTP/2, SSL도 설정한다. SSL 번들은 `server.ssl.bundle`로 연결한다. SameSite 쿠키는 `server.servlet.session.cookie.same-site`다. 문자 인코딩은 `server.servlet.encoding.*`다.

JSP는 실행 가능 jar에서 제한이 있다. 문서는 실행 가능 jar의 JSP를 지원하지 않으며, JSP가 필요하면 war로 배포하라고 한다.

war 배포의 오류 처리는 컨테이너가 `/error`를 어떻게 넘기는지에 따라 추가 설정이 필요할 수 있다. 컨테이너별 절이 그 설정을 적는다.

## 반응형 웹

WebFlux는 서블릿 API를 요구하지 않고, 비동기·논블로킹이며 Reactor로 Reactive Streams를 구현한다. 애너테이션 모델은 Spring MVC와 비슷하고, 반환 타입에 `Mono`와 `Flux`를 쓴다. 함수형 모델은 `RouterFunction`을 쓴다.

`spring-boot-starter-webflux`는 Reactor Netty를 기본 임베디드 서버로 쓴다. WebFlux 자동 구성은 `@EnableWebFlux`를 대신하며, 둘은 함께 쓰지 않는다. 코덱, 정적 자원, 템플릿은 MVC와 비슷한 방식으로 자동 구성된다. 오류는 `/error`와 `ErrorWebExceptionHandler`로 다룬다.

HTTP 코덱은 `spring.http.codecs.*`로 바꾼다. 반응형 정적 자원 위치는 MVC와 같다.

## 우아한 종료

우아한 종료는 Jetty, Reactor Netty, Tomcat에서 기본으로 켜져 있다. 컨텍스트를 닫는 과정의 앞부분에서, 진행 중인 요청은 끝내고 새 요청은 받지 않는다. 대기 시간은 `spring.lifecycle.timeout-per-shutdown-phase`다.

```properties
spring.lifecycle.timeout-per-shutdown-phase=20s
```

세 서버 모두 네트워크 계층에서 새 요청 수락을 멈춘다. IDE가 올바른 `SIGTERM`을 보내지 않으면 즉시 종료될 수 있다. 끄려면 `server.shutdown=immediate`다. 기본값은 `graceful`이다.

## 웹 보안 자동 구성

Spring Security가 클래스패스에 있으면 웹 애플리케이션은 기본으로 보호된다. `/error`도 포함된다. `Accept`에 따라 `httpBasic` 또는 `formLogin`을 고른다. 메서드 보안은 `@EnableMethodSecurity`로 더한다. 자세한 내용은 Spring Security 레퍼런스를 보라고 한다.

기본 `UserDetailsService`에는 사용자 `user` 하나와 시작 때 WARN으로 출력되는 임의 암호가 있다. `spring.security.user.name`과 `spring.security.user.password`로 바꾼다. 운영 전에 보안 설정을 바꾸라고 로그가 경고한다.

기본으로 얻는 것은 인메모리 사용자, 애플리케이션 전체의 폼 로그인 또는 HTTP Basic(Actuator 포함), 인증 이벤트 발행이다.

MVC에서는 `SecurityFilterChain` 빈을 두면 기본 웹 보안 구성이 꺼진다. `UserDetailsService` 구성까지 끄려면 `UserDetailsService`, `AuthenticationProvider`, `AuthenticationManager` 빈을 둔다. WebFlux도 같은 방식으로 `SecurityWebFilterChain`을 둔다. OAuth2 클라이언트와 리소스 서버의 자세한 프로퍼티는 [19-io-messaging-security.md](19-io-messaging-security.md)에 있다.

## Spring Session

서블릿에서는 Redis(`spring-boot-starter-session-data-redis`)와 JDBC(`spring-boot-starter-session-jdbc`)를 자동 구성할 수 있다. 자동 구성이 `@Enable*HttpSession`을 대신한다. 반응형에서는 Redis 스타터가 `@EnableRedisWebSession`을 대신한다. JDBC 테이블 이름은 `spring.session.jdbc.table-name`으로 바꾼다.

## GraphQL

`spring-boot-starter-graphql`을 넣으면 Spring for GraphQL이 자동 구성된다. 스키마는 기본적으로 `classpath:graphql/**/`에서 찾는다. GraphiQL은 `spring.graphql.graphiql.enabled=true`로 켠다. 경로 기본값은 `/graphql`이다. WebMVC와 WebFlux 모두 지원한다. 스키마 매핑은 `@Controller`의 `@QueryMapping`, `@MutationMapping`, `@SchemaMapping`으로 한다.

## HATEOAS

Spring HATEOAS가 있으면 Boot가 링크와 표현을 위한 자동 구성을 제공한다. `RepresentationModel`과 `EntityModel`을 컨트롤러에서 반환하는 방식은 Spring HATEOAS 문서를 따른다. Boot 장은 자동 구성이 켜지는 조건과, MVC·WebFlux 모두에서 쓸 수 있다는 점을 중심으로 적는다.

## 이 노트에서 펼치지 않은 공식 페이지

- 서블릿 장의 컨테이너 커스터마이즈 예 전체와 war 오류 처리의 컨테이너별 단계
- WebFlux 장의 코덱·정적 자원·오류 예 전체
- GraphQL과 HATEOAS 장의 나머지 예. 각 페이지에서 확인한다.
- Spring Security 레퍼런스 본문. Boot 웹 보안 절이 가리키는 별도 프로젝트 문서다.
