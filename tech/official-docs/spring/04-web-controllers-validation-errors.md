# 웹: 컨트롤러, 요청 매핑, 검증, 오류 처리

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/web/index.html
- https://docs.spring.io/spring-boot/reference/web/servlet.html
- https://docs.spring.io/spring-boot/reference/io/validation.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/requestparam.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-advice.html
- https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html
- https://docs.spring.io/spring-framework/reference/core/validation/beanvalidation.html

## Boot 웹 애플리케이션

Spring Boot는 웹 애플리케이션 개발에 잘 맞는다. 임베디드 Tomcat, Jetty, Netty로 자기완결 HTTP 서버를 만들 수 있다. 대부분의 웹 애플리케이션은 `spring-boot-starter-webmvc`로 빨리 시작한다. 반응형 웹 애플리케이션은 `spring-boot-starter-webflux`를 고를 수 있다. 아직 Boot 웹 애플리케이션을 만들어 보지 않았다면 시작하기의 “Hello World!” 예를 따르라고 웹 장 입구가 안내한다.

서블릿 기반 웹 애플리케이션에서는 Spring MVC 또는 Jersey의 자동 구성을 쓸 수 있다. 이 노트는 Spring MVC를 다룬다.

## 컨트롤러

Spring MVC는 `@Controller` 또는 `@RestController` 빈으로 들어오는 HTTP 요청을 처리한다. 컨트롤러 메서드는 `@RequestMapping` 애너테이션으로 HTTP에 매핑된다.

Framework는 애너테이션 기반 프로그래밍 모델에서 `@Controller`와 `@RestController` 컴포넌트가 요청 매핑, 요청 입력, 예외 처리를 애너테이션으로 표현한다고 설명한다. 핸들러 메서드의 시그니처는 유연하고, 기반 클래스를 상속하거나 특정 인터페이스를 구현할 필요가 없다.

```java
@Controller
public class HelloController {

    @GetMapping("/hello")
    public String handle(Model model) {
        model.addAttribute("message", "Hello World!");
        return "index";
    }
}
```

위 메서드는 `Model`을 받고 뷰 이름을 `String`으로 반환한다. 다른 선택지는 Framework의 핸들러 메서드 장에 있다.

`@Controller` 스테레오타입은 자동 탐지를 가능하게 하고, 그 클래스가 웹 컴포넌트라는 역할을 표시한다. `@Controller` 빈의 자동 탐지를 켜려면 Java 설정에 컴포넌트 스캔을 넣는다. Boot에서는 `@SpringBootApplication`이 그 스캔을 포함한다.

`@RestController`는 `@Controller`와 `@ResponseBody`를 합친 애너테이션이다. 모든 메서드가 타입 수준의 `@ResponseBody`를 물려받아, HTML 템플릿으로 뷰를 해석하는 대신 응답 본문에 직접 쓴다.

Boot 문서의 전형적인 JSON `@RestController`는 다음과 같다.

```java
@RestController
@RequestMapping("/users")
public class MyRestController {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;

    public MyRestController(UserRepository userRepository, CustomerRepository customerRepository) {
        this.userRepository = userRepository;
        this.customerRepository = customerRepository;
    }

    @GetMapping("/{userId}")
    public User getUser(@PathVariable Long userId) {
        return this.userRepository.findById(userId).get();
    }

    @GetMapping("/{userId}/customers")
    public List<Customer> getUserCustomers(@PathVariable Long userId) {
        return this.userRepository.findById(userId).map(this.customerRepository::findByUser).get();
    }

    @DeleteMapping("/{userId}")
    public void deleteUser(@PathVariable Long userId) {
        this.userRepository.deleteById(userId);
    }
}
```

“WebMvc.fn”은 라우팅 설정을 실제 요청 처리에서 분리하는 함수형 변형이다. `RouterFunction` 빈을 여러 개 정의해 라우터를 나눌 수 있고, 우선순위가 필요하면 빈에 순서를 줄 수 있다. 함수형 엔드포인트의 Framework 상세 페이지는 이 노트에서 펼치지 않았다.

## 요청 매핑

`@RequestMapping`은 URL, HTTP 메서드, 요청 파라미터, 헤더, 미디어 타입으로 요청을 컨트롤러 메서드에 연결한다. 클래스 수준에서는 공유 매핑을, 메서드 수준에서는 특정 엔드포인트를 좁힌다.

HTTP 메서드별 바로가기는 다음과 같다.

- `@GetMapping`
- `@PostMapping`
- `@PutMapping`
- `@DeleteMapping`
- `@PatchMapping`

문서는 대부분의 컨트롤러 메서드를 특정 HTTP 메서드에 매핑하는 편이 낫다고 보고 이 바로가기를 둔다. 기본 `@RequestMapping`은 모든 HTTP 메서드에 매칭된다. 공유 매핑을 클래스 수준에 두려면 여전히 `@RequestMapping`이 필요하다.

같은 요소에 `@RequestMapping`과 `@GetMapping` 같은 합성 `@RequestMapping`을 함께 쓰면 경고가 기록되고 첫 매핑만 쓰인다.

```java
@RestController
@RequestMapping("/persons")
class PersonController {

    @GetMapping("/{id}")
    public Person getPerson(@PathVariable Long id) {
        // ...
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void add(@RequestBody Person person) {
        // ...
    }
}
```

`@RequestMapping` 메서드는 URL 패턴으로 매핑한다. Spring MVC는 미리 파싱한 `PathPattern`을, 역시 미리 파싱한 URL 경로 `PathContainer`와 맞춘다. 리터럴 `"/spring"`은 `"/spring"`에만 맞는다. `?`, `*`, `**` 같은 와일드카드 표의 나머지 행은 요청 매핑 페이지에 있다. 예전 `AntPathMatcher` 방식은 효율이 낮고 인코딩을 다루기 어려워 deprecated라고 문서가 적는다.

쿼리 파라미터나 폼 데이터는 `@RequestParam`으로 메서드 인자에 묶는다.

```java
@Controller
@RequestMapping("/pets")
public class EditPetForm {

    @GetMapping
    public String setupForm(@RequestParam("petId") int petId, Model model) {
        Pet pet = this.clinic.loadPet(petId);
        model.addAttribute("pet", pet);
        return "petForm";
    }
}
```

핸들러 메서드 장의 나머지 인자로 `@RequestHeader`, `@CookieValue`, `@ModelAttribute`, `@RequestBody`, `HttpEntity`가 있고, 반환값으로 `@ResponseBody`, `ResponseEntity`가 있다. 각 페이지의 본문은 이 노트에서 펼치지 않았다.

## Spring MVC 자동 구성

Boot의 Spring MVC 자동 구성은 대부분의 애플리케이션에 잘 맞는다. `@EnableWebMvc`를 대신하며, 둘은 함께 쓸 수 없다. Spring MVC 기본값에 더해 자동 구성은 다음을 제공한다.

- `ContentNegotiatingViewResolver`와 `BeanNameViewResolver` 빈
- WebJars를 포함한 정적 리소스 제공
- `Converter`, `GenericConverter`, `Formatter` 빈의 자동 등록
- `HttpMessageConverters` 지원
- `MessageCodesResolver` 자동 등록
- 정적 `index.html` 지원
- `ConfigurableWebBindingInitializer` 빈의 자동 사용

Boot의 MVC 맞춤을 유지하면서 인터셉터, 포매터, 뷰 컨트롤러 등을 더하려면 `@EnableWebMvc` 없이 `WebMvcConfigurer` 타입의 `@Configuration` 클래스를 추가한다. `RequestMappingHandlerMapping`, `RequestMappingHandlerAdapter`, `ExceptionHandlerExceptionResolver`의 사용자 정의 인스턴스를 주면서 Boot의 MVC 맞춤을 유지하려면 `WebMvcRegistrations` 빈을 선언한다.

자동 구성을 쓰지 않고 Spring MVC를 완전히 제어하려면 `@EnableWebMvc`가 붙은 `@Configuration`을 추가하거나, `@EnableWebMvc` API 문서가 설명하는 `DelegatingWebMvcConfiguration`을 추가한다.

Spring MVC가 요청과 응답을 바꾸는 데는 `HttpMessageConverter`를 쓴다. 기본값으로 객체를 Jackson으로 JSON에, Jackson XML 확장이 있으면 그것으로, 없으면 JAXB로 XML에 바꿀 수 있다. 문자열의 기본 인코딩은 `UTF-8`이다. 컨텍스트에 있는 `HttpMessageConverter` 빈은 변환기 목록에 추가된다. 변환기를 더하거나 바꾸려면 `ClientHttpMessageConvertersCustomizer` 또는 `ServerHttpMessageConvertersCustomizer` 빈을 선언한다.

정적 콘텐츠는 기본적으로 클래스패스의 `/static`, `/public`, `/resources`, `/META-INF/resources`, 또는 `ServletContext` 루트에서 제공한다. 동작을 바꾸려면 `WebMvcConfigurer`의 `addResourceHandlers`를 재정의한다.

Spring MVC의 `ConversionService`는 `application.properties`나 `application.yaml` 값을 바꿀 때 쓰는 것과 다르다. 그래서 `Period`, `Duration`, `DataSize` 변환기는 없고 `@DurationUnit`, `@DataSizeUnit`은 무시된다. MVC 변환을 바꾸려면 `WebMvcConfigurer`의 `addFormatters`를 쓰거나 `spring.mvc.format.*` 프로퍼티를 설정한다.

## 검증

Boot 문서는 Bean Validation 1.1이 지원하는 메서드 검증이, Hibernate Validator 같은 JSR-303 구현이 클래스패스에 있으면 자동으로 켜진다고 설명한다. 그 구현은 보통 `spring-boot-starter-validation`이 제공한다. 빈 메서드의 파라미터나 반환값에 `jakarta.validation` 제약을 붙일 수 있다. 그런 메서드를 가진 대상 클래스는 타입 수준에 `@Validated`를 붙여야 인라인 제약 애너테이션을 찾는다.

다음 서비스는 첫 인자의 길이가 8에서 10 사이인지 검증한다.

```java
@Service
@Validated
public class MyBean {

    public Archive findByCodeAndAuthor(@Size(min = 8, max = 10) String code, Author author) {
        return ...
    }
}
```

제약 메시지의 `{parameters}`를 해석할 때는 애플리케이션의 `MessageSource`를 쓴다. 그래서 Bean Validation 메시지에 `messages.properties`를 쓸 수 있다. `ValidatorFactory`를 만들 때 쓰는 `Configuration`을 바꾸려면 `ValidationConfigurationCustomizer` 빈을 정의한다. 커스터마이저가 여러 개면 `@Order`나 `Ordered` 순서로 호출된다.

Framework MVC는 `@RequestMapping` 메서드에 Java Bean Validation을 포함한 검증을 내장한다. 검증은 두 수준에서 적용될 수 있다.

- `@ModelAttribute`, `@RequestBody`, `@RequestPart` 파라미터에 `@jakarta.validation.Valid` 또는 Spring의 `@Validated`가 있고, 그 대상이 `Map`이나 `Collection` 같은 컨테이너가 아니며, 바로 뒤에 `Errors`나 `BindingResult`가 없고, 메서드 검증이 필요하지 않으면 그 파라미터를 개별 검증한다. 실패하면 `MethodArgumentNotValidException`이 난다.
- `@Min`, `@NotBlank` 같은 `@Constraint`가 메서드 파라미터나 반환값에 직접 있으면 메서드에 검증을 적용한다. 이때는 개별 파라미터 검증을 대신하고, `@Valid`를 통한 중첩 제약도 포함한다. 실패하면 `HandlerMethodValidationException`이 난다.

컨트롤러 메서드 시그니처에 따라 둘 중 어느 예외든 날 수 있으므로 둘 다 처리해야 한다. 두 예외는 비슷하게 설계되었고, 앞의 것은 객체 하나에, 뒤의 것은 메서드 파라미터 목록에 대한 것이라는 점이 주된 차이다.

`@Valid`는 객체 안의 중첩 제약을 적용하기 위한 표시다. `@Valid`만으로는 메서드 검증이 시작되지 않는다. `@NotNull`은 제약이며, `@Valid` 파라미터에 붙이면 메서드 검증으로 이어진다. null 여부만 보려면 `@RequestBody`나 `@ModelAttribute`의 `required` 플래그도 쓸 수 있다.

컨트롤러에 클래스 수준 `@Validated`가 있으면 메서드 검증이 AOP 프록시로 적용된다. Spring Framework 6.1에서 추가된 Spring MVC 내장 메서드 검증을 쓰려면 컨트롤러에서 클래스 수준 `@Validated`를 제거해야 한다고 MVC 검증 페이지가 적는다.

더 세밀하게 다루려면 `ResponseEntityExceptionHandler`를 확장하거나, 컨트롤러 또는 `@ControllerAdvice`의 `@ExceptionHandler`에서 `HandlerMethodValidationException`을 직접 처리한다. 그 예외는 메서드 파라미터별로 검증 오류를 묶은 `ParameterValidationResult` 목록을 가진다.

## 오류 처리

기본적으로 Spring Boot는 모든 오류를 다루는 `/error` 매핑을 제공하고, 서블릿 컨테이너의 전역 오류 페이지로 등록한다. 기계 클라이언트에는 오류 세부, HTTP 상태, 예외 메시지를 담은 JSON 응답을 준다. 브라우저 클라이언트에는 같은 데이터를 HTML로 그리는 “whitelabel” 오류 뷰가 있다. 그 뷰를 바꾸려면 `error`로 해석되는 `View`를 추가한다.

기본 오류 처리 동작은 `spring.web.error` 프로퍼티로 바꿀 수 있다. 해당 프로퍼티 목록은 부록의 Web Properties 절에 있으며, 이 노트에서는 그 부록을 펼치지 않았다.

기본 동작을 완전히 바꾸려면 `ErrorController`를 구현해 그 타입의 빈을 등록한다. 기존 메커니즘은 유지하고 내용만 바꾸려면 `ErrorAttributes` 빈을 추가한다. `BasicErrorController`는 사용자 정의 `ErrorController`의 기반 클래스로 쓸 수 있다.

Spring Framework 6.0부터 RFC 9457 Problem Details를 지원한다. Spring MVC는 다음처럼 `application/problem+json` 미디어 타입으로 오류 메시지를 낼 수 있다.

```json
{
  "type": "https://example.org/problems/unknown-project",
  "title": "Unknown project",
  "status": 404,
  "detail": "No project found for id 'spring-unknown'",
  "instance": "/projects/spring-unknown"
}
```

이 지원은 `spring.mvc.problemdetails.enabled`를 `true`로 두면 켜진다.

특정 컨트롤러나 예외 타입에 대해 반환할 JSON을 바꾸려면 `@ControllerAdvice` 클래스를 정의할 수 있다.

```java
@ControllerAdvice(basePackageClasses = SomeController.class)
public class MyControllerAdvice extends ResponseEntityExceptionHandler {

    @ResponseBody
    @ExceptionHandler(MyException.class)
    public ResponseEntity<?> handleControllerException(HttpServletRequest request, Throwable ex) {
        HttpStatus status = getStatus(request);
        return new ResponseEntity<>(new MyErrorBody(status.value(), ex.getMessage()), status);
    }

    private HttpStatus getStatus(HttpServletRequest request) {
        Integer code = (Integer) request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        HttpStatus status = HttpStatus.resolve(code);
        return (status != null) ? status : HttpStatus.INTERNAL_SERVER_ERROR;
    }
}
```

`SomeController`와 같은 패키지의 컨트롤러가 `MyException`을 던지면, `ErrorAttributes` 표현 대신 `MyErrorBody`의 JSON이 쓰인다.

특정 상태 코드의 HTML 오류 페이지를 쓰려면 `/error` 디렉터리에 파일을 둔다. 파일 이름은 정확한 상태 코드이거나 계열 마스크다. `404`를 정적 HTML에 매핑하는 예는 다음과 같다.

```
src/main/resources/public/error/404.html
```

모든 `5xx`를 FreeMarker 템플릿에 매핑하는 예는 `src/main/resources/templates/error/5xx.ftlh`다. 더 복잡한 매핑은 `ErrorViewResolver`를 구현한 빈으로 한다. 일반 Spring MVC 기능인 `@ExceptionHandler`와 `@ControllerAdvice`도 쓸 수 있다. 처리되지 않은 예외는 `ErrorController`가 받는다.

Spring MVC를 쓰지 않는 애플리케이션은 `ErrorPageRegistrar`로 `ErrorPage`를 직접 등록할 수 있다. 이 추상화는 임베디드 서블릿 컨테이너와 직접 동작하며, Spring MVC `DispatcherServlet`이 없어도 동작한다.

`@ExceptionHandler`, `@InitBinder`, `@ModelAttribute` 메서드는 선언된 `@Controller` 클래스나 그 계층에만 적용된다. `@ControllerAdvice` 또는 `@RestControllerAdvice`에 선언하면 어떤 컨트롤러에도 적용된다. `@ControllerAdvice`는 `@Component`로 메타 애너테이트되어 컴포넌트 스캔으로 등록된다. `@RestControllerAdvice`는 `@ControllerAdvice`와 `@ResponseBody`를 합친 바로가기다.

전역 `@ExceptionHandler`는 컨트롤러의 지역 핸들러 다음에 적용된다. 전역 `@ModelAttribute`와 `@InitBinder`는 지역 메서드보다 먼저 적용된다. 적용 대상은 애너테이션 속성으로 좁힐 수 있다.

```java
@ControllerAdvice(annotations = RestController.class)
public class ExampleAdvice1 {}

@ControllerAdvice("org.example.controllers")
public class ExampleAdvice2 {}

@ControllerAdvice(assignableTypes = {ControllerInterface.class, AbstractController.class})
public class ExampleAdvice3 {}
```

Framework의 Error Responses 장은 RFC 9457의 주요 추상화로 `ProblemDetail`, `ErrorResponse`, `ErrorResponseException`, `ResponseEntityExceptionHandler`를 든다. Spring MVC 예외와 `ErrorResponseException`에 RFC 9457 응답을 켜려면 `ResponseEntityExceptionHandler`를 확장하고 `@ControllerAdvice`로 선언한다. Framework 7.1부터 `ProblemDetail`의 instance 필드는 더 이상 경로로 설정되지 않는다고 그 페이지가 적는다.

컨트롤러 수준에서 처리된 오류는 웹 관측이나 메트릭에 기록되지 않을 수 있다. 그런 예외를 기록하려면 처리된 예외를 observation context에 설정하라고 Boot 오류 처리 절이 안내한다.

## 이 노트에서 펼치지 않은 공식 페이지

Servlet Web Applications 페이지의 다음 절은 목차만 확인하거나 짧게만 적고 본문을 펼치지 않았다.

- Path Matching and Content Negotiation, ConfigurableWebBindingInitializer, Template Engines
- CORS Support, API Versioning, JAX-RS and Jersey
- Embedded Servlet Container Support와 그 아래 서블릿·필터·리스너, 컨테이너 커스터마이즈, SameSite 쿠키, 문자 인코딩, JSP 제한
- Error Handling in a WAR Deployment의 컨테이너별 추가 설정

Web 장의 Reactive Web Applications, Graceful Shutdown, Spring Security, Spring Session, Spring for GraphQL, Spring HATEOAS도 펼치지 않았다.

Framework MVC의 다음 페이지도 펼치지 않았다.

- DispatcherServlet 처리 순서의 상세, 필터, HTTP 메시지 변환
- 핸들러 메서드의 Method Arguments, Return Values, Type Conversion, Matrix Variables, `@RequestHeader`, `@CookieValue`, `@ModelAttribute`, 세션 속성, Multipart, `@RequestBody`, `HttpEntity`, `@ResponseBody`, `ResponseEntity`, Jackson JSON
- Functional Endpoints, URI Links, 비동기 요청, Range Requests, Data Binding, CORS, API Versioning, View Technologies, MVC Config
- Exceptions 페이지의 Exception Mapping, Media Type Mapping, Method Arguments, Return Values 상세
- Error Responses의 Non-Standard Fields, Customization and i18n, Client Handling
- Java Bean Validation 장의 Framework 설정 상세. 이 노트는 Boot Validation 장과 MVC Validation 장을 중심으로 적었다.
