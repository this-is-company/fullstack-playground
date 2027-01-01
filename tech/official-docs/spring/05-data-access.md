# 데이터 접근

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/data/index.html
- https://docs.spring.io/spring-boot/reference/data/sql.html
- https://docs.spring.io/spring-boot/reference/data/nosql.html

데이터 장 입구는 Spring Boot가 SQL과 NoSQL을 포함한 여러 데이터 기술과 통합된다고만 짧게 적는다. 실제 사용법은 SQL Databases와 Working with NoSQL Technologies 페이지에 있다.

## SQL 데이터베이스

Spring Framework는 `JdbcClient`나 `JdbcTemplate`을 쓰는 직접 JDBC부터 Hibernate 같은 객체 관계 매핑까지 SQL 데이터베이스를 폭넓게 지원한다. Spring Data는 인터페이스에서 `Repository` 구현을 만들고, 메서드 이름에서 쿼리를 만드는 기능을 더한다.

### DataSource 구성

Java의 `DataSource`는 데이터베이스 연결을 다루는 표준 방법이다. 전통적으로 `DataSource`는 `URL`과 자격 증명으로 연결을 맺는다. 더 고급 예는 How-to Guides의 Configure a Custom DataSource 절에 있으며, 이 노트에서는 그 how-to 본문을 펼치지 않았다.

인메모리 임베디드 데이터베이스는 개발에 편하다. 영속 저장소가 아니므로 시작할 때 데이터를 넣고, 끝날 때 버려질 것을 전제한다. Boot는 임베디드 H2, HSQL, Derby(deprecated)를 자동 구성할 수 있다. 연결 URL은 필요 없고, 쓰려는 임베디드 데이터베이스의 빌드 의존성만 넣으면 된다. 임베디드 데이터베이스가 클래스패스에 여러 개면 `spring.datasource.embedded-database-connection`으로 고른다. 값을 `none`으로 두면 임베디드 데이터베이스 자동 구성을 끈다.

임베디드 데이터베이스가 자동 구성되려면 `spring-jdbc` 의존성이 필요하다. `spring-boot-starter-data-jpa`를 쓰면 그 의존성이 전이적으로 들어온다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.hsqldb</groupId>
    <artifactId>hsqldb</artifactId>
    <scope>runtime</scope>
</dependency>
```

테스트에서 이 기능을 쓰면, 애플리케이션 컨텍스트가 여러 개여도 테스트 스위트 전체가 같은 데이터베이스를 재사용할 수 있다. 컨텍스트마다 별도 임베디드 데이터베이스를 쓰려면 `spring.datasource.generate-unique-name`을 `true`로 둔다.

임베디드 데이터베이스의 연결 URL을 직접 구성하면, 데이터베이스의 자동 종료를 꺼야 한다. H2는 `DB_CLOSE_ON_EXIT=FALSE`를 쓰고, HSQLDB는 `shutdown=true`를 쓰지 않는다. 그래야 Boot가 데이터베이스를 닫는 시점을 제어한다.

운영 데이터베이스 연결도 풀링 `DataSource`로 자동 구성할 수 있다. 설정은 `spring.datasource.*` 외부 설정 프로퍼티가 제어한다.

```
spring.datasource.url=jdbc:mysql://localhost/test
spring.datasource.username=dbuser
spring.datasource.password=dbpass
```

```yaml
spring:
  datasource:
    url: "jdbc:mysql://localhost/test"
    username: "dbuser"
    password: "dbpass"
```

적어도 `spring.datasource.url`은 지정해야 한다. 그렇지 않으면 Boot는 임베디드 데이터베이스를 자동 구성하려 한다. 대부분의 데이터베이스는 URL에서 JDBC 드라이버 클래스를 추론한다. 특정 클래스가 필요하면 `spring.datasource.driver-class-name`을 쓴다. 풀링 `DataSource`를 만들려면 유효한 `Driver` 클래스를 확인할 수 있어야 한다. `spring.datasource.driver-class-name=com.mysql.jdbc.Driver`를 적으면 그 클래스를 로드할 수 있어야 한다.

구현별 설정은 `spring.datasource.hikari.*`, `spring.datasource.tomcat.*`, `spring.datasource.dbcp2.*`, `spring.datasource.oracleucp.*` 접두사로 조정한다.

연결 풀은 다음 순서로 고른다.

1. HikariCP가 있으면 성능과 동시성 때문에 항상 HikariCP를 고른다.
2. 없으면 Tomcat 풀링 `DataSource`를 쓴다.
3. 없으면 Commons DBCP2를 쓴다.
4. 위 셋이 없고 Oracle UCP가 있으면 그것을 쓴다.

`spring-boot-starter-jdbc`나 `spring-boot-starter-data-jpa`를 쓰면 HikariCP 의존성이 자동으로 들어온다. 이 알고리즘을 건너뛰고 풀을 지정하려면 `spring.datasource.type`을 설정한다. Tomcat 컨테이너에서 실행하면 `tomcat-jdbc`가 기본으로 제공되므로 이 설정이 특히 중요하다고 문서가 적는다. 자기 `DataSource` 빈을 정의하면 자동 구성은 일어나지 않는다.

애플리케이션 서버의 JNDI `DataSource`를 쓰려면 `spring.datasource.url` 대신 `spring.datasource.jndi-name`을 쓸 수 있다.

```
spring.datasource.jndi-name=java:jboss/datasources/customers
```

풀링 `DataSource`가 자동 구성되면 `spring.datasource.connection-fetch`를 `lazy`로 두어, JDBC 연결을 가능한 늦게 가져오는 프록시로 감쌀 수 있다.

### JdbcTemplate과 JdbcClient

`JdbcTemplate`과 `NamedParameterJdbcTemplate`은 자동 구성되며, 다른 빈에 바로 주입할 수 있다.

```java
@Component
public class MyBean {

    private final JdbcTemplate jdbcTemplate;

    public MyBean(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
}
```

템플릿의 일부 속성은 `spring.jdbc.template.*`로 바꾼다. 예를 들어 `spring.jdbc.template.max-rows=500`이다. SQL 예외 변환을 조정하려면 자기 `SQLExceptionTranslator` 빈을 정의하면 자동 구성된 `JdbcTemplate`에 연결된다. `NamedParameterJdbcTemplate`은 같은 `JdbcTemplate` 인스턴스를 재사용한다. `JdbcTemplate`이 둘 이상이고 primary 후보가 없으면 `NamedParameterJdbcTemplate`은 자동 구성되지 않는다.

`JdbcClient`는 `NamedParameterJdbcTemplate`이 있으면 자동 구성된다.

```java
@Component
class MyBean {
    private final JdbcClient jdbcClient;

    MyBean(JdbcClient jdbcClient) {
        this.jdbcClient = jdbcClient;
    }

    void doSomething() {
        jdbcClient.sql("delete from customer").update();
    }
}
```

위 `doSomething`의 호출은 공식 Kotlin 예에 나온 `jdbcClient.sql("delete from customer").update()`를 Java 형태로 옮긴 것이다. 기반 `JdbcTemplate`을 자동 구성에 맡기면 `spring.jdbc.template.*` 맞춤도 클라이언트에 반영된다.

### JPA와 Spring Data JPA

JPA는 객체를 관계형 데이터베이스에 매핑하는 표준 기술이다. `spring-boot-starter-data-jpa`는 Hibernate, Spring Data JPA, Spring ORM을 가져온다. 문서는 JPA와 Spring Data의 세부를 여기서 깊게 다루지 않는다고 적고, spring.io의 Accessing Data with JPA 가이드와 Spring Data JPA, Hibernate 레퍼런스를 보라고 한다.

전통적으로 JPA 엔티티는 `persistence.xml`에 적는다. Boot에서는 그 파일이 필요 없고 엔티티 스캔을 쓴다. 기본으로는 자동 구성 패키지를 스캔한다. `@Entity`, `@Embeddable`, `@MappedSuperclass`가 붙은 클래스를 대상으로 본다.

```java
@Entity
public class City implements Serializable {

    @Id
    @GeneratedValue
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String state;

    protected City() {
        // no-args constructor required by JPA spec
    }

    public City(String name, String state) {
        this.name = name;
        this.state = state;
    }
}
```

엔티티 스캔 위치는 `@EntityScan`으로 바꿀 수 있다.

Spring Data JPA 저장소는 데이터에 접근하려고 정의하는 인터페이스다. JPA 쿼리는 메서드 이름에서 자동으로 만들어진다. `CityRepository`가 `findAllByState(String state)`를 선언하면 주어진 주의 모든 도시를 찾는다. 더 복잡한 쿼리는 Spring Data의 `Query` 애너테이션을 붙인다. 저장소는 보통 `Repository`나 `CrudRepository`를 확장한다. 자동 구성을 쓰면 자동 구성 패키지에서 저장소를 찾는다. 위치는 `@EnableJpaRepositories`로 바꿀 수 있다.

```java
public interface CityRepository extends Repository<City, Long> {

    Page<City> findAll(Pageable pageable);

    City findByNameAndStateAllIgnoringCase(String name, String state);
}
```

저장소 부트스트랩 모드는 default, deferred, lazy다. deferred나 lazy를 쓰려면 `spring.data.jpa.repositories.bootstrap-mode`를 `deferred` 또는 `lazy`로 둔다. deferred나 lazy를 쓸 때는 애플리케이션 컨텍스트 부트스트랩이 끝난 뒤에 JPA 인프라에 접근해야 한다.

### Spring Data JDBC와 H2 콘솔

Spring Data는 JDBC용 저장소 지원을 포함하고, `CrudRepository` 메서드의 SQL을 자동 생성한다. 더 고급 쿼리에는 `@Query`가 있다. 필요한 의존성이 클래스패스에 있으면 Boot가 Spring Data JDBC 저장소를 자동 구성한다. 의존성은 `spring-boot-starter-data-jdbc` 하나로 넣을 수 있다. 설정을 직접 제어하려면 `@EnableJdbcRepositories`나 `AbstractJdbcConfiguration` 하위 클래스를 추가한다.

H2의 브라우저 콘솔은 다음 조건이 맞으면 자동 구성된다.

- 서블릿 기반 웹 애플리케이션이다.
- `org.springframework.boot:spring-boot-h2console`이 클래스패스에 있다.
- Spring Boot 개발자 도구를 쓴다.

개발자 도구 없이 콘솔을 쓰려면 `spring.h2.console.enabled`를 `true`로 둘 수 있다. H2 콘솔은 개발 중에만 쓰도록 의도되어 있다.

## NoSQL

Spring Data는 Cassandra, Couchbase, Elasticsearch, LDAP, MongoDB, Neo4j, Redis를 포함한 NoSQL 기술에 접근하는 프로젝트를 제공한다. Boot는 이 기술들에 자동 구성을 제공한다. 목록에 없는 다른 프로젝트는 직접 구성해야 하며, spring.io/projects/spring-data의 해당 레퍼런스를 보라고 한다.

### Redis

Redis는 캐시, 메시지 브로커, 기능이 많은 키-값 저장소다. Boot는 Lettuce와 Jedis 클라이언트, 그리고 그 위의 Spring Data Redis 추상화에 기본 자동 구성을 제공한다. 의존성은 `spring-boot-starter-data-redis`로 모은다. 기본 클라이언트는 Lettuce다. 그 스타터는 전통 애플리케이션과 반응형 애플리케이션을 함께 다룬다. 반응형 지원의 일관성을 위해 `spring-boot-starter-data-redis-reactive`도 제공한다.

자동 구성된 `RedisConnectionFactory`, `StringRedisTemplate`, 또는 `RedisTemplate`을 다른 Spring 빈처럼 주입할 수 있다.

Redis 메시지 수신, 연결 세부 프로퍼티, 나머지 저장소별 저장소 인터페이스 예는 이 노트에서 펼치지 않았다.

### MongoDB

MongoDB는 테이블 대신 JSON과 비슷한 스키마를 쓰는 문서 데이터베이스다. Boot는 `spring-boot-starter-data-mongodb`와 `spring-boot-starter-data-mongodb-reactive` 스타터를 포함해 MongoDB 작업을 돕는다.

MongoDB 데이터베이스에 접근하려면 자동 구성된 `MongoDatabaseFactory`를 주입할 수 있다. 기본값은 `mongodb://localhost/test`의 MongoDB 서버에 연결하려 한다.

`MongoTemplate`과 Spring Data MongoDB 저장소 절, 그리고 Neo4j, Elasticsearch, Cassandra, Couchbase, LDAP 절의 본문은 이 노트에서 펼치지 않았다.

## 이 노트에서 펼치지 않은 공식 페이지와 절

SQL Databases 페이지에서 본문을 펼치지 않은 절:

- Spring Data Envers Repositories
- Creating and Dropping JPA Databases
- Open EntityManager in View
- Changing the H2 Console’s Path, Accessing the H2 Console in a Secured Application
- Using jOOQ와 그 아래 Code Generation, Using DSLContext, jOOQ SQL Dialect, Customizing jOOQ
- Using R2DBC와 그 아래 Embedded Database Support, Using DatabaseClient, Spring Data R2DBC Repositories

NoSQL 페이지에서 본문을 펼치지 않은 절:

- Redis의 Receiving a Message와 연결 예의 나머지
- MongoDB의 MongoTemplate, Spring Data MongoDB Repositories
- Neo4j, Elasticsearch, Cassandra, Couchbase, LDAP의 연결과 저장소 절 전체

How-to Guides의 Data Access, Database Initialization, NoSQL 페이지도 펼치지 않았다. Spring Data와 Hibernate의 개별 레퍼런스는 Boot 문서가 더 읽을 곳으로 가리키며, 이번 요청의 범위인 Boot 문서와 Boot 사용자가 필요한 Framework 조각 밖이라 본문을 열지 않았다.
