# 데이터 접근의 나머지

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/data/index.html
- https://docs.spring.io/spring-boot/reference/data/sql.html
- https://docs.spring.io/spring-boot/reference/data/nosql.html
- https://docs.spring.io/spring-boot/how-to/data-access.html
- https://docs.spring.io/spring-boot/how-to/data-initialization.html
- https://docs.spring.io/spring-boot/how-to/nosql.html

DataSource, JDBC, JPA, Redis·MongoDB 연결의 기본은 [05-data-access.md](05-data-access.md)에 있다. Data 장 입구는 SQL과 NoSQL을 포함한 여러 데이터 기술과 통합된다고만 짧게 적는다.

## JPA의 나머지

`spring-data-envers`가 있으면 JPA 저장소가 Envers 쿼리를 지원하도록 자동 구성된다. 저장소가 `RevisionRepository`를 확장해야 한다.

```java
public interface CountryRepository extends RevisionRepository<Country, Long, Integer>, Repository<Country, Long> {

    Page<Country> findAll(Pageable pageable);
}
```

JPA 데이터베이스는 기본적으로 임베디드 데이터베이스(H2, HSQL, Derby는 deprecated)일 때만 자동으로 만들어진다. 테이블을 만들고 지우려면 `spring.jpa.hibernate.ddl-auto=create-drop`을 쓴다. Hibernate 고유 이름은 `hibernate.hbm2ddl.auto`이고, `spring.jpa.properties.*`로 넘기면 접두사가 빠진 채 EntityManager에 들어간다. DDL 실행은 기본적으로 `ApplicationContext`가 시작된 뒤로 미뤄진다.

웹 애플리케이션에서는 Boot가 기본적으로 `OpenEntityManagerInViewInterceptor`를 등록해 뷰에서 지연 로딩을 허용한다. 원하지 않으면 `spring.jpa.open-in-view=false`다.

## H2 콘솔의 나머지

경로를 바꾸려면 `spring.h2.console.path`를 쓴다. 보안이 켜진 애플리케이션에서 콘솔을 쓰려면 콘솔 경로의 보안을 따로 허용해야 한다. 콘솔은 개발용이다.

## jOOQ

jOOQ는 데이터베이스에서 Java 코드를 만들고, 플루언트 API로 타입 안전한 SQL을 쓰게 한다. 상용판과 오픈소스판 모두 Boot와 쓸 수 있다. jOOQ는 Java 21 이상이 필요하다.

타입 안전 쿼리를 쓰려면 스키마에서 클래스를 생성한다. `jooq-codegen-maven`을 쓰고 `spring-boot-starter-parent`를 쓰면 플러그인 `<version>`을 생략할 수 있다. `DSLContext`는 자동 구성되며 주입해 쓴다. SQL 방언은 쓰는 데이터베이스에 맞게 자동으로 고른다. 더 바꾸려면 `DefaultConfigurationCustomizer` 같은 커스터마이저를 둔다.

## R2DBC

R2DBC는 관계형 데이터베이스에 논블로킹 API를 제공한다. 연결은 `DataSource`에 해당하는 `ConnectionFactory`가 준다. 설정은 `spring.r2dbc.*`다.

```properties
spring.r2dbc.url=r2dbc:postgresql://localhost/test
spring.r2dbc.username=dbuser
spring.r2dbc.password=dbpass
```

드라이버 클래스 이름은 필요 없다. Boot가 R2DBC의 Connection Factory 검색으로 드라이버를 얻는다. 적어도 URL은 지정해야 한다. 임베디드 데이터베이스도 지원한다. `DatabaseClient`와 Spring Data R2DBC 저장소는 필요한 의존성이 있으면 자동 구성된다. 저장소 위치는 `@EnableR2dbcRepositories`로 바꿀 수 있다.

## Redis와 MongoDB의 나머지

Redis 연결은 `spring.data.redis.*`다. 호스트, 포트, 암호, 데이터베이스 번호를 지정한다. Lettuce와 Jedis 풀 설정도 있다. 메시지 수신은 `RedisMessageListenerContainer`와 리스너 어댑터로 구성한다. Boot는 수신 컨테이너를 자동으로 만들어 주지는 않으며, 문서가 직접 빈을 등록하는 예를 보여 준다.

MongoDB는 `spring.mongodb.uri` 또는 호스트·포트·데이터베이스 프로퍼티로 연결한다. `MongoTemplate`은 자동 구성되며 주입해 쓴다. Spring Data MongoDB 저장소는 자동 구성 패키지에서 찾고, `@EnableMongoRepositories`로 위치를 바꾼다.

## Neo4j, Elasticsearch, Cassandra, Couchbase, LDAP

Neo4j는 `spring.neo4j.uri`, `authentication.username`, `authentication.password`로 연결한다. Spring Data Neo4j 저장소는 자동 구성 패키지에서 찾는다.

Elasticsearch는 REST 클라이언트로 연결하거나 Spring Data Elasticsearch를 쓴다. 연결은 `spring.elasticsearch.uris` 등이다. 저장소는 Spring Data Elasticsearch가 클래스패스에 있을 때 자동 구성된다.

Cassandra는 `spring.cassandra.contact-points`, `local-datacenter`, `keyspace-name`으로 연결한다. Spring Data Cassandra 저장소는 자동 구성된다.

Couchbase는 `spring.couchbase.connection-string`, 사용자 이름, 암호로 연결한다. Spring Data Couchbase 저장소는 자동 구성된다.

LDAP는 `spring.ldap.urls`, 사용자 이름, 암호로 연결한다. SSL 설정도 있다. Spring Data LDAP 저장소와, 개발용 임베디드 인메모리 LDAP 서버를 쓸 수 있다. 임베디드 서버는 `spring.ldap.embedded.*`로 구성한다.

목록에 없는 Spring Data 프로젝트는 직접 구성하고, 해당 프로젝트 레퍼런스를 보라고 Boot 문서가 안내한다.

## 데이터 how-to

[Data Access how-to](https://docs.spring.io/spring-boot/how-to/data-access.html)는 사용자 정의 `DataSource` 구성, 두 개의 `DataSource`, JPA 속성 변경, Hibernate 네이밍 전략, Querydsl 같은 질문을 다룬다. 사용자 정의 `DataSource`는 `DataSourceBuilder`로 만든다.

```java
@Bean
@ConfigurationProperties("app.datasource")
public DataSource dataSource() {
    return DataSourceBuilder.create().build();
}
```

두 데이터 소스가 필요하면 각각 빈을 두고, 하나에 `@Primary`를 붙이거나 `@ConfigurationProperties` 접두사를 나눈다.

[Database Initialization](https://docs.spring.io/spring-boot/how-to/data-initialization.html)은 `schema.sql`과 `data.sql`로 JDBC 데이터베이스를 초기화하는 방법, Hibernate로 초기화하는 방법, Flyway, Liquibase를 다룬다. 임베디드 데이터베이스가 아니면 `spring.sql.init.mode=always`가 필요할 수 있다. Flyway는 `spring-boot-starter-flyway`, 마이그레이션은 `classpath:db/migration`이다. Liquibase 변경 로그 기본 위치는 `classpath:/db/changelog/db.changelog-master.yaml`이다.

[NoSQL how-to](https://docs.spring.io/spring-boot/how-to/nosql.html)는 Redis를 캐시로 쓰는 짧은 안내처럼, NoSQL 사용 중 자주 나오는 질문을 다룬다. 본문이 짧고, 연결의 중심 설명은 NoSQL 장에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 각 NoSQL 저장소의 연결 프로퍼티 표 전체와 저장소 인터페이스 예 전체
- jOOQ 코드 생성 플러그인 설정의 나머지 줄
- How-to Data Access의 질문별 예 전체. 페이지에서 해당 질문을 연다.
- Spring Data, Hibernate, jOOQ 제품 레퍼런스. Boot 문서가 더 읽을 곳으로 가리키는 별도 문서다.
