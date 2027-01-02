# 직접 만드는 자동 구성

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html
- https://docs.spring.io/spring-boot/reference/using/auto-configuration.html

공유 라이브러리나 공개·상용 라이브러리를 만들 때 자동 구성을 직접 작성할 수 있다. 자동 구성 클래스는 외부 jar에 넣어도 Boot가 찾는다. 스타터는 그 자동 구성과, 함께 쓸 전형적인 라이브러리를 묶는다. 애플리케이션에서 자동 구성을 켜고 끄는 방법은 [03-dependency-injection-and-configuration.md](03-dependency-injection-and-configuration.md)에 있다.

## 자동 구성 빈

자동 구성 클래스에는 `@AutoConfiguration`을 붙인다. 이 애너테이션은 `@Configuration`으로 메타 애너테이트되어 일반 설정 클래스와 같다. 언제 적용할지는 `@Conditional`로 제한한다. 보통 `@ConditionalOnClass`와 `@ConditionalOnMissingBean`을 써서, 관련 클래스가 있고 사용자가 자기 설정을 선언하지 않았을 때만 적용한다.

Boot가 제공하는 핵심 자동 구성은 `spring-boot-autoconfigure`의 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`에 있다. 다른 모듈도 같은 파일에 자기 자동 구성을 적는다.

## 후보 찾기

게시한 jar 안의 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`에 클래스 이름을 한 줄에 하나씩 적는다. `#`로 주석을 달 수 있다. 중첩 클래스는 `$`로 구분한다.

```
com.mycorp.libx.autoconfigure.LibXAutoConfiguration
com.mycorp.libx.autoconfigure.LibXWebAutoConfiguration
```

자동 구성은 이 파일에 이름이 있을 때만 로드해야 한다. 컴포넌트 스캔 대상이 되지 않게 별도 패키지에 두고, 자동 구성 안에서 컴포넌트 스캔을 켜지 않는다. 필요한 구성은 `@Import`로 가져온다.

순서는 `@AutoConfiguration`의 `before`, `beforeName`, `after`, `afterName`, 또는 `@AutoConfigureBefore`, `@AutoConfigureAfter`로 정한다. 웹 전용 구성은 `WebMvcAutoConfiguration` 뒤에 와야 할 수 있다.

## 조건

클래스, 빈, 프로퍼티, 리소스, 웹 애플리케이션 여부 같은 조건 애너테이션이 있다.

| 애너테이션 | 적용 조건 |
| --- | --- |
| `@ConditionalOnClass` / `@ConditionalOnMissingClass` | 클래스가 있거나 없을 때 |
| `@ConditionalOnBean` / `@ConditionalOnMissingBean` | 빈이 있거나 없을 때 |
| `@ConditionalOnProperty` | 프로퍼티가 특정 값일 때 |
| `@ConditionalOnResource` | 리소스가 있을 때 |
| `@ConditionalOnWebApplication` / `@ConditionalOnNotWebApplication` | 웹 애플리케이션이거나 아닐 때 |
| `@ConditionalOnExpression` | SpEL이 참일 때 |
| `@ConditionalOnJava` | Java 버전이 맞을 때 |
| `@ConditionalOnCloudPlatform` | 특정 클라우드일 때 |
| `@ConditionalOnSingleCandidate` | 그 타입의 후보 빈이 하나일 때 |

`@ConditionalOnMissingBean`은 사용자가 빈을 정의하면 자동 구성이 물러나게 하는 기본 장치다. 조건은 클래스와 `@Bean` 메서드에 붙일 수 있다.

조건 보고서는 `--debug`로 시작한다. 어떤 자동 구성이 맞았는지, 맞지 않았는지가 나온다.

## 스타터

스타터는 빈 jar에 의존성만 모은 모듈인 경우가 많다. 공식 스타터 이름은 `spring-boot-starter-*`다. 직접 만든 스타터는 `spring-boot`로 시작하면 안 된다. `acme-spring-boot-starter`처럼 앞에 프로젝트 이름을 둔다.

자동 구성 모듈과 스타터 모듈을 나눌 수 있다. 자동 구성 모듈은 `@AutoConfiguration`과 imports 파일을 담고, 스타터는 그 모듈과 필요한 라이브러리를 의존성으로 가져온다. 설정 키를 IDE가 보여 주게 하려면 `spring-boot-configuration-processor`로 메타데이터를 만든다.

## 이 노트에서 펼치지 않은 공식 페이지

- 조건 애너테이션의 속성 표 전체와 스타터 작성의 나머지 예시. 해당 절의 예를 따른다.
- 자동 구성 클래스 부록의 모듈별 목록. [22-packaging-build-howto.md](22-packaging-build-howto.md)에서 목록의 성격을 적는다.
