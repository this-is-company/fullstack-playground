# IO, 메시징, 보안

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/io/index.html
- https://docs.spring.io/spring-boot/reference/io/caching.html
- https://docs.spring.io/spring-boot/reference/io/quartz.html
- https://docs.spring.io/spring-boot/reference/io/email.html
- https://docs.spring.io/spring-boot/reference/io/validation.html
- https://docs.spring.io/spring-boot/reference/io/rest-client.html
- https://docs.spring.io/spring-boot/reference/io/webservices.html
- https://docs.spring.io/spring-boot/reference/io/spring-batch.html
- https://docs.spring.io/spring-boot/reference/io/jta.html
- https://docs.spring.io/spring-boot/reference/io/hazelcast.html
- https://docs.spring.io/spring-boot/reference/io/grpc.html
- https://docs.spring.io/spring-boot/reference/messaging/index.html
- https://docs.spring.io/spring-boot/reference/messaging/jms.html
- https://docs.spring.io/spring-boot/reference/messaging/amqp.html
- https://docs.spring.io/spring-boot/reference/messaging/kafka.html
- https://docs.spring.io/spring-boot/reference/messaging/pulsar.html
- https://docs.spring.io/spring-boot/reference/messaging/rsocket.html
- https://docs.spring.io/spring-boot/reference/messaging/websockets.html
- https://docs.spring.io/spring-boot/reference/messaging/spring-integration.html
- https://docs.spring.io/spring-boot/reference/security/index.html
- https://docs.spring.io/spring-boot/reference/security/oauth2.html
- https://docs.spring.io/spring-boot/reference/security/saml2.html

검증의 기본은 [04-web-controllers-validation-errors.md](04-web-controllers-validation-errors.md)에 있다. IO 입구는 캐싱, 검증, 배치, 스케줄링, 분산 트랜잭션, REST·SOAP, 메일을 다룬다고 짧게 적는다. Messaging 입구는 JMS, AMQP, WebSocket STOMP, Kafka, Pulsar를 적는다. Security 입구는 OAuth2와 SAML 2.0 같은 일반 보안을 다루고, 웹 애플리케이션 보안은 웹 보안 절을 보라고 한다.

## 캐싱

Framework의 캐시 추상화는 메서드에 캐시를 투명하게 적용한다. Boot는 `@EnableCaching`이 있을 때 캐시 인프라를 자동 구성한다. `@EnableCaching`은 메인 애플리케이션 클래스에 붙이지 말라고 한다. 테스트에서도 캐시가 필수 기능이 되기 때문이다.

```java
@Component
public class MyMathService {

    @Cacheable("piDecimals")
    public int computePiDecimal(int precision) {
        ...
    }
}
```

캐시 제공자는 클래스패스와 설정에 따라 고른다. 지원하는 쪽은 Generic, JCache(JSR-107), Hazelcast, Infinispan, Couchbase, Redis, Caffeine, Cache2k, Simple, None이다. 특정 제공자를 쓰려면 `spring.cache.type`을 지정한다. 캐시 이름은 `spring.cache.cache-names`다. Redis 캐시는 `spring.cache.redis.*`로 TTL 등을 바꾼다. 테스트에서는 캐시를 끄거나 단순한 제공자를 쓰는 절이 있다.

## Quartz, 메일, 배치, JTA, Hazelcast, gRPC, 웹 서비스

Quartz는 `spring-boot-starter-quartz`로 넣고, `spring.quartz.*`로 스케줄러를 구성한다. Job과 Trigger는 빈으로 등록한다. 저장소 타입은 메모리 또는 JDBC다. JDBC를 쓰면 스키마 초기화 프로퍼티를 본다.

메일은 `spring-boot-starter-mail`과 `spring.mail.host` 등으로 `JavaMailSender`를 자동 구성한다. 주입해 `send`를 호출한다.

Spring Batch는 `spring-boot-starter-batch`로 넣는다. Boot는 `Job`을 자동으로 실행할지 `spring.batch.job.enabled`로 정한다. 스키마 초기화는 `spring.batch.jdbc.initialize-schema`다.

JTA 분산 트랜잭션은 Atomikos 또는 Bitronix 지원 모듈이 있을 때 자동 구성된다. 여러 자원에 걸친 트랜잭션에 쓴다.

Hazelcast는 설정 파일 `hazelcast.xml` 또는 `HazelcastConfigCustomizer`로 인스턴스를 구성한다. 클라이언트 모드 설정도 있다.

gRPC는 서버와 클라이언트 자동 구성을 제공한다. 서버 포트와 클라이언트 채널은 해당 `spring.grpc.*` 프로퍼티로 구성한다.

Spring Web Services는 `spring-boot-starter-webservices`로 넣고, WSDL 위치는 `spring.webservices.wsdl-locations`다.

## REST 클라이언트

WebFlux가 있으면 `WebClient`를 권하고, 명령형 API를 원하면 `RestClient`를 쓴다. Boot는 프로토타입 `WebClient.Builder` 빈을 미리 구성한다. 컴포넌트에 주입해 인스턴스를 만드는 방식을 강하게 권한다. 빌더는 서버와 같은 방식으로 HTTP 자원과 코덱을 맞춘다.

`RestClient.Builder`도 자동 구성된다. `RestClient.create()`로 바로 만들 수도 있지만, Boot가 구성한 빌더를 쓰는 편이 자동 구성과 맞다. SSL 번들, 타임아웃, HTTP 서비스 클라이언트(`@HttpExchange` 인터페이스)도 이 장에서 다룬다. Framework의 REST 클라이언트 장은 [25-framework-web-and-integration.md](25-framework-web-and-integration.md)에 있다.

## 메시징

JMS는 `ConnectionFactory`로 브로커에 연결한다. 보통은 `JmsClient`나 `JmsTemplate` 같은 상위 추상화를 쓴다. ActiveMQ Classic은 `spring-boot-starter-activemq`와 `spring.activemq.*`로 구성한다. 브로커 URL이 없고 `activemq-broker`가 있으면 같은 JVM에 임베디드 브로커가 뜬다. 끄려면 `spring.activemq.embedded.enabled=false`다. Artemis는 `spring-boot-starter-artemis`와 `spring.artemis.*`다. 보내기는 자동 구성된 `JmsClient` 또는 `JmsTemplate`, 받기는 `@JmsListener`다.

AMQP는 `spring-boot-starter-amqp`로 RabbitMQ에 연결한다. 설정은 `spring.rabbitmq.*`다. `RabbitTemplate`이 자동 구성되고, 수신은 `@RabbitListener`다.

Kafka는 `spring-kafka`를 자동 구성한다.

```properties
spring.kafka.bootstrap-servers=localhost:9092
spring.kafka.consumer.group-id=myGroup
```

시작할 때 토픽을 만들려면 `NewTopic` 빈을 둔다. 이미 있으면 무시된다. 보내기는 `KafkaTemplate`, 받기는 `@KafkaListener`다.

Pulsar는 `spring.pulsar.*`로 구성하고, `PulsarTemplate`과 `@PulsarListener`를 쓴다.

RSocket은 `spring.rsocket.server.port` 등으로 서버를 켜고, 클라이언트는 `RSocketRequester`를 쓴다.

WebSocket은 `spring-boot-starter-websocket`으로 STOMP를 쓸 수 있다. `@EnableWebSocketMessageBroker`와 `@MessageMapping`이 Framework 쪽 모델이다. Boot는 필요한 자동 구성을 더한다.

Spring Integration은 `spring-boot-starter-integration`이 있으면 자동 구성된다. 흐름은 Integration 애너테이션이나 Java DSL로 정의한다.

## OAuth2와 SAML2

OAuth2 클라이언트는 `spring-security-oauth2-client`가 있을 때 자동 구성된다. 서블릿과 반응형에 같은 프로퍼티를 쓴다. 각 registration은 provider를 지정한다. `provider`를 생략하면 registration ID를 provider로 본다.

```properties
spring.security.oauth2.client.registration.my-client.client-id=abcd
spring.security.oauth2.client.registration.my-client.client-secret=password
spring.security.oauth2.client.registration.my-client.provider=example
spring.security.oauth2.client.provider.example.issuer-uri=https://example.com
```

잘 알려진 provider는 issuer URI로 메타데이터를 가져올 수 있다. 리소스 서버는 `spring-security-oauth2-resource-server`와 `spring.security.oauth2.resourceserver.jwt.issuer-uri` 등으로 JWT 또는 opaque 토큰을 검증한다. 인가 서버 자동 구성도 관련 모듈이 있을 때 제공된다.

SAML 2.0은 relying party와 asserting party 등록을 `spring.security.saml2.*`로 구성한다. 웹 애플리케이션의 기본 로그인 보안과는 별도다.

## 이 노트에서 펼치지 않은 공식 페이지

- 캐시 제공자별 설정 예 전체
- 메시징 장마다의 연결 프로퍼티 표와 수신 예 전체. 각 페이지에서 확인한다.
- OAuth2·SAML2 장의 나머지 속성 표
- Spring Security, Spring Kafka, Spring AMQP 등 개별 프로젝트 레퍼런스. Boot 장이 더 읽을 곳으로 가리킨다.
