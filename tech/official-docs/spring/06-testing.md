# 테스트

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/testing/index.html
- https://docs.spring.io/spring-boot/reference/testing/test-modules.html
- https://docs.spring.io/spring-boot/reference/testing/test-scope-dependencies.html
- https://docs.spring.io/spring-boot/reference/testing/spring-applications.html
- https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html
- https://docs.spring.io/spring-boot/reference/testing/testcontainers.html

## 테스트 지원의 구성

Spring Boot는 애플리케이션을 테스트하도록 여러 유틸리티와 애너테이션을 제공한다. 테스트 지원은 범용 모듈 둘과, 특정 기능을 위한 `-test` 모듈로 나뉜다. `spring-boot-test`는 핵심 항목을, `spring-boot-test-autoconfigure`는 테스트용 자동 구성을 담는다.

대부분의 개발자는 `spring-boot-starter-test`를 쓴다. 이 스타터는 두 범용 테스트 모듈과 JUnit Jupiter, AssertJ, Hamcrest 등 유용한 라이브러리, 그리고 그 애플리케이션에 해당하는 `-test` 모듈을 가져온다.

JUnit 4 테스트가 있으면 JUnit 6의 vintage 엔진으로 실행할 수 있다. `junit-vintage-engine`을 `test` 범위로 넣고, `hamcrest-core`는 제외한다. `spring-boot-starter-test`에 들어 있는 `org.hamcrest:hamcrest`를 쓰기 위해서다.

`spring-boot-starter-test`가 `test` 범위로 제공하는 라이브러리는 다음과 같다.

- JUnit
- Spring Test와 Spring Boot Test
- AssertJ
- Hamcrest
- Mockito
- JSONassert
- JsonPath
- Awaitility

기능별 `-test` 모듈 중 학습에 바로 쓰는 것은 다음과 같다. 전체 표는 Test Modules 페이지에 있다.

| 모듈 | 문서가 적는 쓰임 |
| --- | --- |
| `spring-boot-webmvc-test` | Spring Web MVC. `@WebMvcTest` 슬라이스 |
| `spring-boot-webflux-test` | Spring WebFlux. `@WebFluxTest` 슬라이스 |
| `spring-boot-data-jpa-test` | Spring Data JPA. `@DataJpaTest` 슬라이스 |
| `spring-boot-jdbc-test` | Spring JDBC. `@JdbcTest` 슬라이스 |
| `spring-boot-data-jdbc-test` | Spring Data JDBC. `@DataJdbcTest` 슬라이스 |
| `spring-boot-restclient-test` | REST 클라이언트. `@RestClientTest` 슬라이스 |

## Spring 애플리케이션을 테스트하는 이유

의존성 주입의 큰 장점 하나는 코드를 단위 테스트하기 쉽게 만드는 것이다. Spring 없이 `new`로 객체를 만들 수 있고, 실제 의존성 대신 목 객체를 쓸 수도 있다.

단위 테스트를 넘어 Spring `ApplicationContext`와 함께 통합 테스트를 해야 할 때가 많다. 애플리케이션을 배포하거나 다른 인프라에 연결하지 않고 통합 테스트를 할 수 있으면 유용하다. Spring Framework에는 그런 통합 테스트용 모듈이 있다. `org.springframework:spring-test`에 직접 의존하거나, `spring-boot-starter-test`로 전이적으로 가져올 수 있다. `spring-test`를 처음 쓰면 Framework 레퍼런스의 해당 절부터 읽으라고 Boot 문서가 안내한다.

## `@SpringBootTest`

Spring Boot 애플리케이션은 Spring `ApplicationContext`이므로, 일반 Spring 컨텍스트를 테스트하는 것 외에 특별히 할 일은 많지 않다. 외부 프로퍼티, 로깅 같은 Boot 기능은 `SpringApplication`으로 컨텍스트를 만들 때만 기본으로 설치된다.

Boot 기능이 필요하면 표준 `spring-test`의 `@ContextConfiguration` 대신 `@SpringBootTest`를 쓸 수 있다. 이 애너테이션은 `SpringApplication`으로 테스트용 `ApplicationContext`를 만든다. 애플리케이션의 더 구체적인 조각을 테스트하는 다른 애너테이션도 있다.

JUnit 4를 쓰면 `@RunWith(SpringRunner.class)`도 붙여야 애너테이션이 무시되지 않는다. JUnit 6에서는 `@SpringBootTest`와 다른 `@…Test` 애너테이션에 이미 `@ExtendWith(SpringExtension.class)`가 붙어 있으므로 따로 붙일 필요가 없다.

기본적으로 `@SpringBootTest`는 서버를 시작하지 않는다. `webEnvironment`로 실행 방식을 더 정한다.

| 값 | 동작 |
| --- | --- |
| `MOCK`(기본) | 웹 `ApplicationContext`와 목 웹 환경을 제공한다. 임베디드 서버는 시작하지 않는다. 클래스패스에 웹 환경이 없으면 일반 비웹 `ApplicationContext`로 넘어간다. `@AutoConfigureMockMvc`, `@AutoConfigureRestTestClient`, `@AutoConfigureWebTestClient`와 함께 쓸 수 있다. |
| `RANDOM_PORT` | `WebServerApplicationContext`와 실제 웹 환경을 제공한다. 임베디드 서버가 임의 포트에서 듣는다. |
| `DEFINED_PORT` | 실제 웹 환경을 제공한다. `application.properties`의 포트, 또는 기본 포트 `8080`에서 듣는다. |
| `NONE` | `SpringApplication`으로 `ApplicationContext`를 로드하지만 웹 환경은 제공하지 않는다. |

테스트가 `@Transactional`이면 기본적으로 각 테스트 메서드가 끝날 때 트랜잭션을 롤백한다. `RANDOM_PORT`나 `DEFINED_PORT`는 실제 서블릿 환경을 주므로 HTTP 클라이언트와 서버가 다른 스레드, 따라서 다른 트랜잭션에서 실행된다. 이 경우 서버에서 시작한 트랜잭션은 롤백되지 않는다.

관리 서버 포트가 애플리케이션 포트와 다르면, `webEnvironment = WebEnvironment.RANDOM_PORT`인 `@SpringBootTest`는 관리 서버도 별도의 임의 포트에서 시작한다.

Spring MVC가 있으면 일반 MVC 기반 컨텍스트를 구성한다. Spring WebFlux만 있으면 WebFlux 기반 컨텍스트를 구성한다. 둘 다 있으면 Spring MVC가 우선한다. 그 상황에서 반응형 웹 애플리케이션을 테스트하려면 `spring.main.web-application-type`을 `reactive`로 둔다.

```java
@SpringBootTest(properties = "spring.main.web-application-type=reactive")
class MyWebFluxTests {
}
```

### 테스트 설정 찾기

Boot의 `@*Test` 애너테이션은 기본 설정을 명시하지 않으면 자동으로 찾는다. 테스트가 있는 패키지에서 위로 올라가며 `@SpringBootApplication` 또는 `@SpringBootConfiguration`이 붙은 클래스를 찾는다. 코드를 합리적으로 구성했다면 보통 메인 설정이 발견된다.

슬라이스 테스트를 쓸 때는 메인 애플리케이션 클래스에 특정 영역만의 설정을 넣지 않는 것이 좋다. `@SpringBootApplication`의 컴포넌트 스캔은 슬라이스가 동작하도록 exclude 필터를 둔다. `@SpringBootApplication` 클래스에 명시적 `@ComponentScan`을 쓰면 그 필터가 꺼지므로, 슬라이스를 쓴다면 필터를 다시 정의해야 한다.

기본 설정을 덧붙이려면 중첩 `@TestConfiguration` 클래스를 쓴다. 중첩 `@Configuration`은 애플리케이션의 기본 설정 대신 쓰이고, 중첩 `@TestConfiguration`은 기본 설정에 더해 쓰인다.

Spring 테스트 프레임워크는 테스트 사이에 애플리케이션 컨텍스트를 캐시한다. 설정을 어떻게 찾았든 같은 설정을 공유하면, 컨텍스트를 로드하는 비용은 한 번만 든다.

`@SpringBootTest`는 기본적으로 `main` 메서드를 호출하지 않고, 클래스 자체를 써서 `ApplicationContext`를 만든다. `main`의 맞춤이 필요하면 `useMainMethod`를 `SpringBootTest.UseMainMethod.ALWAYS` 또는 `WHEN_AVAILABLE`로 바꾼다. `ALWAYS`이면 `main`이 없을 때 테스트가 실패한다.

```java
@SpringBootTest(useMainMethod = UseMainMethod.ALWAYS)
class MyApplicationTests {

    @Test
    void exampleTest() {
        // ...
    }
}
```

컴포넌트 스캔을 쓰면 특정 테스트용으로만 만든 최상위 설정 클래스가 다른 곳에서도 잡힐 수 있다. `@TestConfiguration`을 최상위 클래스에 붙이면 스캔 대상에서 빠진다. 제외의 나머지 세부 문장은 테스트 장에 있다.

## 목 환경과 실행 중인 서버

기본적으로 `@SpringBootTest`는 서버를 시작하지 않고 웹 엔드포인트 테스트용 목 환경을 준비한다. Spring MVC에서는 `MockMvc`로 웹 엔드포인트를 조회할 수 있다. 다음 연동이 있다.

- Hamcrest를 쓰는 일반 `MockMvc`
- `MockMvc`를 감싸고 AssertJ를 쓰는 `MockMvcTester`
- `MockMvc`를 서버로 꽂은 `RestTestClient`
- `MockMvc`를 서버로 꽂은 `WebTestClient`

```java
@SpringBootTest
@AutoConfigureMockMvc
class MyMockMvcTests {

    @Test
    void testWithMockMvc(@Autowired MockMvc mvc) throws Exception {
        mvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string("Hello World"));
    }
}
```

실행 중인 서버로 테스트하는 절, `RestTestClient`와 `WebTestClient` 커스터마이즈, JMX, Observations, Metrics, Tracing 절은 이 노트에서 펼치지 않았다.

## 빈 모킹

원격 서비스 파사드처럼 개발 중에 쓸 수 없는 컴포넌트나, 실제 환경에서 일으키기 어려운 실패를 시험할 때 컨텍스트 안의 빈을 목으로 바꿔야 할 수 있다. Spring Framework의 `@MockitoBean`은 `ApplicationContext` 안의 빈에 대한 Mockito 목을 정의한다. `@MockitoSpyBean`은 Mockito 스파이를 정의한다.

## 자동 구성된 슬라이스 테스트

애플리케이션에는 자동 구성이 잘 맞지만, 테스트에는 너무 많을 수 있다. 애플리케이션의 한 “슬라이스”만 로드하는 편이 나을 때가 있다. 컨트롤러가 URL을 올바르게 매핑하는지만 보고 데이터베이스 호출은 빼고 싶거나, JPA 엔티티만 보고 웹 계층은 빼고 싶을 수 있다.

`spring-boot-test-autoconfigure`와 함께, Boot 테스트 모듈은 그런 슬라이스를 자동 구성하는 `@…Test` 애너테이션을 제공한다. 각 슬라이스는 컴포넌트 스캔을 알맞은 컴포넌트로 제한하고, 아주 제한된 자동 구성 클래스만 로드한다. 하나를 제외하려면 대부분의 `@…Test`에 있는 `excludeAutoConfiguration`을 쓰거나 `@ImportAutoConfiguration#exclude`를 쓴다.

한 테스트에 `@…Test`를 여러 개 써서 슬라이스를 여러 개 포함하는 것은 지원하지 않는다. 여러 슬라이스가 필요하면 `@…Test` 하나를 고르고, 다른 슬라이스의 `@AutoConfigure…` 애너테이션을 직접 포함한다.

### `@WebMvcTest`

Spring MVC 컨트롤러가 기대한 대로 동작하는지는 `spring-boot-webmvc-test` 모듈의 `@WebMvcTest`로 테스트한다. `@WebMvcTest`는 Spring MVC 인프라를 자동 구성하고, 스캔하는 빈을 `@Controller`, `@ControllerAdvice`, `@JacksonComponent`, `@JsonComponent`(deprecated), `Converter`, `GenericConverter`, `Filter`, `HandlerInterceptor`, `WebMvcConfigurer`, `WebMvcRegistrations`, `HandlerMethodArgumentResolver`로 제한한다. 일반 `@Component`와 `@ConfigurationProperties` 빈은 스캔하지 않는다. `@ConfigurationProperties` 빈을 포함하려면 `@EnableConfigurationProperties`를 쓴다.

`@WebMvcTest`는 흔히 컨트롤러 하나에 한정하고, 필요한 협력 객체의 목 구현은 `@MockitoBean`으로 제공한다. `MockMvc`도 자동 구성된다. Mock MVC는 전체 HTTP 서버를 시작하지 않고 MVC 컨트롤러를 빠르게 테스트한다. AssertJ가 있으면 `MockMvcTester`의 AssertJ 지원도 자동 구성된다.

```java
@WebMvcTest(UserVehicleController.class)
class MyControllerTests {

    @Autowired
    private MockMvcTester mvc;

    @MockitoBean
    private UserVehicleService userVehicleService;

    @Test
    void testExample() {
        given(this.userVehicleService.getVehicleDetails("sboot"))
            .willReturn(new VehicleDetails("Honda", "Civic"));
        assertThat(this.mvc.get().uri("/sboot/vehicle").accept(MediaType.TEXT_PLAIN))
            .hasStatusOk()
            .hasBodyTextEqualTo("Honda Civic");
    }
}
```

`@SpringBootTest`처럼 `@WebMvcTest`가 아닌 테스트에서도 `@AutoConfigureMockMvc`로 `MockMvc`와 `MockMvcTester`를 자동 구성할 수 있다. `RestTestClient`를 쓰려면 `@AutoConfigureRestTestClient`를 붙인다.

### `@DataJpaTest`

Data JPA 애플리케이션은 `spring-boot-data-jpa-test` 모듈의 `@DataJpaTest`로 테스트한다. 기본적으로 `@Entity` 클래스를 스캔하고 Spring Data JPA 저장소를 구성한다. 클래스패스에 임베디드 데이터베이스가 있으면 그것도 구성한다. SQL 쿼리는 기본적으로 `spring.jpa.show-sql`을 `true`로 두어 기록한다. 끄려면 애너테이션의 `showSql` 속성을 쓴다.

일반 `@Component`와 `@ConfigurationProperties` 빈은 스캔하지 않는다. Data JPA 테스트는 기본적으로 트랜잭션이며 각 테스트가 끝날 때 롤백한다. 원하지 않으면 다음과 같이 트랜잭션 관리를 끈다.

```java
@DataJpaTest
@Transactional(propagation = Propagation.NOT_SUPPORTED)
class MyNonTransactionalTests {
}
```

테스트용으로 설계된 `TestEntityManager` 빈도 주입할 수 있다. 필요하면 `JdbcTemplate`도 쓸 수 있다.

```java
@DataJpaTest
class MyRepositoryTests {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private UserRepository repository;

    @Test
    void testExample() {
        this.entityManager.persist(new User("sboot", "1234"));
        User user = this.repository.findByUsername("sboot");
        assertThat(user.getUsername()).isEqualTo("sboot");
        assertThat(user.getEmployeeNumber()).isEqualTo("1234");
    }
}
```

인메모리 임베디드 데이터베이스는 빠르고 설치가 필요 없어 테스트에 잘 맞는다. 실제 데이터베이스로 테스트하려면 `@AutoConfigureTestDatabase`를 쓴다. 그 예의 나머지 문장은 테스트 장에 있다.

## Testcontainers

Testcontainers는 Docker 컨테이너 안에서 실행되는 서비스를 관리한다. JUnit과 통합되어, 테스트가 실행되기 전에 컨테이너를 시작하는 테스트 클래스를 쓸 수 있다. MySQL, MongoDB, Cassandra 같은 실제 백엔드와 이야기하는 통합 테스트에 특히 유용하다.

컨테이너를 Spring 빈으로 관리할 수 있다. 테스트 설정의 `@Bean` 메서드로 선언한다.

```java
@TestConfiguration(proxyBeanMethods = false)
class MyTestConfiguration {

    @Bean
    MongoDBContainer mongoDbContainer() {
        return new MongoDBContainer(DockerImageName.parse("mongo:5.0"));
    }
}
```

서비스 연결은 원격 서비스로의 연결이다. Boot 자동 구성은 서비스 연결의 세부 정보를 써서 원격 서비스에 연결할 수 있고, 그때 연결 세부 정보는 연결 관련 설정 프로퍼티보다 우선한다. Testcontainers를 쓸 때는 테스트 클래스의 컨테이너 필드에 애너테이션을 붙여, 컨테이너에서 실행 중인 서비스의 연결 세부 정보를 자동으로 만들 수 있다. 문서 예는 `@Testcontainers`, `@SpringBootTest`, `@Container`, `@ServiceConnection`을 함께 쓴다.

JUnit Extension으로 쓰는 방법, 컨테이너 설정 인터페이스 가져오기, 관리되는 컨테이너의 생명주기, 서비스 연결과 SSL, Dynamic Properties 절의 나머지 본문은 이 노트에서 펼치지 않았다.

## 이 노트에서 펼치지 않은 공식 페이지와 절

Testing Spring Boot Applications 페이지에서 본문을 펼치지 않은 절:

- Excluding Test Configuration의 나머지, Using Application Arguments
- Testing With a Running Server, Customizing RestTestClient, Customizing WebTestClient
- Using JMX, Using Observations, Using Metrics, Using Tracing
- Auto-configured JSON Tests, WebFlux, GraphQL, Cassandra, Couchbase, Elasticsearch, JDBC, Data JDBC, R2DBC, jOOQ, MongoDB, Neo4j, Redis, LDAP 테스트
- Auto-configured REST Clients, Web Clients, REST Docs, Web Services 테스트
- Additional Auto-configuration and Slicing, User Configuration and Slicing, Spock

Test Utilities 페이지, 테스트 자동 구성 애너테이션과 테스트 슬라이스 부록, How-to Guides의 Testing 페이지도 펼치지 않았다. Spring Framework Testing 장의 Mock Objects, TestContext, Spring MVC Test, WebTestClient 본문은 Boot 문서가 가리키는 다음 읽을거리이며, 이번 노트에서는 Boot 테스트 장을 중심으로 적었다.
