# 테스트의 나머지

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/testing/index.html
- https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html
- https://docs.spring.io/spring-boot/reference/testing/test-utilities.html
- https://docs.spring.io/spring-boot/reference/testing/testcontainers.html
- https://docs.spring.io/spring-boot/appendix/test-auto-configuration/index.html
- https://docs.spring.io/spring-boot/appendix/test-auto-configuration/slices.html
- https://docs.spring.io/spring-boot/how-to/testing.html

`@SpringBootTest`, MockMvc, `@WebMvcTest`, `@DataJpaTest`, Testcontainers의 기본은 [06-testing.md](06-testing.md)에 있다. Testing 입구는 Boot가 애플리케이션 테스트를 위한 유틸리티와 애너테이션을 제공한다고 짧게 적는다.

## 실행 중인 서버와 클라이언트

`@SpringBootTest(webEnvironment = RANDOM_PORT)` 또는 `DEFINED_PORT`이면 실제 서버가 뜬다. 포트는 `@LocalServerPort`로 받는다. 관리 포트가 다르면 `@LocalManagementPort`를 쓴다.

`RestTestClient`는 `@AutoConfigureRestTestClient`로 준비한다. 목 환경에서는 MockMvc에 연결되고, 실행 중인 서버에서는 실제 포트로 요청한다. `WebTestClient`는 `@AutoConfigureWebTestClient`다. 각각의 커스터마이즈는 `RestTestClientBuilderCustomizer`, `WebTestClientBuilderCustomizer` 빈으로 한다.

애플리케이션 인자는 `@SpringBootTest(args = "--app.test=one")`처럼 넘긴다.

## JMX, 관측, 메트릭, 추적

테스트에서 JMX를 쓰려면 `@SpringBootTest`와 함께 MBean 서버가 필요하면 `spring.jmx.enabled=true`를 둔다. 테스트 기본값은 JMX를 끄는 쪽일 수 있으므로, 필요한 테스트에서 켠다.

관측, 메트릭, 추적을 테스트하려면 해당 자동 구성을 테스트 컨텍스트에 포함하고, `ObservationRegistry`, `MeterRegistry`, 추적 관련 빈을 주입해 단언한다. 테스트 장은 각 기술의 테스트용 접근 방법을 짧은 절로 안내한다.

## 슬라이스 테스트의 나머지

자동 구성된 슬라이스는 JSON, WebFlux, GraphQL, Cassandra, Couchbase, Elasticsearch, JDBC, Data JDBC, R2DBC, jOOQ, MongoDB, Neo4j, Redis, LDAP, REST 클라이언트, 웹 클라이언트, REST Docs, 웹 서비스에도 있다.

| 애너테이션 | 보는 것 |
| --- | --- |
| `@JsonTest` | JSON 직렬화 |
| `@WebFluxTest` | WebFlux 컨트롤러 |
| `@GraphQlTest` | GraphQL 컨트롤러 |
| `@JdbcTest` | JDBC |
| `@DataJdbcTest` | Spring Data JDBC |
| `@DataR2dbcTest` | R2DBC |
| `@JooqTest` | jOOQ |
| `@DataMongoTest` | MongoDB |
| `@RestClientTest` | REST 클라이언트 |
| `@WebServiceServerTest` / `@WebServiceClientTest` | 웹 서비스 |

한 테스트에 `@…Test`를 여러 개 쓰지 않는다. 다른 슬라이스가 필요하면 `@AutoConfigure…`를 더한다. 사용자 `@Configuration`을 슬라이스에 넣는 방법과 추가 슬라이스를 만드는 방법도 테스트 장에 있다. Spock을 쓰면 `@SpringBootTest`와 함께 Spock 명세를 쓸 수 있다.

## 테스트 유틸리티

`ConfigDataApplicationContextInitializer`는 `@SpringBootTest`의 전체 기능 없이 `application.properties`를 로드한다.

```java
@ContextConfiguration(classes = Config.class, initializers = ConfigDataApplicationContextInitializer.class)
class MyConfigFileTests {
}
```

`OutputCaptureExtension`은 콘솔 출력을 잡는다. JUnit Jupiter에서 `@ExtendWith(OutputCaptureExtension.class)`를 쓰고 `CapturedOutput`을 테스트 메서드 인자로 받는다. `TestPropertyValues`는 테스트용 프로퍼티를 `Environment`에 넣는다.

## Testcontainers의 나머지

JUnit Extension으로 쓰려면 `@Testcontainers`와 `@Container`를 쓰고, 연결은 `@ServiceConnection`으로 Boot에 알린다. 컨테이너 설정을 인터페이스로 가져오는 방식, 빈으로 관리되는 컨테이너의 생명주기, SSL이 있는 서비스 연결, `@DynamicPropertySource`로 연결 프로퍼티를 직접 넣는 방법이 이어진다. 서비스 연결이 있으면 동적 프로퍼티보다 서비스 연결이 우선한다.

## 테스트 자동 구성 부록

[Test Auto-configuration Annotations](https://docs.spring.io/spring-boot/appendix/test-auto-configuration/index.html)는 슬라이스용 `@…Test` 애너테이션을 설명한다. 입구 문장은 짧고, 각 애너테이션이 무엇을 자동 구성하는지는 그 부록과 Testing Spring Boot Applications 장에 있다.

[Test Slices](https://docs.spring.io/spring-boot/appendix/test-auto-configuration/slices.html)는 슬라이스마다 포함되는 자동 구성을 나열한다. 목록의 성격이 강하고, 슬라이스를 고르는 사용법은 테스트 장에 있다.

## How-to

[Testing how-to](https://docs.spring.io/spring-boot/how-to/testing.html)는 전체 애플리케이션 테스트, 웹 계층만 테스트, Data JPA 테스트, 사용자 정의 테스트 구성 로드처럼 자주 묻는 질문을 짧게 답한다. 본 설명은 테스트 장에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 슬라이스별 자동 구성 목록의 개별 행
- 각 저장소 슬라이스 절의 예 전체
- Spring Framework Testing 장. [24-framework-testing-and-data.md](24-framework-testing-and-data.md)에서 다룬다.
