# 첫 Maven 프로젝트와 빌드

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/introduction/introduction-to-archetypes.html
- https://maven.apache.org/run.html

이 노트는 설치가 끝난 뒤 학습자가 따라가는 공식 시작 가이드를 정리한다. 5분 가이드는 줄인 입문이고, Getting Started 가이드가 같은 흐름을 더 길게 설명한다. 철학과 역사 페이지는 열지 않았다.

## Maven이 하는 일

Getting Started 가이드는 Maven을 빌드, 문서, 보고, 의존성, SCM, 릴리스, 배포를 다루는 프로젝트 관리·이해 도구로 설명한다. 관례를 써서 빌드 기반을 표준화한다. 작은 프로젝트에도 쓸 수 있지만, 팀에서 빌드 기반을 Maven에 맡길 때 효과가 커진다고 한다.

실행 문법은 [Running Apache Maven](https://maven.apache.org/run.html)이 다음과 같이 적는다.

```
mvn [options] [<goal(s)>] [<phase(s)>]
```

옵션 목록은 `mvn -h`로 본다. 흔한 빌드는 `mvn verify`다. 다른 프로젝트에서 재사용하려면 `mvn install`을 쓰고, 저장소 관리자에 올리려면 `mvn clean deploy`를 쓴다.

## 프로젝트 만들기

아키타입은 프로젝트 템플릿이다. 사용자 입력과 합쳐 동작하는 Maven 프로젝트를 만든다. 공식 아키타입 목록은 Maven Archetype Bundles에 있다. 대화형으로 만들려면 `mvn archetype:generate`만 실행한다.

시작 가이드가 쓰는 비대화형 명령은 다음과 같다.

```
mvn archetype:generate -DgroupId=com.mycompany.app -DartifactId=my-app -DarchetypeArtifactId=maven-archetype-quickstart -DarchetypeVersion=1.5 -DinteractiveMode=false
```

처음 실행하면 플러그인과 아티팩트를 로컬 저장소로 받느라 오래 걸릴 수 있다. 원격 서버가 시간 초과하면 명령을 몇 번 다시 실행해야 할 수도 있다고 5분 가이드가 적는다. `artifactId`와 같은 이름의 디렉터리가 생기므로 `cd my-app`으로 들어간다.

```
my-app
|-- .mvn
|   |-- jvm.config
|   `-- maven.config
|-- pom.xml
`-- src
    |-- main
    |   `-- java
    |       `-- com
    |           `-- mycompany
    |               `-- app
    |                   `-- App.java
    `-- test
        `-- java
            `-- com
                `-- mycompany
                    `-- app
                        `-- AppTest.java
```

`src/main/java`는 애플리케이션 소스, `src/test/java`는 테스트 소스, `pom.xml`은 POM이다. `.mvn`의 두 파일은 비어 있다. `.mvn/maven.config`는 이 프로젝트의 모든 빌드에 붙일 명령줄 옵션, `.mvn/jvm.config`는 JVM 옵션이다. 생성 중에 `Don't override file` 경고가 세 번 나올 수 있는데, 디렉터리가 이미 있었다는 뜻이고 프로젝트는 정상 생성된다.

웹 애플리케이션은 다음처럼 만든다. 한 줄로 실행한다.

```
mvn archetype:generate \
    -DarchetypeGroupId=org.apache.maven.archetypes \
    -DarchetypeArtifactId=maven-archetype-webapp \
    -DgroupId=com.mycompany.app \
    -DartifactId=my-webapp
```

이 POM은 `<packaging>war</packaging>`을 쓰고, `mvn package`하면 `target/my-webapp.war`가 생긴다.

## 아키타입이 만드는 POM

5분 가이드가 보여 주는 POM의 핵심만 옮긴다. `pluginManagement` 안의 플러그인 목록은 가이드가 `... lots of helpful plugins`로 줄여 두었다.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1.0-SNAPSHOT</version>

  <name>my-app</name>
  <url>http://www.example.com</url>

  <properties>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <maven.compiler.release>17</maven.compiler.release>
  </properties>

  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>org.junit</groupId>
        <artifactId>junit-bom</artifactId>
        <version>5.11.0</version>
        <type>pom</type>
        <scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>

  <dependencies>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter-api</artifactId>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter-params</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>
```

Getting Started 가이드가 짚는 요소는 다음과 같다.

- `project`: 모든 `pom.xml`의 최상위 요소.
- `modelVersion`: 이 POM이 쓰는 객체 모델 버전.
- `groupId`: 조직 또는 그룹의 식별자. 보통 도메인 이름을 거꾸로 쓴다. Maven 플러그인의 groupId 예는 `org.apache.maven.plugins`.
- `artifactId`: 이 프로젝트가 만드는 주 아티팩트의 기본 이름. 결과 파일은 보통 `<artifactId>-<version>.<ext>` 형태다. 예: `myapp-1.0.jar`.
- `version`: 아티팩트 버전. `SNAPSHOT`은 개발 중임을 뜻한다.
- `name`, `url`: 생성 문서에 쓰이는 표시 이름과 사이트 주소.
- `properties`: POM 안에서 쓰는 값 자리.
- `dependencies`: 의존성 목록.
- `build`: 디렉터리 구조와 플러그인.

`archetype:generate`에서 `archetype`은 플러그인 접두어이고, `generate`는 그 플러그인의 골이다. 플러그인은 공통 목적의 골 모음이다.

## 컴파일, 테스트, 패키지, 설치

`pom.xml`이 있는 디렉터리에서 실행한다.

```
mvn compile
```

컴파일된 클래스는 `${project.basedir}/target/classes`에 간다. 표준 관례를 따르면 소스 위치와 출력 위치를 POM에 적지 않아도 된다. 처음 실행에서는 필요한 플러그인을 받느라 시간이 걸린다. Getting Started 가이드의 예 출력은 `compiler:3.13.0:compile`이 `javac [debug release 17]`로 컴파일한다고 보여 준다. 5분 가이드는 Maven 3.9.0 이상에서 기본 compiler 플러그인이 Java 9 이상을 대상으로 할 수 있다고 하고, `maven.compiler.release`를 17, 21, 25처럼 맞추며 플러그인 버전을 고정하라고 한다. 자세한 대상 버전은 [14-java-target-and-toolchains.md](14-java-target-and-toolchains.md)에 있다.

```
mvn test
```

테스트 전에 메인 코드를 다시 컴파일한다. 테스트만 컴파일하고 실행하지 않으려면 `mvn test-compile`을 쓴다. Surefire가 기본으로 찾는 테스트 파일 이름은 `**/Test*.java`, `**/*Test.java`, `**/*Tests.java`, `**/*TestCase.java`이고, 제외는 `**/Abstract*Test.java`, `**/Abstract*TestCase.java`다.

```
mvn package
```

`target`에 JAR가 생긴다. 5분 가이드는 다음으로 확인하라고 한다.

```
java -cp target/my-app-1.0-SNAPSHOT.jar com.mycompany.app.App
```

로컬 저장소(기본 `${user.home}/.m2/repository`)에 넣으려면 `mvn install`을 실행한다. 출력은 POM과 JAR가 `com/mycompany/app/my-app/1.0-SNAPSHOT/` 아래에 설치된다고 보여 준다. 이전 빌드 산출물을 지우려면 `mvn clean`을 쓴다. `target` 디렉터리가 지워진다.

`package`는 골이 아니라 단계다. 단계를 주면 그 단계까지 순서대로 실행된다. `compile`을 주면 `validate`부터 `compile`까지 간다. 단계 목록은 [06-lifecycle.md](06-lifecycle.md)에 있다.

## SNAPSHOT

버전 끝이 `-SNAPSHOT`이면 개발 브랜치의 최신 코드를 가리키며, 코드가 안정적이라는 보장이 없다. `SNAPSHOT`이 없는 릴리스 버전은 바뀌지 않는다. SNAPSHOT은 그 릴리스보다 “이전” 개발 버전이다. 릴리스 과정에서 `x.y-SNAPSHOT`은 `x.y`가 되고, 다음 개발 버전은 `x.(y+1)-SNAPSHOT`이 된다. 예: `1.0-SNAPSHOT`을 `1.0`으로 릴리스하면 다음 개발 버전은 `1.1-SNAPSHOT`이다.

## 리소스와 필터링

JAR에 넣을 리소스는 `src/main/resources`에 둔다. 그 안의 디렉터리와 파일은 JAR 루트부터 같은 구조로 들어간다. Maven이 만든 JAR에는 `META-INF/MANIFEST.MF`와 `META-INF/maven/<groupId>/<artifactId>/pom.xml`, `pom.properties`도 들어간다. 테스트용 리소스는 `src/test/resources`에 두고, 테스트에서 `getClass().getResourceAsStream("/test.properties")`처럼 읽는다.

빌드 시점 값을 넣으려면 리소스 파일에 `${<property name>}`을 쓰고, 해당 리소스 디렉터리의 `filtering`을 `true`로 둔다. 기본값은 `false`라서, 기본 디렉터리를 쓰더라도 `build/resources/resource`를 적어 기본값을 덮어야 한다.

```xml
<build>
  <resources>
    <resource>
      <directory>src/main/resources</directory>
      <filtering>true</filtering>
    </resource>
  </resources>
</build>
```

값은 POM 프로퍼티, `settings.xml`, 외부 프로퍼티 파일(`build/filters/filter`), 시스템 프로퍼티에서 올 수 있다. `${project.name}`, `${project.version}`처럼 모델 필드를 참조할 수 있다. 필터링은 `process-resources` 단계에서 일어난다. `mvn process-resources "-Dcommand.line.prop=hello again"`처럼 명령줄 `-D`도 쓸 수 있다.

## 외부 의존성, 배포, 여러 프로젝트

시작 가이드는 JUnit을 이미 쓰고 있다고 보고, 외부 의존성에는 보통 `groupId`, `artifactId`, `version`, `scope`가 필요하다고 한다. 범위 값은 `compile`, `test`, `runtime` 등이다. Maven은 로컬 저장소를 보고, 없으면 원격 저장소에서 받는다. 기본 원격 저장소는 https://repo.maven.apache.org/maven2/ 이다. Central에서 좌표를 찾을 때는 groupId의 점을 디렉터리로 바꾸고, 그 아래 `maven-metadata.xml`의 버전 목록을 본다. 가이드는 메타데이터의 `release`가 마지막 배포 릴리스이지, 꼭 쓰고 싶은 안정판은 아닐 수 있다고 한다. Log4j API 예는 확인 시점 메타데이터의 `release`가 3.0.0-beta2이고, 가이드는 안정판 2.26.1을 골랐다. 버전 디렉터리에는 jar, pom, `.md5`, `.sha1`, `.asc`가 있다.

원격 저장소에 배포하려면 POM의 `distributionManagement`에 저장소 URL을, `settings.xml`의 `servers`에 인증을 둔다. 가이드 예는 `scp://`와 개인 키다. 비밀번호는 [암호화 가이드](https://maven.apache.org/guides/mini/guide-encryption.html)를 보라고 한다.

여러 모듈을 한 번에 빌드하려면 부모 POM의 packaging을 `pom`으로 두고 `modules`에 `my-app`, `my-webapp`을 적는다. 웹 모듈이 JAR 모듈에 의존하면, 부모에서 `mvn verify`할 때 JAR가 먼저 빌드되고 WAR의 `WEB-INF/lib`에 들어간다. `test` 범위의 JUnit은 WAR에 들어가지 않는다. 재귀를 끄려면 `--non-recursive`를 쓴다. 자세한 내용은 [05-inheritance-and-variables.md](05-inheritance-and-variables.md)와 [13-multiple-modules.md](13-multiple-modules.md)에 있다.

## 사이트

POM만으로도 `mvn site`를 실행하면 `target/site` 아래에 문서가 생긴다. 기존 프로젝트에 사이트 뼈대를 넣으려면 사이트 아키타입을 쓴다. 본격적인 사이트 작성은 Creating a Site 가이드에 있다.

```
mvn archetype:generate \
  -DarchetypeGroupId=org.apache.maven.archetypes \
  -DarchetypeArtifactId=maven-archetype-site \
  -DgroupId=com.mycompany.app \
  -DartifactId=my-app-site
```

## 이 노트에서 펼치지 않은 공식 페이지

- The Philosophy of Maven, The History of Maven.
- Maven Archetype Bundles의 아키타입 목록 전체, 아키타입 만들기·테스트 가이드.
- Creating a Site의 본문. `mvn site` 실행만 적었다.
- Getting Started 가이드의 Ant 비교 예. 가이드는 Ant XML이 필요하다고 보여 주지만, 이 노트는 Maven 쪽 사용만 적었다.
- 5분 가이드 출력 예의 전체 로그. `BUILD SUCCESS`로 끝나는 흐름만 적었다.
