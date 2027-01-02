# 외부화 설정의 나머지 사용법

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/external-config.html
- https://docs.spring.io/spring-boot/appendix/application-properties/index.html
- https://docs.spring.io/spring-boot/appendix/deprecated-application-properties/index.html

기본 파일 위치, YAML, 프로파일, `@ConfigurationProperties`의 입구는 [02-structure-starters-properties.md](02-structure-starters-properties.md)에 있다. 이 노트는 그 페이지에서 본문을 펼치지 않았던 절을 사용법 중심으로 적는다.

## JSON 애플리케이션 프로퍼티

환경 변수나 시스템 프로퍼티에 쓸 수 없는 이름이 있으면, 여러 프로퍼티를 JSON 하나로 넣는다. 시작 때 `spring.application.json` 또는 `SPRING_APPLICATION_JSON`을 파싱해 `Environment`에 넣는다.

```shell
SPRING_APPLICATION_JSON='{"my":{"name":"test"}}' java -jar myapp.jar
java -Dspring.application.json='{"my":{"name":"test"}}' -jar myapp.jar
java -jar myapp.jar --spring.application.json='{"my":{"name":"test"}}'
```

위 예는 `my.name=test`가 된다. 전통 애플리케이션 서버에서는 JNDI 이름 `java:comp/env/spring.application.json`도 쓸 수 있다. JSON의 `null`은 속성 소스에는 들어가지만, 해석기는 `null`을 없는 값으로 본다. 그래서 JSON의 `null`로 더 낮은 우선순위의 값을 덮을 수는 없다.

## 위치, 가져오기, 파일

없어도 되는 위치에는 `optional:`을 붙인다. 와일드카드 위치로 여러 디렉터리를 찾을 수 있다. 프로파일별 파일은 `application-{profile}`이다.

다른 설정 데이터는 `spring.config.import`로 가져온다. 가져온 값은 가져오기를 선언한 문서보다 우선한다. 같은 가져오기는 몇 번을 적어도 한 번만 읽는다.

```properties
spring.config.import=optional:file:./dev.properties
```

확장자 없는 파일은 가져올 때 형식을 지정해야 한다. 파일 속성으로 인코딩 같은 힌트를 줄 수 있다.

클라우드에서는 환경 변수에 프로퍼티나 YAML 전체를 넣고 `env:` 접두사로 가져올 수 있다.

```properties
spring.config.import=env:MY_CONFIGURATION
```

비밀값은 환경 변수보다 볼륨에 마운트된 설정 트리가 낫다고 문서가 적는다. Kubernetes의 ConfigMap과 Secret이 그 예다. 디렉터리의 파일 이름이 프로퍼티 키가 되고, 내용이 값이 된다.

프로퍼티 값은 `${other.property}`처럼 다른 키를 참조할 수 있다. 기본값은 `${name:default}`다. 한 파일에 YAML 문서가 여러 개면 `---`로 나눈다. 문서마다 `spring.config.activate.on-profile`이나 `on-cloud-platform`으로 언제 쓸지를 정한다.

## 암호화, YAML 직접 로드, 임의 값, 환경 접두사

Boot 자체는 프로퍼티 암호화를 제공하지 않는다. 암호화 절은 값이 암호화되어 있을 수 있다고만 짧게 적고, 구체적인 암호화 제품 사용법은 이 페이지에 없다.

YAML을 코드에서 직접 로드하려면 `YamlPropertiesFactoryBean`, `YamlMapFactoryBean`, `YamlPropertySourceLoader`를 쓴다. `@PropertySource`로는 YAML을 로드할 수 없다.

임의 값은 `RandomValuePropertySource`가 만든다. 비밀이나 테스트에 쓴다.

```properties
my.secret=${random.value}
my.number=${random.int}
my.bignumber=${random.long}
my.uuid=${random.uuid}
my.number-less-than-ten=${random.int(10)}
my.number-in-range=${random.int[1024,65536]}
```

시스템 환경 프로퍼티에 접두사를 두려면 `SpringApplication.setEnvironmentPrefix`를 쓴다.

## 타입 안전 설정의 나머지

생성자 바인딩은 `@ConfigurationProperties` 클래스의 필드를 `final`로 두고 생성자로 값을 받는 방식이다. 불변 설정 객체에 쓴다. `@DefaultValue`는 바인딩할 값이 없을 때 기본값을 준다.

`@EnableConfigurationProperties`로 타입을 하나씩 켜거나, `@ConfigurationPropertiesScan`으로 찾는다. 빈으로 등록된 뒤에는 다른 빈에 주입해 쓴다.

서드파티 `@ConfigurationProperties`는 `@EnableConfigurationProperties`로 등록한다. 직접 고칠 수 없는 타입이면 `@ConfigurationProperties` 대신 `@ConfigurationPropertiesBinding`과 변환기를 검토한다.

완화된 바인딩은 `my.main-project.person.first-name`, `my.main-project.person.firstName`, `MY_MAINPROJECT_PERSON_FIRSTNAME`을 같은 프로퍼티로 본다. 환경 변수에서는 대문자와 밑줄을 쓴다. 리스트와 맵도 인덱스나 키로 바인딩된다.

리스트는 통째로 바뀌고, 맵은 병합된다. 기간은 `10s`, `2m`처럼 쓰고 `@DurationUnit`으로 단위를 지정한다. 데이터 크기는 `10MB`처럼 쓰고 `@DataSizeUnit`을 쓴다.

검증은 클래스에 `@Validated`를 붙이고 `jakarta.validation` 제약을 필드에 둔다. `spring-boot-starter-validation`이 필요하다.

```java
@ConfigurationProperties("my.service")
@Validated
public class MyProperties {

    @NotNull
    private InetAddress remoteAddress;
}
```

`@Value`와 비교하면, 완화된 바인딩·메타데이터·검증은 `@ConfigurationProperties`에 있고 SpEL은 `@Value`에 있다.

## 공통 프로퍼티 부록

[Common Application Properties](https://docs.spring.io/spring-boot/appendix/application-properties/index.html)는 Actuator, Cache, Core, Data, Devtools, Server, Web 등 그룹별 프로퍼티 표다. 이 페이지는 찾아보기용 목록이며, 각 프로퍼티의 사용 맥락은 해당 기능 장에 있다. 표를 통째로 옮기지 않는다. 진단에는 Actuator의 `env`와 `configprops`를 쓴다. 그 호출은 [20-actuator.md](20-actuator.md)에 있다.

[Deprecated Application Properties](https://docs.spring.io/spring-boot/appendix/deprecated-application-properties/index.html)는 더 이상 쓰지 말아야 할 프로퍼티와 대체 이름을 나열한다. 사용법 장이 아니라 이전용 목록이다. 올릴 때는 `spring-boot-properties-migrator`와 함께 본다.

## 이 노트에서 펼치지 않은 공식 페이지

- 공통 애플리케이션 프로퍼티 표의 개별 행. 목록이 너무 커서 그룹 이름과 주소를 남기고, 필요한 키는 해당 기능 노트에서 쓴다.
- 설정 메타데이터 명세. [22-packaging-build-howto.md](22-packaging-build-howto.md)에서 다룬다.
