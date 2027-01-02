# 작업 실행, Kotlin, SSL

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/task-execution-and-scheduling.html
- https://docs.spring.io/spring-boot/reference/features/kotlin.html
- https://docs.spring.io/spring-boot/reference/features/ssl.html

## 작업 실행

컨텍스트에 `Executor` 빈이 없으면 Boot가 `AsyncTaskExecutor`를 자동 구성한다. 가상 스레드가 켜져 있으면(Java 21 이상, `spring.threads.virtual.enabled=true`) 가상 스레드를 쓰는 `SimpleAsyncTaskExecutor`이고, 아니면 기본값이 있는 `ThreadPoolTaskExecutor`다.

이 실행기는 `@EnableAsync`, GraphQL의 비동기 `Callable`, Spring MVC 비동기 요청, WebFlux의 블로킹 실행, WebSocket 메시지 채널, JPA 부트스트랩, 빈의 백그라운드 초기화에 쓰인다.

사용자 `Executor` 빈을 등록하면 자동 구성된 `AsyncTaskExecutor`는 물러나고, `@EnableAsync`는 그 사용자 실행기를 쓴다. 다만 Spring MVC, WebFlux, GraphQL은 `applicationTaskExecutor`라는 이름의 빈을 요구한다. MVC와 WebFlux에서는 그 빈이 `AsyncTaskExecutor`여야 한다.

```java
@Configuration(proxyBeanMethods = false)
public class MyTaskExecutorConfiguration {

    @Bean("applicationTaskExecutor")
    SimpleAsyncTaskExecutor applicationTaskExecutor() {
        return new SimpleAsyncTaskExecutor("app-");
    }
}
```

`@Primary` 빈이나 `taskExecutor`라는 `Executor`/`AsyncConfigurer`가 없으면 `applicationTaskExecutor`가 일반 `@EnableAsync`에도 쓰인다. 둘 다 없으면 Framework처럼 `taskExecutor`를 찾는다. 그 빈은 MVC·WebFlux·GraphQL에는 쓰이지 않는다.

일반 비동기와 웹·JPA용 실행기를 나누려면 `applicationTaskExecutor`와 `taskExecutor`를 따로 둔다. 기본 동작과 같은 인스턴스를 만들려면 자동 구성된 `ThreadPoolTaskExecutorBuilder` 또는 `SimpleAsyncTaskExecutorBuilder`를 주입해 `build()`한다. `taskExecutor` 이름을 쓸 수 없으면 `@Primary`나 `AsyncConfigurer`로 `@EnableAsync`의 실행기를 지정한다.

스레드 풀 크기는 `spring.task.execution.pool.*`, 스레드 이름 접두사는 `spring.task.execution.thread-name-prefix`로 바꾼다.

## 스케줄링

`@EnableScheduling`이 있으면 스케줄링이 켜진다. 컨텍스트에 `ScheduledExecutorService`가 없으면 Boot가 하나 자동 구성한다. 가상 스레드가 켜져 있으면 가상 스레드 실행기를 쓴다. 풀 크기는 `spring.task.scheduling.pool.size`다. `@Scheduled` 메서드의 자세한 애너테이션은 Framework 스케줄링 장을 본다.

## Kotlin

Boot는 Framework, Spring Data, Reactor의 Kotlin 지원을 바탕으로 Kotlin을 지원한다. start.spring.io에서 Kotlin 프로젝트를 만들 수 있다. 최소 Kotlin 2.2.x가 필요하고, 버전은 의존성 관리가 맞춘다. `kotlin-stdlib`와 `kotlin-reflect`가 클래스패스에 있어야 한다.

Kotlin 2.2는 애너테이션을 파라미터·필드·프로퍼티에 전파하는 기본 규칙이 바뀐다. 문서는 `-Xannotation-default-target=param-property` 컴파일러 플래그를 권한다. Kotlin 클래스는 기본이 final이므로, 프록시가 필요하면 kotlin-spring 플러그인으로 Spring 애너테이션 클래스를 연다. JSON에는 Jackson Kotlin 모듈이 필요하고, 클래스패스에 있으면 자동 등록된다. start.spring.io의 Kotlin 프로젝트는 이 의존성과 플러그인을 기본으로 넣는다.

Kotlin 2.1부터 `org.jspecify.annotations`의 null 가능성 애너테이션을 엄격히 다룬다.

관용적인 시작은 다음과 같다.

```kotlin
@SpringBootApplication
class MyApplication

fun main(args: Array<String>) {
    runApplication<MyApplication>(*args)
}
```

람다로 `setBannerMode(OFF)`처럼 맞춤할 수 있다. 확장 함수로 기존 API에 Kotlin용 편의를 더한다.

Maven에서는 `kotlin.version`으로 Kotlin 버전을 바꾸고, `kotlin-maven-plugin`의 플러그인 관리가 제공된다. Gradle에서는 Boot 플러그인이 `kotlin.version`을 Kotlin 플러그인 버전과 맞춘다. 코루틴 버전은 `kotlin-coroutines.version`이다. 반응형 의존성이 있는 start.spring.io Kotlin 프로젝트는 `kotlinx-coroutines-reactor`를 기본으로 넣는다.

생성자 바인딩 `@ConfigurationProperties`는 불변 `val`을 가진 data class와 함께 쓸 수 있다. value class의 기본값에 기대는 바인딩은 동작하지 않으므로 data class를 쓰라고 한다. 메타데이터 생성은 `kapt`와 `spring-boot-configuration-processor`로 한다. kapt 모델의 한계로 기본값이나 deprecated 항목 탐지는 동작하지 않는다.

테스트는 JUnit 6를 권한다. Kotlin 클래스 목은 MockK를 권하고, `@MockitoBean`에 해당하는 것이 필요하면 SpringMockK의 `@MockkBean`과 `@SpykBean`을 쓴다.

## SSL 번들

Boot는 여러 연결에 적용할 SSL 신뢰 자료를 이름 있는 번들로 구성하게 한다. 접두사는 `spring.ssl.bundle`이다.

Java KeyStore는 `spring.ssl.bundle.jks.<이름>`이다. 서버 쪽은 보통 인증서와 개인 키가 있는 keystore를, 클라이언트 쪽은 서버 인증서가 있는 truststore를 둔다.

```properties
spring.ssl.bundle.jks.mybundle.key.alias=application
spring.ssl.bundle.jks.mybundle.keystore.location=classpath:application.p12
spring.ssl.bundle.jks.mybundle.keystore.password=secret
spring.ssl.bundle.jks.mybundle.keystore.type=PKCS12
```

PEM은 `spring.ssl.bundle.pem.<이름>`이다.

```properties
spring.ssl.bundle.pem.mybundle.keystore.certificate=classpath:application.crt
spring.ssl.bundle.pem.mybundle.keystore.private-key=classpath:application.key
```

파일 위치 대신 `base64:`로 시작하는 Base64 내용을 넣을 수 있다. PEM은 `BEGIN`/`END` 표시가 있으면 위치이 아니라 내용으로 본다. 환경 변수로 구성할 때 번들 이름은 항상 소문자로 바뀐다.

구성한 번들은 임베디드 웹 서버, 데이터 기술, REST 클라이언트 프로퍼티에서 이름으로 참조한다. 코드에서는 자동 구성된 `SslBundles`에서 꺼낸다.

```java
SslBundle sslBundle = sslBundles.getBundle("mybundle");
SSLContext sslContext = sslBundle.createSslContext();
```

`getStores()`, `getManagers()`, `createSslContext()` 순으로 더 낮은 수준의 객체를 얻는다.

번들 다시 로드는 소비 쪽이 지원해야 한다. 현재 Tomcat과 Netty 웹 서버가 지원한다. `reload-on-update=true`로 켠다. 파일 감시의 조용한 기간은 `spring.ssl.bundle.watch.file.quiet-period`다. Let’s Encrypt 인증서는 Boot가 발급하거나 갱신하지 않는다. Certbot이 파일을 바꾸면 번들이 다시 로드되고, 호환 서버는 재시작 없이 새 인증서를 쓸 수 있다. `/etc/letsencrypt/live`의 심볼릭 링크도 감시가 따라간다.

```properties
spring.ssl.bundle.pem.webserver.reload-on-update=true
spring.ssl.bundle.pem.webserver.keystore.certificate=file:/etc/letsencrypt/live/example.com/fullchain.pem
spring.ssl.bundle.pem.webserver.keystore.private-key=file:/etc/letsencrypt/live/example.com/privkey.pem
server.ssl.bundle=webserver
```

## 이 노트에서 펼치지 않은 공식 페이지

- Kotlin 장의 Further Reading과 Examples 목록. 언어 문서와 샘플 저장소 링크이며, Boot 사용법 본문은 아니다.
- `JksSslBundleProperties`, `PemSslBundleProperties`, `KafkaProperties` 같은 프로퍼티 클래스의 전체 표
