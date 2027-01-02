# 의존성 주입과 설정

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/using/configuration-classes.html
- https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
- https://docs.spring.io/spring-boot/reference/using/spring-beans-and-dependency-injection.html
- https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html
- https://docs.spring.io/spring-framework/reference/core/beans/introduction.html
- https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html
- https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired.html
- https://docs.spring.io/spring-framework/reference/core/beans/java/basic-concepts.html
- https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html

Boot 사용자는 빈과 주입된 의존성을 정의할 때 표준 Spring Framework 기법을 그대로 쓸 수 있다. IoC와 빈의 개념 설명은 [08-framework-ioc-beans-mvc.md](08-framework-ioc-beans-mvc.md)에 있다.

## 설정 클래스

Spring Boot는 Java 기반 설정을 선호한다. `SpringApplication`을 XML 소스와 함께 쓸 수는 있지만, 기본 소스는 하나의 `@Configuration` 클래스로 두라고 권한다. 보통 `main` 메서드를 정의하는 클래스가 기본 `@Configuration` 후보가 된다.

인터넷의 많은 Spring 설정 예는 XML을 쓴다고 문서가 적는다. 가능하면 같은 뜻의 Java 설정을 쓰고, `Enable*` 애너테이션을 찾아보는 것이 출발점이 될 수 있다고 한다.

모든 `@Configuration`을 한 클래스에 넣을 필요는 없다. `@Import`로 추가 설정 클래스를 가져오거나, `@ComponentScan`으로 `@Configuration` 클래스를 포함한 Spring 컴포넌트를 자동으로 집을 수 있다.

XML 설정을 꼭 써야 하면, 그래도 `@Configuration` 클래스에서 시작하고 `@ImportResource`로 XML 설정 파일을 로드하라고 권한다.

## 자동 구성

자동 구성은 추가한 jar 의존성을 보고 Spring 애플리케이션을 자동으로 구성하려 한다. 예를 들어 클래스패스에 `HSQLDB`가 있고 데이터베이스 연결 빈을 직접 구성하지 않았다면, Boot는 인메모리 데이터베이스를 자동 구성한다.

자동 구성을 쓰려면 `@Configuration` 클래스 하나에 `@EnableAutoConfiguration` 또는 `@SpringBootApplication`을 붙여 선택한다. `@SpringBootApplication` 또는 `@EnableAutoConfiguration`은 하나만 붙여야 하며, 기본 `@Configuration` 클래스에만 두라고 권한다.

자동 구성은 비침투적이다. 언제든지 자기 설정으로 자동 구성의 특정 부분을 바꿀 수 있다. 자기 `DataSource` 빈을 추가하면 기본 임베디드 데이터베이스 지원은 물러난다.

지금 어떤 자동 구성이 적용되는지, 왜 적용되는지를 보려면 `--debug` 스위치로 애플리케이션을 시작한다. 일부 핵심 로거의 디버그 로그가 켜지고, 조건 보고서가 콘솔에 기록된다.

원하지 않는 자동 구성 클래스는 `@SpringBootApplication`의 `exclude`로 끈다.

```java
@SpringBootApplication(exclude = { DataSourceAutoConfiguration.class })
public class MyApplication {
}
```

문서 예의 import는 `org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration`이다. 클래스가 클래스패스에 없으면 `excludeName`에 정규화된 이름을 적는다. `@EnableAutoConfiguration`에도 `exclude`와 `excludeName`이 있다. 제외 목록은 `spring.autoconfigure.exclude` 프로퍼티로도 제어할 수 있다. 애너테이션과 프로퍼티로 함께 제외를 정의할 수도 있다.

자동 구성 클래스는 `public`이지만, 공개 API로 보는 것은 자동 구성을 끌 때 쓰는 클래스 이름뿐이다. 중첩 설정 클래스나 빈 메서드 같은 내용은 내부용이며 직접 쓰지 말라고 한다.

자동 구성 패키지는 엔티티와 Spring Data 저장소처럼 자동 구성된 기능이 기본으로 찾는 패키지다. `@EnableAutoConfiguration`이, 직접이든 `@SpringBootApplication`을 통해서든, 기본 자동 구성 패키지를 정한다. 추가 패키지는 `@AutoConfigurationPackage`로 지정한다.

직접 자동 구성을 만드는 방법은 Core Features의 별도 장에 있으며, 이 노트에서는 펼치지 않았다.

## 빈과 의존성 주입

Boot 문서는 의존성을 연결할 때 생성자 주입을 쓰고, 빈을 찾을 때 `@ComponentScan`을 쓰라고 일반적으로 권한다.

애플리케이션 클래스를 상위 패키지에 두는 구조라면, 인자 없는 `@ComponentScan`을 붙이거나 그것을 암시적으로 포함하는 `@SpringBootApplication`을 쓰면 된다. `@Component`, `@Service`, `@Repository`, `@Controller` 등 애플리케이션 컴포넌트는 모두 Spring 빈으로 자동 등록된다.

다음 예는 필수 `RiskAssessor` 빈을 생성자 주입으로 받는 `@Service`다.

```java
@Service
public class MyAccountService implements AccountService {

    private final RiskAssessor riskAssessor;

    public MyAccountService(RiskAssessor riskAssessor) {
        this.riskAssessor = riskAssessor;
    }
}
```

생성자 주입을 쓰면 `riskAssessor` 필드를 `final`로 표시할 수 있고, 이후 바꿀 수 없음을 나타낸다.

생성자가 둘 이상이면 Spring이 쓸 생성자에 `@Autowired`를 붙인다.

```java
@Service
public class MyAccountService implements AccountService {

    private final RiskAssessor riskAssessor;
    private final PrintStream out;

    @Autowired
    public MyAccountService(RiskAssessor riskAssessor) {
        this.riskAssessor = riskAssessor;
        this.out = System.out;
    }

    public MyAccountService(RiskAssessor riskAssessor, PrintStream out) {
        this.riskAssessor = riskAssessor;
        this.out = out;
    }
}
```

Framework의 의존성 주입 장은 DI를, 객체가 생성자 인자, 팩터리 메서드 인자, 또는 생성된 뒤 설정되는 프로퍼티로만 의존성을 정의하고, 컨테이너가 빈을 만들 때 그 의존성을 넣는 과정으로 설명한다. 빈이 직접 클래스를 생성하거나 Service Locator로 의존성을 찾는 것과 반대다. 객체가 의존성의 위치나 클래스를 모르므로 코드가 더 분리되고, 인터페이스나 추상 클래스에 의존하면 단위 테스트에서 스텁이나 목을 쓰기 쉽다.

DI의 큰 갈래는 생성자 기반과 세터 기반이다.

```java
public class SimpleMovieLister {

    private final MovieFinder movieFinder;

    public SimpleMovieLister(MovieFinder movieFinder) {
        this.movieFinder = movieFinder;
    }
}
```

이 클래스에는 컨테이너 전용 인터페이스, 기반 클래스, 애너테이션에 대한 의존이 없다. 생성자 인자 해석은 인자의 타입으로 맞춘다.

세터 기반 DI는 인자 없는 생성자나 인자 없는 정적 팩터리 메서드로 빈을 만든 뒤, 컨테이너가 세터를 호출한다.

`@Autowired`는 생성자, 세터 등에 붙일 수 있다. 대상 빈의 생성자가 하나뿐이면 생성자의 `@Autowired`는 필요 없다. 생성자가 여러 개이고 primary나 기본 생성자가 없으면, 컨테이너가 어느 생성자를 쓸지 알도록 적어도 하나에 `@Autowired`를 붙여야 한다. JSR 330의 `@Inject`도 `@Autowired` 자리에 쓸 수 있다고 `@Autowired` 페이지가 적는다.

```java
public class MovieRecommender {

    private final CustomerPreferenceDao customerPreferenceDao;

    @Autowired
    public MovieRecommender(CustomerPreferenceDao customerPreferenceDao) {
        this.customerPreferenceDao = customerPreferenceDao;
    }
}
```

## `@SpringBootApplication`

많은 Boot 개발자는 애플리케이션 클래스에서 자동 구성, 컴포넌트 스캔, 추가 설정을 함께 쓰고 싶어 한다. `@SpringBootApplication` 하나로 다음 세 기능을 켠다.

- `@EnableAutoConfiguration`: Spring Boot의 자동 구성
- `@ComponentScan`: 애플리케이션이 있는 패키지에서 `@Component` 스캔
- `@SpringBootConfiguration`: 컨텍스트에 추가 빈을 등록하거나 추가 설정 클래스를 가져옴. 통합 테스트에서 설정을 찾는 데 도움이 되는, Spring의 표준 `@Configuration` 대안

```java
// Same as @SpringBootConfiguration @EnableAutoConfiguration @ComponentScan
@SpringBootApplication
public class MyApplication {

    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}
```

`@SpringBootApplication`은 `@EnableAutoConfiguration`과 `@ComponentScan`의 속성을 바꾸는 별칭도 제공한다. 이 기능들은 필수가 아니며, 켜진 기능 중 일부만 골라 쓸 수 있다. 컴포넌트 스캔과 설정 프로퍼티 스캔을 쓰지 않으려면 다음처럼 명시적으로 가져올 수 있다.

```java
@SpringBootConfiguration(proxyBeanMethods = false)
@EnableAutoConfiguration
@Import({ SomeConfiguration.class, AnotherConfiguration.class })
public class MyApplication {

    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}
```

이 예에서는 `@Component`가 붙은 클래스와 `@ConfigurationProperties`가 붙은 클래스를 자동으로 찾지 않고, 사용자가 정의한 빈을 `@Import`로 명시적으로 가져온다.

## Framework의 `@Bean`과 `@Configuration`

Java 설정의 중심은 `@Configuration` 클래스와 `@Bean` 메서드다. `@Bean`은 그 메서드가 Spring IoC 컨테이너가 관리할 새 객체를 만들고, 구성하고, 초기화함을 나타낸다. XML의 `<bean/>`과 같은 역할이다.

```java
@Configuration
public class AppConfig {

    @Bean
    public MyServiceImpl myService() {
        return new MyServiceImpl();
    }
}
```

위 클래스는 다음 XML과 같다.

```xml
<beans>
    <bean id="myService" class="com.acme.services.MyServiceImpl"/>
</beans>
```

`@Configuration` 클래스 안의 `@Bean` 메서드끼리 호출하면, 그 호출이 컨테이너의 생명주기 관리로 연결된다. 일반 Java 메서드 호출로 같은 `@Bean` 메서드를 다시 실행하는 실수를 줄인다.

`@Configuration`이 없는 클래스의 `@Bean`, 또는 `@Configuration(proxyBeanMethods=false)`는 “lite” 모드로 처리된다. 이때 `@Bean` 메서드는 컨테이너의 특별 처리 없이 일반 팩터리 메서드처럼 동작한다. 그런 메서드를 직접 호출하면 기존 싱글톤을 재사용하지 않고 매번 새 인스턴스를 만든다. lite 모드의 `@Bean` 메서드는 다른 `@Bean` 메서드를 호출해 빈 사이 의존을 선언하지 않고, 팩터리 메서드 인자로 협력 객체를 받는다.

## 컴포넌트 스캔과 스테레오타입

클래스패스 스캔은 필터 조건에 맞는 후보 컴포넌트를 찾아 컨테이너에 빈 정의를 등록한다. XML로 빈 등록을 하지 않고 `@Component` 같은 애너테이션으로 고를 수 있다.

`@Component`는 Spring이 관리하는 컴포넌트의 일반 스테레오타입이다. `@Repository`, `@Service`, `@Controller`는 각각 영속성, 서비스, 표현 계층을 위한 `@Component`의 특수화다. `@Repository`는 자동 예외 변환의 표시로도 쓰인다. 서비스 계층이라면 `@Component`보다 `@Service`가 더 알맞은 선택이라고 문서가 적는다.

## 이 노트에서 펼치지 않은 공식 페이지

- Framework의 빈 스코프, 지연 초기화, `depends-on`, 자동 연결 협력자, 메서드 주입, 컨테이너 확장점
- `@Primary`, `@Fallback`, 한정자, 제네릭을 한정자로 쓰는 방법, `@Resource`, `@Value`, `@PostConstruct`와 `@PreDestroy`의 상세 절
- 환경 추상화, `BeanFactory` API, SpEL, AOP
- Boot의 “Creating Your Own Auto-configuration”
