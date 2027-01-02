# SpringApplication

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/spring-application.html
- https://docs.spring.io/spring-boot/reference/features/index.html

`SpringApplication`은 `main()`에서 시작하는 Spring 애플리케이션을 부트스트랩한다. 많은 경우 `SpringApplication.run(Class, String...)`에 위임하면 된다. Kotlin에서는 `runApplication<MyApplication>(*args)`가 같은 역할이다. Core Features 입구는 튜토리얼과 Developing with Spring Boot를 먼저 읽으라고 짧게 안내할 뿐이며, 사용법 본문은 이 장에 있다.

시작 로그의 기본 수준은 `INFO`다. 애플리케이션 버전은 메인 클래스 패키지의 구현 버전에서 정한다. 시작 정보 로그는 `spring.main.log-startup-info`를 `false`로 두면 꺼지고, 활성 프로파일 로그도 함께 꺼진다.

## 시작 실패

시작에 실패하면 등록된 `FailureAnalyzer`가 원인과 조치를 알려 준다. 포트 8080이 이미 쓰이면 “Embedded servlet container failed to start. Port 8080 was already in use.”와 함께, 그 포트를 쓰는 프로세스를 멈추거나 다른 포트를 쓰라는 조치가 나온다. 직접 `FailureAnalyzer`를 추가할 수 있다. 처리할 분석기가 없으면 `--debug` 또는 `ConditionEvaluationReportLoggingListener`의 `DEBUG` 로그로 조건 보고서를 본다.

```shell
java -jar myproject-0.0.1-SNAPSHOT.jar --debug
```

## 지연 초기화

지연 초기화를 켜면 빈이 필요할 때 만들어진다. 웹 애플리케이션에서는 많은 웹 빈이 첫 HTTP 요청 전까지 만들어지지 않는다. 설정 오류가 시작 때가 아니라 그 빈을 쓸 때야 드러나고, 힙은 시작 때 만든 빈만이 아니라 전체 빈을 담을 수 있어야 한다. 그래서 기본은 꺼져 있고, 켜기 전에 힙을 먼저 맞추라고 문서가 권한다.

```properties
spring.main.lazy-initialization=true
```

코드로는 `SpringApplication.setLazyInitialization` 또는 `SpringApplicationBuilder.lazyInitialization`을 쓴다. 일부 빈만 즉시 만들려면 `@Lazy(false)`를 붙인다.

## 배너

클래스패스에 `banner.txt`를 두거나 `spring.banner.location`으로 위치를 지정한다. UTF-8이 아니면 `spring.banner.charset`을 쓴다. 배너 안에서는 `Environment` 키와 `${application.version}`, `${spring-boot.version}`, `${Ansi.NAME}` 같은 자리표시자를 쓸 수 있다. `application.*` 값은 `java -jar` 또는 Boot 런처로 시작할 때만 해석된다. 네이티브 이미지나 펼친 클래스패스 실행에서는 해석되지 않는다.

`spring.main.banner-mode`는 `console`, `log`, `off`다. 코드로는 `SpringApplication.setBanner` 또는 `Banner` 구현을 쓴다. 출력된 배너는 `springBootBanner`라는 싱글톤 빈으로 등록된다.

## 사용자 정의와 빌더

기본값이 맞지 않으면 `SpringApplication` 인스턴스를 만들어 바꾼다.

```java
SpringApplication application = new SpringApplication(MyApplication.class);
application.setBannerMode(Banner.Mode.OFF);
application.run(args);
```

생성자 인자는 빈의 설정 원본이다. 보통 `@Configuration` 클래스이지만 `@Component` 클래스도 될 수 있다. `application.properties`로도 설정할 수 있다.

컨텍스트 계층이 필요하거나 플루언트 API를 쓰려면 `SpringApplicationBuilder`를 쓴다.

```java
new SpringApplicationBuilder().sources(Parent.class)
    .child(Application.class)
    .bannerMode(Banner.Mode.OFF)
    .run(args);
```

웹 컴포넌트는 자식 컨텍스트에 있어야 하고, 부모와 자식은 같은 `Environment`를 쓴다.

## 가용성

플랫폼은 Kubernetes 프로브 같은 방식으로 가용성을 본다. Boot는 liveness와 readiness를 제공한다. Actuator를 쓰면 이 상태가 헬스 엔드포인트 그룹으로 나간다. 빈에서는 `ApplicationAvailability`를 주입해 읽는다.

Liveness는 내부 상태가 스스로 동작하거나 회복할 수 있는지를 말한다. 회복할 수 없으면 인프라가 애플리케이션을 재시작해야 한다. 데이터베이스나 외부 API 같은 외부 검사에 liveness를 묶으면, 외부 장애가 대량 재시작과 연쇄 장애를 일으킬 수 있다고 문서가 경고한다. 컨텍스트가 refresh되면 live로 본다.

Readiness는 트래픽을 받을 준비가 되었는지를 말한다. 시작 중이거나 `CommandLineRunner`·`ApplicationRunner`를 처리하는 동안, 또는 애플리케이션이 바쁘다고 판단할 때 트래픽을 보내지 말라고 알린다. 시작 중 할 일은 `@PostConstruct`보다 러너에 두라고 한다.

상태를 바꾸거나 들을 때는 `AvailabilityChangeEvent`를 쓴다. 문서 예는 readiness를 파일로 내보내 Kubernetes exec 프로브가 보게 한다.

## 이벤트, 웹 환경, 인자, 종료

`SpringApplication`은 시작 과정에 이벤트를 낸다. 리스너는 `SpringApplication.addListeners` 또는 `ApplicationListener`로 받는다. 웹 환경은 클래스패스와 `spring.main.web-application-type`으로 서블릿, 반응형, 비웹 중 하나를 고른다.

명령줄 인자는 `ApplicationArguments`로 읽을 수 있다. 시작이 끝난 뒤 한 번 실행할 코드는 `ApplicationRunner` 또는 `CommandLineRunner`에 둔다. 종료 코드는 `ExitCodeGenerator`와 `SpringApplication.exit`로 정한다.

## 관리 기능, 시작 추적, 가상 스레드

관리 기능은 애플리케이션이 이미 실행 중일 때 같은 애플리케이션을 찾아 제어하는 기능이다. `spring.application.admin.enabled`로 켠다.

시작 추적은 `BufferingApplicationStartup`을 `SpringApplication`에 설정하면 시작 단계를 버퍼에 모은다. Actuator의 `startup` 엔드포인트가 그 버퍼를 본다.

가상 스레드는 Java 21 이상에서 `spring.threads.virtual.enabled=true`로 켠다. 켜면 작업 실행의 기본이 가상 스레드를 쓰는 `SimpleAsyncTaskExecutor`가 된다. 자세한 실행기 선택은 [15-tasks-kotlin-ssl.md](15-tasks-kotlin-ssl.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- `SpringApplication`, `SpringApplicationBuilder`, `Banner`의 API 문서. 장은 전체 옵션을 API 문서에서 보라고 한다.
