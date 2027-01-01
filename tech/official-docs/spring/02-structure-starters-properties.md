# 프로젝트 구조, 스타터, 애플리케이션 프로퍼티와 YAML

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html
- https://docs.spring.io/spring-boot/reference/using/build-systems.html
- https://docs.spring.io/spring-boot/reference/features/external-config.html
- https://docs.spring.io/spring-boot/reference/features/profiles.html

## 코드 구조

Spring Boot는 특정 코드 배치를 요구하지 않는다. 다만 도움이 되는 모범 사례가 있다.

`package` 선언이 없는 클래스는 기본 패키지에 속한다. 기본 패키지는 피하는 것이 좋다. `@ComponentScan`, `@ConfigurationPropertiesScan`, `@EntityScan`, `@SpringBootApplication`을 쓰는 Boot 애플리케이션에서는 모든 jar의 모든 클래스를 읽게 될 수 있다. 문서는 역도메인 이름, 예를 들어 `com.example.project`를 쓰라고 권한다.

메인 애플리케이션 클래스는 다른 클래스보다 위의 루트 패키지에 두는 것이 좋다. `@SpringBootApplication`은 흔히 메인 클래스에 두고, 특정 항목의 기본 검색 패키지를 암시적으로 정한다. JPA 애플리케이션이면 `@SpringBootApplication`이 붙은 클래스의 패키지에서 `@Entity`를 찾는다. 루트 패키지를 쓰면 컴포넌트 스캔도 자기 프로젝트에만 적용된다.

전형적인 배치는 다음과 같다.

```
com
 +- example
     +- myapplication
         +- MyApplication.java
         |
         +- customer
         |   +- Customer.java
         |   +- CustomerController.java
         |   +- CustomerService.java
         |   +- CustomerRepository.java
         |
         +- order
             +- Order.java
             +- OrderController.java
             +- OrderService.java
             +- OrderRepository.java
```

도메인 기준으로 구조를 강제하려면 Spring Modulith를 보라고 문서가 안내한다. Modulith 본문은 이 노트에서 펼치지 않았다.

## 빌드 시스템과 의존성 관리

Maven Central에 게시된 산출물을 쓸 수 있고 의존성 관리를 지원하는 빌드 시스템을 고르라고 강하게 권한다. Maven 또는 Gradle을 권한다. Ant로도 동작시킬 수는 있지만 지원이 두텁지 않다고 한다.

각 Spring Boot 릴리스는 지원하는 의존성의 정리된 목록을 제공한다. 그 목록에 있는 의존성은 빌드 설정에 버전을 적지 않아도 Boot가 관리한다. Boot 자체를 올리면 그 의존성도 일관되게 올라간다. 필요하면 버전을 직접 적어 Boot의 권장을 덮을 수 있다. 이 목록은 Maven과 Gradle 모두에서 쓸 수 있는 BOM `spring-boot-dependencies`로도 제공된다.

각 Boot 릴리스는 Spring Framework의 기준 버전과 연결된다. Framework 버전은 직접 지정하지 말라고 강하게 권한다.

Maven 플러그인과 Gradle 플러그인의 상세 레퍼런스는 빌드 시스템 페이지가 별도 문서로 안내한다. Ant+Ivy 예와 `spring-boot-antlib`는 이 노트에서 펼치지 않았다.

## 스타터

스타터는 애플리케이션에 넣을 수 있는 편리한 의존성 서술자다. 예제 코드를 뒤져 의존성 서술자를 복사하지 않아도, 필요한 Spring과 관련 기술을 한곳에서 가져온다. Spring과 JPA로 데이터베이스에 접근하려면 `spring-boot-starter-data-jpa`를 넣으면 된다.

공식 스타터 이름은 `spring-boot-starter-*` 패턴을 따른다. `*`는 애플리케이션의 종류다. 서드파티 스타터는 `spring-boot`로 시작하면 안 되고, 그 이름은 공식 산출물에 예약되어 있다. `thirdpartyproject`라면 보통 `thirdpartyproject-spring-boot-starter`처럼 짓는다.

학습에 자주 쓰는 공식 스타터는 다음과 같다. 전체 표는 빌드 시스템 페이지에 있다.

| 이름 | 문서가 적는 쓰임 |
| --- | --- |
| `spring-boot-starter` | 자동 구성, 로깅, YAML을 포함한 코어 스타터 |
| `spring-boot-starter-classic` | 전체 자동 구성, 로깅, YAML을 포함한 코어 classic 스타터 |
| `spring-boot-starter-webmvc` | Spring MVC와 Tomcat |
| `spring-boot-starter-webflux` | WebFlux와 Reactor Netty |
| `spring-boot-starter-validation` | Hibernate Validator를 쓰는 Java Bean Validation |
| `spring-boot-starter-jdbc` | HikariCP 커넥션 풀을 쓰는 JDBC |
| `spring-boot-starter-data-jpa` | Hibernate를 쓰는 Spring Data JPA |
| `spring-boot-starter-data-jdbc` | Spring Data JDBC |
| `spring-boot-starter-test` | JUnit Jupiter, Hamcrest, Mockito 등을 포함한 테스트 스타터 |
| `spring-boot-starter-actuator` | 모니터링과 관리를 위한 운영 준비 기능 |

`spring-boot-starter-web`은 Spring MVC로 웹과 REST 애플리케이션을 만드는 스타터이며 Tomcat을 기본 임베디드 컨테이너로 쓴다. 문서는 이 스타터를 `spring-boot-starter-webmvc`를 위해 deprecated로 표시한다.

운영 준비 스타터로는 `spring-boot-starter-actuator`가 있다. 웹 서버나 로깅 구현을 바꾸기 위한 기술 스타터에는 `spring-boot-starter-tomcat-runtime`, `spring-boot-starter-jetty-runtime`, `spring-boot-starter-logging`, `spring-boot-starter-logback`, `spring-boot-starter-log4j2`가 있다. 교체 방법의 how-to 본문은 이 노트에서 펼치지 않았다.

## 외부화 설정

같은 애플리케이션 코드를 다른 환경에서 쓰려면 설정을 밖으로 뺀다. Java 프로퍼티 파일, YAML 파일, 환경 변수, 명령줄 인자를 쓸 수 있다.

프로퍼티 값은 `@Value`로 빈에 직접 주입하거나, Spring `Environment`로 읽거나, `@ConfigurationProperties`로 구조화된 객체에 바인딩한다.

Boot는 뒤쪽 속성 소스가 앞쪽 값을 덮도록 `PropertySource` 순서를 둔다. 문서가 적은 큰 순서는 다음과 같다. 테스트와 Devtools 항목을 포함한 전체 목록은 외부화 설정 페이지에 있다.

1. `SpringApplication.setDefaultProperties`로 지정한 기본 프로퍼티
2. `@Configuration` 클래스의 `@PropertySource`
3. `application.properties` 같은 config data
4. `random.*`만 가지는 `RandomValuePropertySource`
5. OS 환경 변수
6. Java 시스템 프로퍼티
7. 명령줄 인자

`@PropertySource`는 애플리케이션 컨텍스트가 refresh될 때까지 `Environment`에 들어가지 않는다. 그래서 refresh 전에 읽는 `logging.*`와 `spring.main.*`를 그것으로 설정하기에는 늦다.

config data 파일의 순서는 다음과 같다. 뒤에 있는 것이 앞의 것을 덮는다.

1. jar 안의 `application.properties`와 YAML 변형
2. jar 안의 프로파일별 `application-{profile}.properties`와 YAML 변형
3. 패키지된 jar 바깥의 애플리케이션 프로퍼티
4. jar 바깥의 프로파일별 애플리케이션 프로퍼티

한 애플리케이션에서는 한 형식을 쓰라고 권한다. 같은 위치에 `.properties`와 YAML이 있으면 `.properties`가 우선한다.

환경 변수 이름은 마침표 대신 밑줄을 쓸 수 있다. 예를 들어 `spring.config.name` 대신 `SPRING_CONFIG_NAME`이다.

문서의 구체 예는 `@Value("${name}")`을 가진 `@Component`다. 클래스패스의 `application.properties`가 기본값을 주고, jar 바깥의 `application.properties`가 그 값을 덮으며, 한 번의 시험은 `java -jar app.jar --name="Spring"`처럼 명령줄로 지정할 수 있다.

```java
@Component
public class MyBean {

    @Value("${name}")
    private String name;
}
```

명령줄에서 `--`로 시작하는 옵션, 예를 들어 `--server.port=9000`은 기본적으로 프로퍼티가 되어 `Environment`에 들어간다. 명령줄 프로퍼티는 파일 기반 속성 소스보다 항상 우선한다. 이 동작을 끄려면 `SpringApplication.setAddCommandLineProperties(false)`를 쓴다.

## 설정 파일을 찾는 위치

애플리케이션이 시작되면 다음 위치에서 `application.properties`와 `application.yaml`을 찾는다. 목록은 우선순위 순이며, 아래 항목이 앞 항목을 덮는다.

- 클래스패스 루트
- 클래스패스 `/config` 패키지
- 현재 디렉터리
- 현재 디렉터리의 `config/` 하위 디렉터리
- `config/` 하위 디렉터리의 바로 아래 자식 디렉터리

파일 이름을 `application`에서 바꾸려면 `spring.config.name`을 쓴다. 명시 위치는 `spring.config.location`으로 지정하고, 쉼표로 여러 위치를 나열한다. 없어도 되는 위치에는 `optional:` 접두사를 붙인다.

```shell
java -jar myproject.jar --spring.config.name=myproject
java -jar myproject.jar --spring.config.location=\
  optional:classpath:/default.properties,\
  optional:classpath:/override.properties
```

`spring.config.name`, `spring.config.location`, `spring.config.additional-location`은 어떤 파일을 읽을지 아주 일찍 정한다. OS 환경 변수, 시스템 프로퍼티, 명령줄 인자처럼 환경 프로퍼티로 정의해야 한다. `spring.config.location`은 기본 위치를 대체한다.

## YAML

YAML은 JSON의 상위 집합이라 계층 설정을 적기 편하다. 클래스패스에 SnakeYAML이 있으면 `SpringApplication`이 프로퍼티 대신 YAML을 자동으로 지원한다. 스타터를 쓰면 SnakeYAML은 `spring-boot-starter`가 제공한다.

`Environment`에서 쓰려면 계층을 평평한 키로 바꾼다.

```yaml
environments:
  dev:
    url: "https://dev.example.com"
    name: "Developer Setup"
```

위 YAML은 다음 프로퍼티가 된다.

```
environments.dev.url=https://dev.example.com
environments.dev.name=Developer Setup
```

리스트는 `[index]`로 평탄화된다.

```yaml
my:
  servers:
  - "dev.example.com"
  - "another.example.com"
```

```
my.servers[0]=dev.example.com
my.servers[1]=another.example.com
```

YAML 파일은 `@PropertySource`나 `@TestPropertySource`로 로드할 수 없다. 그 방식으로 값을 읽어야 하면 프로퍼티 파일을 쓴다.

같은 설정을 프로퍼티와 YAML로 나란히 적는 예는 프로파일 장에 있다.

```
spring.profiles.active=dev,hsqldb
```

```yaml
spring:
  profiles:
    active: "dev,hsqldb"
```

## 타입 안전한 설정 프로퍼티

프로퍼티가 여러 개이거나 데이터가 계층이면 `@Value("${property}")`가 번거로울 수 있다. Boot는 강하게 타입이 있는 빈으로 설정을 다루고 검증하게 한다.

JavaBean 바인딩 예는 `@ConfigurationProperties("my.service")`가 붙은 `MyProperties`다. 이 POJO는 `my.service.enabled`, 문자열에서 변환할 수 있는 `my.service.remote-address`, 중첩 객체 `my.service.security.username`을 정의한다. 중첩 이름은 프로퍼티 이름이 정하고, 타입 이름은 쓰이지 않는다.

완화된 바인딩 때문에 `Environment` 프로퍼티 이름과 빈 프로퍼티 이름이 정확히 같을 필요는 없다. `context-path`는 `contextPath`에, `PORT`는 `port`에 바인딩된다.

`@ConfigurationProperties` 타입을 빈으로 등록하는 방법은 두 가지다.

- `@EnableConfigurationProperties(SomeProperties.class)`로 클래스를 하나씩 켠다.
- 애플리케이션에 `@ConfigurationPropertiesScan`을 붙여 컴포넌트 스캔처럼 찾는다. 보통 `@SpringBootApplication`이 붙은 메인 클래스에 둔다. 기본 검색은 그 애너테이션을 선언한 클래스의 패키지에서 시작한다.

```java
@Configuration(proxyBeanMethods = false)
@EnableConfigurationProperties(SomeProperties.class)
public class MyConfiguration {
}
```

`@Value`는 코어 컨테이너 기능이고, 타입 안전 설정 프로퍼티와 같은 기능을 주지 않는다. 문서 표에 따르면 완화된 바인딩과 메타데이터 지원은 `@ConfigurationProperties`에 있고, SpEL 평가는 `@Value`에 있다. 표의 나머지 행과 생성자 바인딩, `@DefaultValue`, 맵 바인딩, Duration·Period·DataSize 변환, `@ConfigurationProperties` 검증 절은 이 노트에서 펼치지 않았다.

## 프로파일

Spring Profiles는 애플리케이션 설정의 일부를 특정 환경에서만 쓰이게 나눈다. `@Component`, `@Configuration`, `@ConfigurationProperties`에 `@Profile`을 붙이면 로드 시점을 제한한다.

```java
@Configuration(proxyBeanMethods = false)
@Profile("production")
public class ProductionConfiguration {
}
```

활성 프로파일은 `spring.profiles.active`로 지정한다. `application.properties`에 적을 수도 있고, `--spring.profiles.active=dev,hsqldb`처럼 명령줄로 줄 수도 있다. 활성 프로파일이 없으면 기본 프로파일 `default`가 켜진다. 이름은 `spring.profiles.default`로 바꿀 수 있다.

`spring.profiles.active`와 `spring.profiles.default`는 프로파일에 묶이지 않은 문서에서만 쓸 수 있다. 프로파일별 파일이나 `spring.config.activate.on-profile`로 켜지는 문서에는 넣을 수 없다. `spring.profiles.active`는 다른 프로퍼티와 같은 순서 규칙을 따르므로, 파일에 적은 값을 명령줄이 덮을 수 있다.

활성 프로파일을 바꾸지 않고 더하려면 `spring.profiles.include`를 쓴다. 포함된 프로파일은 `spring.profiles.active` 프로파일보다 먼저 추가된다. 잘게 나눈 프로파일을 한 이름으로 묶으려면 프로파일 그룹을 쓴다.

```yaml
spring:
  profiles:
    group:
      production:
      - "proddb"
      - "prodmq"
```

`--spring.profiles.active=production`으로 시작하면 `production`, `proddb`, `prodmq`가 함께 켜진다.

프로파일별 파일 이름은 `application-{profile}`이다. `prod` 프로파일과 YAML을 쓰면 `application.yaml`과 `application-prod.yaml`을 모두 고려한다. 프로파일별 파일은 프로파일이 없는 파일보다 항상 우선한다. 프로파일이 여러 개면 나중에 지정한 프로파일이 이긴다. `spring.profiles.active`가 `prod,live`이면 `application-live.properties`가 `application-prod.properties`를 덮을 수 있다.

프로파일을 코드로 켜려면 실행 전에 `SpringApplication.setAdditionalProfiles(…)`를 호출한다. `ConfigurableEnvironment`로도 켤 수 있다.

## 이 노트에서 펼치지 않은 공식 페이지와 절

외부화 설정 페이지의 다음 절은 목차만 확인하고 본문을 펼치지 않았다.

- JSON 애플리케이션 프로퍼티, 선택 위치의 나머지 세부, 와일드카드 위치, 추가 데이터 가져오기, 고정 위치와 상대 가져오기, 확장자 없는 파일, 파일 속성
- 환경 변수, 구성 트리, 프로퍼티 플레이스홀더, 다중 문서 파일, 활성화 프로퍼티, 프로퍼티 암호화
- YAML을 직접 로드하는 `YamlPropertiesFactoryBean`, `YamlMapFactoryBean`, `YamlPropertySourceLoader`
- 임의 값, 시스템 환경 프로퍼티 접두사
- 생성자 바인딩, `@DefaultValue`, 서드파티 설정, 환경 변수에서의 바인딩, 캐싱, 복합 타입 병합, 프로퍼티 변환, `@ConfigurationProperties` 검증

공통 애플리케이션 프로퍼티 부록과 deprecated 프로퍼티 부록, 설정 메타데이터 명세도 펼치지 않았다. Actuator의 `env`와 `configprops` 엔드포인트는 외부화 설정 페이지가 진단용으로 안내하지만, 이 노트에서는 그 엔드포인트 문서를 열지 않았다.
