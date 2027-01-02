# 국제화, AOP, JSON

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/internationalization.html
- https://docs.spring.io/spring-boot/reference/features/aop.html
- https://docs.spring.io/spring-boot/reference/features/json.html

## 국제화

Boot는 지역화된 메시지를 지원한다. 기본으로 클래스패스 루트의 `messages` 리소스 번들을 찾는다. 자동 구성은 설정된 번들의 기본 프로퍼티 파일, 즉 기본값이면 `messages.properties`가 있을 때 적용된다. 언어별 파일만 있으면 기본 파일을 추가해야 한다. 설정된 basename에 맞는 파일이 없으면 `MessageSource`를 자동 구성하지 않는다.

```properties
spring.messages.basename=messages, config.i18n.messages
spring.messages.common-messages=classpath:my-common-messages.properties
spring.messages.fallback-to-system-locale=false
```

`basename`은 패키지 한정 이름이나 클래스패스 루트 기준 위치의 목록이다. `common-messages`는 프로퍼티 파일 리소스의 목록이다. 나머지 옵션은 `MessageSourceProperties`에 있다. 다른 `AbstractResourceBasedMessageSource` 구현을 쓸 때는 `ResourceBasedMessageSourceConfigurer` 빈으로 자동 구성과 같은 설정을 적용할 수 있다.

## AOP

Boot는 AOP 자동 구성을 제공한다. AOP 자체는 Framework 레퍼런스를 보라고 한다. 기본 자동 구성은 Spring AOP가 CGLib 프록시를 쓰게 한다. JDK 프록시를 쓰려면 `spring.aop.proxy-target-class`를 `false`로 둔다. AspectJ가 클래스패스에 있으면 `@EnableAspectJAutoProxy` 없이 AspectJ 자동 프록시가 켜진다. Framework 쪽 사용은 [23-framework-beans-and-core.md](23-framework-beans-and-core.md)에 있다.

## JSON

Boot는 Jackson 3, Jackson 2, Gson, JSON-B, Kotlin Serialization과 통합한다. 기본이자 권장 라이브러리는 Jackson 3다. Jackson 2 지원은 deprecated이며, Jackson 3로 옮기기 위한 다리일 뿐 오래 기대지 말라고 한다.

### Jackson 3

Jackson이 클래스패스에 있으면 `JsonMapper` 빈이 자동 구성된다. `spring-boot-starter-json`에 Jackson이 들어 있다. `spring.jackson.*` 프로퍼티로 구성을 바꾼다.

사용자 정의 직렬화·역직렬화는 보통 Jackson 모듈로 등록하지만, Boot는 `@JacksonComponent`로 Spring 빈을 바로 등록하게 한다. `ValueSerializer`, `ValueDeserializer`, `KeyDeserializer`에 붙이거나, 그 구현을 내부 클래스로 가진 클래스에 붙인다. `@JacksonComponent`는 `@Component`로 메타 애너테이트되어 컴포넌트 스캔 규칙을 따른다.

```java
@JacksonComponent
public class MyJacksonComponent {

    public static class Serializer extends ValueSerializer<MyObject> {
        @Override
        public void serialize(MyObject value, JsonGenerator jgen, SerializationContext context) {
            jgen.writeStartObject();
            jgen.writeStringProperty("name", value.getName());
            jgen.writeNumberProperty("age", value.getAge());
            jgen.writeEndObject();
        }
    }
}
```

객체 직렬화에는 `ObjectValueSerializer`와 `ObjectValueDeserializer`를 쓸 수 있다. `serializeObject`와 `deserializeObject`만 구현하면 된다.

Jackson mixin은 대상 클래스에 애너테이션을 더하는 기능이다. `@JacksonMixin`이 붙은 클래스를 스캔해 자동 구성된 `JsonMapper`에 등록한다. 등록은 `JacksonMixinModule`이 한다.

### Jackson 2, Gson, JSON-B, Kotlin Serialization

Jackson 2의 deprecated 자동 구성은 `spring-boot-jackson2` 모듈이 제공한다. 클래스패스에 있으면 `ObjectMapper`가 자동 구성되고, `spring.jackson2.*`와 `Jackson2ObjectMapperBuilderCustomizer`로 바꾼다. Jackson 3와 2가 함께 있으면 `spring.http.converters.preferred-json-mapper` 등을 `jackson2`로 두어 Jackson 2를 고를 수 있다.

Gson이 있으면 `Gson` 빈이 자동 구성되고, `spring.gson.*`와 `GsonBuilderCustomizer`로 바꾼다. JSON-B API와 구현이 있으면 `Jsonb` 빈이 자동 구성된다. 권장 구현은 Eclipse Yasson이다. `kotlinx-serialization-json`이 있으면 Json 빈이 자동 구성되고 `spring.kotlinx.serialization.json.*`로 바꾼다.
