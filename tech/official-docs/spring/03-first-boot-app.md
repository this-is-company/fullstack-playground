# 첫 Spring Boot 애플리케이션

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/tutorial/first-application/index.html
- https://start.spring.io

튜토리얼은 Spring Boot의 핵심 기능을 보여 주는 작은 “Hello World!” 웹 애플리케이션을 만든다. Maven 또는 Gradle을 고를 수 있다. 단계를 줄이려면 start.spring.io에서 Web 스타터를 고르라고도 안내한다. 튜토리얼은 Java를 몰라도 따라갈 수 있다고 하면서, 기초부터 보려면 시작 전에 문서를 보라고 덧붙인다.

## 프로젝트 뼈대

Maven을 쓰면 `pom.xml`이 빌드 레시피다. 튜토리얼의 시작 POM은 `spring-boot-starter-parent`를 부모로 둔다.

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

웹 애플리케이션이므로 `spring-boot-starter-webmvc`를 의존성에 넣는다. 스타터는 특정 종류의 애플리케이션에 필요할 법한 의존성을 모아 준다. `spring-boot-starter-parent`는 Maven 기본값과 dependency-management를 제공해, 관리되는 의존성의 `version`을 생략할 수 있게 한다.

Gradle 쪽에서는 `org.springframework.boot` 플러그인과 `io.spring.dependency-management` 플러그인을 쓰고, 같은 스타터를 `implementation 'org.springframework.boot:spring-boot-starter-webmvc'`로 넣는다.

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

`@RestController`는 이 클래스가 웹 요청을 다루는 컨트롤러라는 힌트다. `@RequestMapping("/")`는 `/` 경로의 HTTP 요청을 `home` 메서드에 연결한다. `@RestController`는 반환 문자열을 호출자에게 그대로 쓰게 한다. 이 두 애너테이션은 Spring MVC의 것이며 Spring Boot만의 것은 아니라고 튜토리얼이 적는다.

`@SpringBootApplication`은 `@SpringBootConfiguration`, `@EnableAutoConfiguration`, `@ComponentScan`을 합친 메타 애너테이션이다. `@EnableAutoConfiguration`은 추가한 jar를 보고 설정을 짐작한다. `spring-boot-starter-webmvc`가 Tomcat과 Spring MVC를 넣었으므로, 자동 구성은 웹 애플리케이션이라고 보고 Spring을 맞춘다. 스타터와 자동 구성은 함께 잘 동작하도록 설계되었지만 서로 직접 묶여 있지는 않다.

`main`은 `SpringApplication.run`에 위임한다. Spring이 시작되고, 자동 구성된 Tomcat이 시작된다.

## 실행과 실행 가능 jar

Maven에서는 `mvn spring-boot:run`, Gradle에서는 `gradle bootRun`으로 시작한다. 브라우저에서 `localhost:8080`을 열면 `Hello World!`가 보인다. 끝낼 때는 `ctrl-c`를 누른다.

운영에 쓸 수 있는 자기완결 실행 jar를 만들려면 Maven에서는 `spring-boot-maven-plugin`을 넣고 `mvn package`를 실행한다. Gradle에서는 `gradle bootJar`를 실행한다. 그 jar를 `java -jar`로 실행할 수 있다. Spring Boot는 중첩 jar를 그대로 두는 방식을 쓴다고 튜토리얼이 설명한다.

구조화, 외부 설정, 프로파일, 테스트는 Boot 레퍼런스의 다음 장에 있으며 이 노트에서는 첫 튜토리얼까지 펼쳤다.
