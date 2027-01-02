# Spring Boot란 무엇이고 프로젝트를 어떻게 시작하는가

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/index.html
- https://docs.spring.io/spring-boot/system-requirements.html
- https://docs.spring.io/spring-boot/installing.html
- https://docs.spring.io/spring-boot/tutorial/first-application/index.html
- https://docs.spring.io/spring-boot/reference/features/spring-application.html
- https://docs.spring.io/spring-framework/reference/overview.html

확인 시점 Spring Boot 문서 버전은 4.2.1이고, 시스템 요구 사항 페이지는 Spring Framework 7.1.1 이상을 요구한다고 적는다.

## Boot가 하는 일

문서 홈은 Spring Boot를 실행 가능한 독립형 운영용 Spring 애플리케이션을 만들게 돕는 도구로 설명한다. Spring 플랫폼과 서드파티 라이브러리에 대해 의견이 있는 기본값을 두고, 최소한의 수고로 시작할 수 있게 한다. 대부분의 Spring Boot 애플리케이션은 Spring 설정이 거의 필요 없다.

Java 애플리케이션은 `java -jar`로 시작하거나, 전통적인 war 배포로도 만들 수 있다.

문서 홈이 적는 목표는 다음과 같다.

- 모든 Spring 개발에 대해 훨씬 빠르고 널리 쓸 수 있는 시작 경험을 준다.
- 처음부터 의견이 있는 기본값을 주되, 요구가 기본값에서 벗어나기 시작하면 빨리 길을 비킨다.
- 임베디드 서버, 보안, 메트릭, 헬스 체크, 외부화 설정처럼 많은 프로젝트에 공통인 비기능 기능을 제공한다.
- 네이티브 이미지를 목표로 하지 않을 때는 코드 생성을 하지 않고, XML 설정을 요구하지 않는다.

Framework 개요는 Spring을 처음 시작하면 Boot 기반 애플리케이션을 만들어 Framework를 쓰기 시작하라고 권한다. Boot는 Framework 위에 있고, 설정보다 관례를 앞세우며, 가능한 빨리 실행되게 설계되었다고 한다. 기본 프로젝트는 [start.spring.io](https://start.spring.io)로 만들 수 있다. 이 주소는 Framework 개요와 Boot 첫 애플리케이션 튜토리얼이 직접 안내한다.

## 요구 사항

Spring Boot 4.2.1은 최소 Java 17이 필요하고, Java 27까지와 호환된다고 시스템 요구 사항 페이지가 적는다. Spring Framework 7.1.1 이상도 필요하다.

빌드 도구로 명시 지원하는 범위는 다음과 같다.

| 빌드 도구 | 버전 |
| --- | --- |
| Maven | 3.6.3 이상 |
| Gradle | Gradle 8.x(8.14 이상)와 9.x |

임베디드 서블릿 컨테이너는 Tomcat 11.0.x와 Jetty 12.1.x이며, 둘 다 Servlet 6.1이다. Servlet 6.1 이상과 호환되는 컨테이너에도 배포할 수 있다고 한다.

설치 페이지는 Java SDK 17 이상이 필요하다고 다시 적고, `java -version`으로 현재 설치를 확인하라고 한다. Spring Boot는 일반 Java 라이브러리와 같이 `spring-boot-*.jar`를 클래스패스에 넣으면 쓸 수 있다. 특별한 도구 연동이 필요 없고, 다른 Java 프로그램처럼 실행하고 디버그할 수 있다. jar를 직접 복사할 수도 있지만, Maven이나 Gradle처럼 의존성 관리를 지원하는 빌드 도구를 쓰라고 권한다.

CLI는 프로토타이핑용 선택 도구다. 설치 페이지는 Boot를 쓰는 데 CLI가 없어도 된다고 적는다. CLI 설치와 사용은 [09-install-cli-upgrade.md](09-install-cli-upgrade.md)에 있다.

## 첫 웹 애플리케이션

튜토리얼은 “Hello World!” 웹 애플리케이션을 만든다. Maven 또는 Gradle을 고를 수 있다. 단계를 줄이려면 start.spring.io에서 Web 스타터를 고르라고도 안내한다. 튜토리얼은 Java를 몰라도 따라갈 수 있다고 하면서, 기초부터 보려면 시작 전에 문서를 보라고 덧붙인다.

샘플은 자기 디렉터리에서 만들어야 한다. 아래 단계는 그 디렉터리가 현재 디렉터리라고 가정한다.

### Maven 프로젝트

`pom.xml`이 빌드 레시피다. 튜토리얼의 시작 POM은 `spring-boot-starter-parent`를 부모로 둔다.

```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.1</version>
</parent>
<groupId>com.example</groupId>
<artifactId>myproject</artifactId>
<version>0.0.1-SNAPSHOT</version>
```

`spring-boot-starter-parent`는 Maven 기본값과 `dependency-management`를 제공해, 관리되는 의존성의 `version`을 생략할 수 있게 한다. 부모만으로는 의존성이 생기지 않는다. `mvn dependency:tree`로 확인할 수 있다.

웹 애플리케이션이므로 `spring-boot-starter-webmvc`를 넣는다.

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
</dependencies>
```

다시 의존성 트리를 보면 Tomcat 웹 서버와 Spring Boot 자체가 포함된다. 스타터는 특정 종류의 애플리케이션을 개발할 때 필요할 법한 의존성을 모아 준다.

### Gradle 프로젝트

`build.gradle`이 빌드 스크립트다. 튜토리얼은 `java` 플러그인, `org.springframework.boot` 플러그인, `io.spring.dependency-management` 플러그인을 쓰고, Java 툴체인을 17로 둔다.

```gradle
plugins {
    id 'java'
    id 'org.springframework.boot' version '4.2.1'
    id 'io.spring.dependency-management' version '1.1.7'
}

dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-webmvc'
}
```

`org.springframework.boot` 플러그인은 기본값과 Gradle 작업을 주고, `io.spring.dependency-management`는 관리되는 의존성의 버전을 생략하게 한다. `gradle dependencies`로 의존성 트리를 볼 수 있다.

## 코드

기본 소스 위치는 `src/main/java`다. 튜토리얼의 Java 예는 다음과 같다.

```java
package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@SpringBootApplication
public class MyApplication {

    @RequestMapping("/")
    String home() {
        return "Hello World!";
    }

    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}
```

`@RestController`는 스테레오타입 애너테이션이다. 코드를 읽는 사람과 Spring에게 이 클래스가 웹 컨트롤러라는 힌트를 준다. `@RequestMapping("/")`는 `/` 경로의 HTTP 요청을 `home` 메서드에 연결한다. `@RestController`는 반환 문자열을 호출자에게 그대로 쓰게 한다. 튜토리얼은 이 두 애너테이션을 Spring MVC 애너테이션으로 적는다.

`@SpringBootApplication`은 `@SpringBootConfiguration`, `@EnableAutoConfiguration`, `@ComponentScan`을 합친 메타 애너테이션이다. `@EnableAutoConfiguration`은 추가한 jar를 보고 설정을 짐작한다. `spring-boot-starter-webmvc`가 Tomcat과 Spring MVC를 넣었으므로, 자동 구성은 웹 애플리케이션이라고 보고 Spring을 맞춘다. 스타터와 자동 구성은 함께 잘 동작하도록 설계되었지만 서로 직접 묶여 있지 않다. 스타터 밖의 jar를 골라도 Boot는 자동 구성을 시도한다.

`main`은 Java의 일반적인 진입점 관례를 따르고, `SpringApplication.run`에 위임한다. `MyApplication.class`는 주 Spring 컴포넌트를 알려 주고, `args`는 명령줄 인자를 넘긴다. Spring이 시작되고, 자동 구성된 Tomcat이 시작된다.

`SpringApplication` 장은 `main()`에서 시작하는 애플리케이션을 부트스트랩하는 편리한 방법이라고 설명한다. 많은 경우 정적 `SpringApplication.run(Class, String...)`에 위임하면 된다. 기본 로그 수준은 `INFO`이고, 활성 프로파일이 없으면 `default` 프로파일로 넘어간다는 시작 로그 예가 문서에 있다. 배너, 지연 초기화, 가용성 상태, 가상 스레드 같은 `SpringApplication`의 나머지 절은 [10-spring-application.md](10-spring-application.md)에 있다.

애플리케이션이 시작된 뒤, 트래픽을 받기 전에 한 번 실행할 코드가 있으면 `ApplicationRunner` 또는 `CommandLineRunner`를 구현한다. 둘 다 `run` 메서드 하나를 가지며, `SpringApplication.run(…)`이 끝나기 직전에 호출된다. `CommandLineRunner`는 인자를 문자열 배열로 받고, `ApplicationRunner`는 `ApplicationArguments`를 쓴다.

```java
@Component
public class MyCommandLineRunner implements CommandLineRunner {

    @Override
    public void run(String... args) {
        // Do something...
    }
}
```

## 실행

Maven에서는 `mvn spring-boot:run`, Gradle에서는 `gradle bootRun`으로 시작한다. 브라우저에서 `localhost:8080`을 열면 `Hello World!`가 보인다. 끝낼 때는 `ctrl-c`를 누른다.

운영에 쓸 수 있는 자기완결 실행 jar를 만들려면 Maven에서는 `spring-boot-maven-plugin`을 넣고 `mvn package`를 실행한다. Gradle에서는 `gradle bootJar`를 실행한다. 그 jar를 `java -jar`로 실행할 수 있다. 패키징과 실행의 자세한 사용은 [07-packaging-and-running.md](07-packaging-and-running.md)에 있다.

## 이 노트에서 이어서 볼 노트

- 설치, CLI, 업그레이드: [09-install-cli-upgrade.md](09-install-cli-upgrade.md)
- `SpringApplication`의 나머지 절: [10-spring-application.md](10-spring-application.md)
- GraalVM 네이티브 애플리케이션: [22-packaging-build-howto.md](22-packaging-build-howto.md)

튜토리얼이 가리키는 start.spring.io 사용자 가이드는 Boot·Framework 레퍼런스가 아니라서 이 폴더에서 본문을 펼치지 않았다.
