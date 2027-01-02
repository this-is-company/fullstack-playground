# Java 대상 버전과 툴체인

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/mini/guide-java-target.html
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/guides/mini/guide-using-toolchains.html
- https://maven.apache.org/plugins/maven-compiler-plugin/
- https://maven.apache.org/download.cgi

프로젝트는 실행 때 지원하는 Java 버전보다 새로운 JDK로 빌드해야 하는 경우가 많다. 이 가이드는 Compiler 플러그인에 어떤 Java 버전으로 컴파일할지 알려 주는 방법을 설명한다.

## `release` 옵션

JDK 9부터 `javac`는 `--release`로 어떤 Java SE 릴리스를 대상으로 빌드할지 받는다. 예를 들어 JDK 21로 Maven을 실행하면서 Java 8을 대상으로 빌드할 수 있다. `--release`는 지정한 릴리스의 언어 규칙으로 컴파일하고, 생성된 클래스가 그 릴리스와 그 릴리스의 공개 API를 대상으로 하게 한다. 아래의 옛 `-source`, `-target`과 달리, 이전 Java SE에 없는 API를 쓰면 컴파일러가 오류를 낸다.

옵션은 `maven.compiler.release` 프로퍼티로 줄 수 있다.

```xml
<properties>
  <maven.compiler.release>17</maven.compiler.release>
</properties>
```

또는 플러그인의 `release` 파라미터로 직접 설정한다.

```xml
<plugin>
  <groupId>org.apache.maven.plugins</groupId>
  <artifactId>maven-compiler-plugin</artifactId>
  <version>3.16.0</version>
  <configuration>
    <release>17</release>
  </configuration>
</plugin>
```

값은 Java 9부터의 버전 문자열 규칙(JEP 223)을 따른다. `1.8`이 아니라 `8`이라고 쓴다. 지원하는 `release` 값은 사용 중인 JDK의 릴리스와, 그 이전 제한된 개수의 릴리스다.

빠른 시작 아키타입 POM은 `maven.compiler.release`를 `17`로 둔다. 5분 가이드는 Maven 3.9.0 이상이 Java 9 이상을 기본으로 대상으로 할 수 있는 compiler 플러그인을 쓴다고 하고, 대상 릴리스를 프로퍼티로 맞추며 플러그인 버전을 고정해 Maven 버전에 따라 빌드가 바뀌지 않게 하라고 한다. 5분 가이드가 예로 드는 고정 버전은 compiler 플러그인 3.16.0, 대상 Java 17이다.

### JDK 8에서 빌드할 때

`--release`는 JDK 8에서 지원되지 않는다. Compiler 플러그인 3.13.0부터, 기본 compiler id `javac`에서는 `release`가 Java 9 이상에서만 효과가 있고, JDK 8에서는 플러그인이 `source`와 `target`을 컴파일러에 넘긴다. Java 8을 대상으로 하고 JDK 8과 JDK 9 이상에서 모두 빌드하는 프로젝트는 세 값을 모두 적을 수 있다.

```xml
<configuration>
  <release>8</release>
  <source>8</source>
  <target>8</target>
</configuration>
```

더 오래된 플러그인이나 `javac`가 아닌 `compilerId`를 쓰면, JDK 9 이상에서만 `maven.compiler.release`를 켜는 프로파일을 쓴다.

```xml
<profiles>
  <profile>
    <id>set-compiler-release</id>
    <activation>
      <jdk>[9,)</jdk>
    </activation>
    <properties>
      <maven.compiler.release>8</maven.compiler.release>
    </properties>
  </profile>
</profiles>
```

## `source`와 `target`

`release`를 쓸 수 없을 때만 `-source`와 `-target`을 쓴다. 예를 들어 JDK 8에서 플러그인 버전이 3.13.0보다 낮을 때다. 여기서도 JEP 223 버전 문자열을 쓴다. Java 8 언어 기능을 쓰고 Java 8 JVM과 호환되는 클래스를 만들려면 다음 프로퍼티를 넣는다.

```xml
<properties>
  <maven.compiler.source>8</maven.compiler.source>
  <maven.compiler.target>8</maven.compiler.target>
</properties>
```

`target`만 맞춰서는 그 버전 JRE에서 코드가 실행된다고 보장하지 않는다. 이후 JRE에만 있는 API를 쓰면 실행 때 linkage error가 난다. 이를 피하려면 `release`를 쓰거나, 대상 JRE에 맞게 boot classpath를 맞추거나, Animal Sniffer Maven Plugin으로 API 사용을 검사한다.

`source`만 맞춰서도 그 버전 JDK에서 컴파일된다고 보장하지 않는다. Maven을 실행하는 JDK와 다른 특정 JDK로 컴파일하려면 툴체인 가이드를 본다.

Compiler 플러그인 소개 페이지는 기본 `source`와 기본 `target`이 Maven을 실행하는 JDK와 관계없이 둘 다 `8`이라고 적고, `release`를 설정해 이 기본값을 바꾸라고 권한다. 시작 아키타입은 이미 `maven.compiler.release`를 넣는다.

## Maven을 실행하는 JDK와 빌드 JDK

다운로드 페이지는 Maven 3.10+가 실행에 JDK 8 이상이 필요하고, 툴체인으로 1.3 등 다른 JDK 버전을 대상으로 빌드할 수 있다고 한다. Maven 4.0+는 실행에 JDK 17 이상이 필요하고, 툴체인으로 8 등을 대상으로 빌드할 수 있다. What's new 페이지도 Java 17은 Maven을 실행하는 데만 필요하고, 더 오래된 Java를 대상으로 컴파일하는 설정은 그대로라고 한다.

툴체인으로 빌드 JDK를 고르는 방법은 [11-settings-and-config.md](11-settings-and-config.md)에 있다. 요지는 `maven-toolchains-plugin`과 `~/.m2/toolchains.xml`을 함께 두는 것이다. 툴체인이 없을 때는 compiler 플러그인의 `fork`와 `executable`로 특정 `javac`를 가리킬 수 있지만, 그 설정은 compiler에만 영향을 주고 다른 플러그인에는 영향을 주지 않는다.

## 이 노트에서 펼치지 않은 공식 페이지

- Compiler 플러그인 4.x의 `<sources>`와 `<targetVersion>`. Maven 4 전용에 가깝다.
- Building Multi-Release JARs 가이드.
- Animal Sniffer 플러그인 매뉴얼.
- 비 javac 컴파일러 사용 가이드.
- Maven 4 compiler 플러그인 베타의 파라미터 표.
