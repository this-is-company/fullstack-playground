# 패키징과 실행

확인일: 2027-01-01

공식 출처:

- https://docs.spring.io/spring-boot/reference/using/running-your-application.html
- https://docs.spring.io/spring-boot/reference/using/packaging-for-production.html
- https://docs.spring.io/spring-boot/tutorial/first-application/index.html
- https://docs.spring.io/spring-boot/maven-plugin/packaging.html
- https://docs.spring.io/spring-boot/gradle-plugin/packaging.html
- https://docs.spring.io/spring-boot/how-to/deployment/traditional-deployment.html
- https://docs.spring.io/spring-boot/reference/packaging/index.html

## 실행

애플리케이션을 jar로 패키징하고 임베디드 HTTP 서버를 쓰면, 다른 프로그램처럼 실행할 수 있다. 디버그도 같다. 특별한 IDE 플러그인이나 확장이 필요 없다. 이 절의 선택지는 로컬 개발 실행에 맞다. 운영 배포는 운영용 패키징을 본다. 이 절은 jar 기반 패키징만 다룬다. war로 패키징하면 서버와 IDE 문서를 보라고 한다.

### IDE에서 실행

Spring Boot 애플리케이션은 IDE에서 Java 애플리케이션으로 실행할 수 있다. 먼저 프로젝트를 가져와야 한다. 가져오는 단계는 IDE와 빌드 시스템에 따라 다르다. 대부분의 IDE는 Maven 프로젝트를 바로 가져올 수 있다. 웹 애플리케이션을 실수로 두 번 실행하면 “Port already in use” 오류가 난다. Spring Tools 사용자는 `Run` 대신 `Relaunch`를 써서 기존 인스턴스를 닫을 수 있다.

### 패키지된 애플리케이션 실행

Spring Boot Maven 또는 Gradle 플러그인으로 실행 가능 jar를 만들었다면 `java -jar`로 실행한다.

```shell
java -jar target/myapplication-0.0.1-SNAPSHOT.jar
```

원격 디버깅을 켠 채로 패키지된 애플리케이션을 실행할 수도 있다.

```shell
java -agentlib:jdwp=server=y,transport=dt_socket,address=8000,suspend=n \
     -jar target/myapplication-0.0.1-SNAPSHOT.jar
```

### Maven 플러그인과 Gradle 플러그인

Spring Boot Maven 플러그인의 `run` 골은 애플리케이션을 빠르게 컴파일하고 실행한다. IDE에서처럼 exploded 형태로 실행된다.

```shell
mvn spring-boot:run
```

JVM 옵션은 `MAVEN_OPTS`로 줄 수 있다. 문서 예는 `export MAVEN_OPTS=-Xmx1024m`이다.

Spring Boot Gradle 플러그인의 `bootRun` 작업도 exploded 형태로 실행한다. `org.springframework.boot`와 `java` 플러그인을 적용하면 `bootRun`이 추가된다.

```shell
gradle bootRun
```

Gradle 쪽 JVM 옵션 예는 `export JAVA_OPTS=-Xmx1024m`이다.

### 핫 스와핑

Spring Boot 애플리케이션은 평범한 Java 애플리케이션이므로 JVM 핫 스와핑이 기본으로 동작해야 한다. JVM 핫 스와핑이 바꿀 수 있는 바이트코드는 제한적이다. 더 완전한 해법으로 JRebel을 쓸 수 있다고 문서가 적는다. `spring-boot-devtools` 모듈은 빠른 애플리케이션 재시작을 지원한다. 자세한 내용은 How-to Guides의 Hot Swapping 절에 있으며, 이 노트에서는 그 본문을 펼치지 않았다.

첫 애플리케이션 튜토리얼의 개발 실행도 같다. Maven은 `mvn spring-boot:run`, Gradle은 `gradle bootRun`이고, `localhost:8080`에서 `Hello World!`를 확인한 뒤 `ctrl-c`로 끝낸다.

## 실행 가능 jar

튜토리얼은 운영에서 실행할 수 있는 완전히 자기완결적인 실행 jar를 만드는 것으로 예를 마친다. 실행 jar는 컴파일된 클래스와 실행에 필요한 모든 jar 의존성을 담은 아카이브다. uber jar 또는 fat jar라고도 부른다.

Java는 jar 안에 들어 있는 jar, 즉 중첩 jar를 로드하는 표준 방법을 제공하지 않는다. 많은 개발자는 모든 의존성의 클래스를 한 아카이브에 넣는 uber jar를 쓴다. 그 방식은 어떤 라이브러리가 들어 있는지 보기 어렵고, 여러 jar가 같은 파일 이름을 쓰지만 내용이 다를 때 문제가 될 수 있다. Spring Boot는 다른 접근을 취해 jar를 직접 중첩하게 한다.

### Maven

실행 jar를 만들려면 `pom.xml`에 `spring-boot-maven-plugin`을 넣는다.

```xml
<build>
    <plugins>
        <plugin>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-maven-plugin</artifactId>
        </plugin>
    </plugins>
</build>
```

`spring-boot-starter-parent` POM은 `repackage` 골을 묶는 `<executions>` 설정을 포함한다. 부모 POM을 쓰지 않으면 그 설정을 직접 선언해야 한다.

`mvn package`를 실행하면 `target`에 실행 jar가 생긴다. 튜토리얼 예의 파일 이름은 `myproject-0.0.1-SNAPSHOT.jar`이고, 크기는 약 18 MB라고 적혀 있다. 안을 보려면 `jar tvf`를 쓴다. `target`에는 더 작은 `myproject-0.0.1-SNAPSHOT.jar.original`도 있다. 이것은 Spring Boot가 다시 패키징하기 전에 Maven이 만든 원래 jar다.

실행은 다음과 같다.

```shell
java -jar target/myproject-0.0.1-SNAPSHOT.jar
```

Maven 플러그인 문서는 실행 가능 아카이브 패키징이 `repackage` 골로 수행된다고 설명한다. `repackage`는 `package` 단계가 만든 소스 jar 또는 war 위에서 동작하므로, 명령줄에서 쓰려면 `mvn package spring-boot:repackage`처럼 `package` 단계를 포함해야 한다. `spring-boot-starter-parent`를 쓰면 `repackage` 실행이 이미 구성되어 플러그인 정의만 추가하면 된다.

기본적으로 원래의 실행 불가능 산출물 이름은 `.original`로 바뀐다. 사용자 정의 classifier로 원래 산출물을 유지할 수도 있다. `spring-boot-devtools`와 `spring-boot-docker-compose` 모듈은 기본적으로 자동 제외된다. `excludeDevtools`와 `excludeDockerCompose`로 제어할 수 있다. war 패키징에서 이 제외가 동작하려면 그 의존성을 optional 또는 `provided` 범위로 두어야 한다. optional 의존성은 기본적으로 포함되지 않는다.

### Gradle

실행 jar는 `gradle bootJar`로 만든다. 결과물은 `build/libs`에 있다. 튜토리얼 예는 `build/libs/myproject-0.0.1-SNAPSHOT.jar`를 `java -jar`로 실행한다.

```shell
gradle bootJar
java -jar build/libs/myproject-0.0.1-SNAPSHOT.jar
```

Gradle 플러그인 문서는 `java` 플러그인이 적용되면 `bootJar` 작업이 자동으로 만들어진다고 설명한다. `assemble` 작업은 `bootJar`에 의존하도록 자동 구성되므로, `assemble`이나 `build`를 실행해도 `bootJar`가 실행된다. `war` 플러그인을 적용하면 `bootWar`가 만들어지고, `assemble`은 `bootWar`에 의존한다.

## war 배포

Spring Boot는 전통적인 배포도 지원한다. 배포 가능한 war를 만드는 첫 단계는 `SpringBootServletInitializer` 하위 클래스를 두고 `configure`를 재정의하는 것이다. 보통 메인 클래스가 `SpringBootServletInitializer`를 확장한다.

```java
@SpringBootApplication
public class MyApplication extends SpringBootServletInitializer {

    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
        return application.sources(MyApplication.class);
    }

    public static void main(String[] args) {
        SpringApplication.run(MyApplication.class, args);
    }
}
```

Maven과 `spring-boot-starter-parent`를 쓰면 `pom.xml`의 packaging을 `war`로 바꾸면 된다.

```xml
<packaging>war</packaging>
```

Gradle은 `war` 플러그인을 적용한다. 마지막 단계는 임베디드 서블릿 컨테이너가, war를 배포할 서블릿 컨테이너와 간섭하지 않게 하는 것이다. Maven에서는 임베디드 서블릿 컨테이너 의존성을 `provided`로 표시한다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-tomcat</artifactId>
    <scope>provided</scope>
</dependency>
```

Gradle에서 실행도 되고 외부 컨테이너에도 배포되는 war를 만들려면, 임베디드 서블릿 컨테이너 런타임을 `providedRuntime`에 넣는다. 공식 Groovy 예는 다음과 같다.

```gradle
dependencies {
    implementation('org.springframework.boot:spring-boot-starter-webmvc')
    providedRuntime('org.springframework.boot:spring-boot-starter-tomcat-runtime')
}
```

이렇게 하면 런타임 jar가 war의 `WEB-INF/lib-provided`에 들어가, 외부 컨테이너의 클래스와 충돌하지 않는다. 같은 페이지의 Kotlin 예는 `spring-boot-starter-web`을 적고 있다. 빌드 시스템 페이지는 `spring-boot-starter-web`을 `spring-boot-starter-webmvc`를 위해 deprecated로 표시한다.

Spring WebFlux는 서블릿 API에 엄격히 의존하지 않고 기본적으로 임베디드 Reactor Netty에서 배포되므로, WebFlux 애플리케이션의 War 배포는 지원하지 않는다고 how-to가 적는다.

## 운영 패키징의 다음 단계

“Packaging Your Application for Production” 페이지는 운영 배포를 위한 패키징과 최적화 선택지가 많다고만 적고, Packaging Spring Boot Applications 절을 보라고 안내한다. 헬스, 감사, 메트릭의 REST 또는 JMX 엔드포인트 같은 운영 준비 기능이 필요하면 `spring-boot-actuator`를 추가하라고 한다.

Packaging Spring Boot Applications 입구는 배포용으로 애플리케이션을 최적화하는 기술로 GraalVM 네이티브 이미지, AOT cache, Checkpoint and Restore를 들고, Docker 컨테이너 패키징은 Container Images 절을 보라고 한다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven 플러그인 패키징 페이지의 Layered Jar or War, 파라미터 상세, Custom Classifier, Custom Name, JAR Tools, 의존성 제외의 나머지
- Gradle 플러그인 패키징 페이지의 메인 클래스 구성, 개발 전용 의존성, unpack이 필요한 라이브러리, PropertiesLauncher, 계층형 jar/war
- Maven·Gradle 플러그인의 Running 페이지 상세, Getting Started, OCI 이미지 패키징
- How-to의 Convert an Existing Application to Spring Boot, Deploying a WAR to WebLogic, Deploying to the Cloud, Installing Spring Boot Applications
- Packaging 장의 Efficient Deployments, AOT Cache, Ahead-of-Time Processing With the JVM, GraalVM Native Images, Checkpoint and Restore, Container Images
- 실행 가능 jar 형식 명세와 중첩 jar 명세
- Actuator 장과 Actuator REST API의 개별 페이지
- Developer Tools 장과 How-to의 Hot Swapping 본문
