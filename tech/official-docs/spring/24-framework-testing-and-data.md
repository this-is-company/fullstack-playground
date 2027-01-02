# Framework 테스트와 데이터 접근

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-framework/reference/testing.html
- https://docs.spring.io/spring-framework/reference/testing/unit.html
- https://docs.spring.io/spring-framework/reference/testing/annotations.html
- https://docs.spring.io/spring-framework/reference/testing/testcontext-framework.html
- https://docs.spring.io/spring-framework/reference/testing/spring-mvc-test.html
- https://docs.spring.io/spring-framework/reference/testing/webtestclient.html
- https://docs.spring.io/spring-framework/reference/data-access.html
- https://docs.spring.io/spring-framework/reference/data-access/transaction.html
- https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html
- https://docs.spring.io/spring-framework/reference/data-access/dao.html
- https://docs.spring.io/spring-framework/reference/data-access/jdbc.html
- https://docs.spring.io/spring-framework/reference/data-access/r2dbc.html
- https://docs.spring.io/spring-framework/reference/data-access/orm.html
- https://docs.spring.io/spring-framework/reference/data-access/oxm.html

Boot 쪽 테스트와 데이터 접근은 [06-testing.md](06-testing.md), [05-data-access.md](05-data-access.md), [21-testing-advanced.md](21-testing-advanced.md)에 있다. Testing 입구는 통합 테스트와 단위 테스트의 모범 사례를 다루고, IoC가 테스트를 쉽게 만든다고 적는다. Data Access 입구는 트랜잭션, 데이터 접근 프레임워크를 다룬다고 적는다.

## 단위 테스트와 Mock

의존성 주입을 쓰면 컨테이너 없이 `new`로 객체를 만들고 JUnit으로 테스트할 수 있다. 서비스는 저장소 인터페이스를 스텁이나 목으로 바꿔 영속 저장소 없이 시험한다. Framework는 웹과 JNDI를 위한 mock 객체도 제공한다. `MockHttpServletRequest`, `MockHttpServletResponse`, `MockHttpSession`이 그 예다. 단위 테스트는 인프라를 띄우지 않으므로 빠르다.

## TestContext와 애너테이션

통합 테스트는 TestContext Framework가 맡는다. 테스트 클래스에 Spring 컨텍스트를 로드하고, 테스트 사이에 컨텍스트를 캐시하며, 의존성을 주입한다. JUnit Jupiter에서는 `@ExtendWith(SpringExtension.class)`가 연결한다. Boot의 `@SpringBootTest`에는 이미 이 확장이 붙어 있다.

자주 쓰는 애너테이션은 다음과 같다.

| 애너테이션 | 용도 |
| --- | --- |
| `@ContextConfiguration` | 설정 클래스, XML, 초기화기 |
| `@ActiveProfiles` | 활성 프로파일 |
| `@TestPropertySource` | 테스트 프로퍼티 |
| `@DirtiesContext` | 컨텍스트를 다시 로드 |
| `@Transactional` | 테스트 트랜잭션과 기본 롤백 |
| `@Rollback` / `@Commit` | 롤백 여부 |
| `@Sql` | 테스트 전후 SQL 실행 |
| `@MockitoBean` / `@MockitoSpyBean` | 컨텍스트 빈을 목·스파이로 교체 |
| `@RecordApplicationEvents` | 발행된 이벤트 기록 |

설정은 Java `@Configuration`, XML, 초기화기를 섞을 수 있다. 웹 테스트는 `@WebAppConfiguration` 또는 Boot의 웹 테스트 애너테이션으로 목 웹 환경을 만든다. 컨텍스트 계층, 병렬 실행, 실패 임계값도 TestContext 장에 있다.

## Spring MVC Test와 WebTestClient

Spring MVC Test의 `MockMvc`는 서버를 띄우지 않고 `DispatcherServlet`에 요청을 보낸다. `MockMvcBuilders.standaloneSetup(controller)` 또는 `webAppContextSetup(context)`로 만든다. `perform`, `andExpect`로 상태, 본문, JSON 경로를 단언한다. Boot에서는 `@AutoConfigureMockMvc`가 `MockMvc`를 준비한다.

`WebTestClient`는 `WebClient`를 감싼 테스트용 HTTP 클라이언트다. 살아 있는 서버에 연결할 수도 있고, 컨트롤러에 묶어 서버 없이 MVC·WebFlux를 시험할 수도 있다. 응답은 `expectStatus()`, `expectBody()`로 검증한다.

```java
webTestClient.get().uri("/persons/1")
    .exchange()
    .expectStatus().isOk()
    .expectBody(Person.class);
```

## 트랜잭션

Framework의 트랜잭션 지원은 JTA, JDBC, Hibernate, JPA에 같은 프로그래밍 모델을 주고, 선언적 트랜잭션과 더 단순한 프로그램 방식 API를 제공한다.

선언적의 중심은 `@Transactional`이다. 클래스에 붙이면 모든 public 메서드에 적용되고, 메서드에 붙이면 그 메서드에 적용된다. Jakarta의 `jakarta.transaction.Transactional`도 대신 쓸 수 있다.

```java
@Transactional
public class DefaultFooService implements FooService {
    public void insertFoo(Foo foo) {
        // ...
    }
}
```

기본 롤백은 런타임 예외와 오류에서 일어난다. 검사 예외에서도 롤백하려면 `rollbackFor`를 쓴다. 전파는 `REQUIRED`(기본), `REQUIRES_NEW`, `NESTED` 등이다. 격리 수준, 읽기 전용, 타임아웃도 속성으로 정한다. `@Transactional`은 프록시로 동작하므로, 같은 클래스 안의 자기 호출에는 적용되지 않는다.

프로그램 방식은 `TransactionTemplate` 또는 `PlatformTransactionManager`를 쓴다. 선언적이 대부분의 경우에 맞고, 세밀한 제어가 필요할 때 프로그램 방식을 쓴다. 트랜잭션 이벤트는 `@TransactionalEventListener`다.

## DAO, JDBC, R2DBC, ORM, XML

DAO 지원은 데이터 접근 예외를 `DataAccessException` 계층으로 바꾸고, `@Repository`가 그 변환의 표시가 되게 한다.

JDBC는 `DataSource`에서 연결을 얻고, `JdbcTemplate` 또는 `JdbcClient`로 SQL을 실행한다. `JdbcClient`의 예는 다음과 같다.

```java
jdbcClient.sql("select id, name from customer where id = :id")
    .param("id", id)
    .query(Customer.class)
    .single();
```

이름 있는 파라미터, 배치 갱신, 생성 키, 호출 가능 문도 JDBC 장에 있다. 임베디드 데이터베이스는 테스트와 개발에 쓴다. Boot의 DataSource 자동 구성은 [05-data-access.md](05-data-access.md)에 있다.

R2DBC는 논블로킹 관계형 접근이다. `ConnectionFactory`와 `DatabaseClient`를 쓰고, 결과는 `Mono`와 `Flux`다.

ORM 장은 Hibernate와 JPA를 Spring에 연결하는 방법을 다룬다. `LocalContainerEntityManagerFactoryBean`과 `JpaTransactionManager`가 중심이다. Boot에서는 이 구성을 자동 구성이 대신한다. XML 마샬링(OXM)은 객체와 XML을 `Marshaller`/`Unmarshaller`로 바꾼다. HTTP 메시지 변환과 웹 서비스에서 쓰인다.

Data Access Appendix는 관련 스키마와 참고를 모은다.

## 이 노트에서 펼치지 않은 공식 페이지

- TestContext의 XML 설정, 컨텍스트 계층, AOT 테스트의 세부 페이지
- 트랜잭션의 XML `<tx:advice>` 설정과 AspectJ 방식
- JDBC의 객체 매핑 클래스와 파라미터 처리의 세부 페이지
- ORM의 Hibernate 전용 API 세부. Boot 사용자는 JPA 자동 구성을 먼저 본다.
