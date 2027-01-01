# Commons Weaver

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-weaver/
- https://commons.apache.org/proper/commons-weaver/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Weaver](https://commons.apache.org/proper/commons-weaver/)는 컴파일된 바이트코드를 쉽게 강화하고 엮는 방법을 제공한다. Java 언어로 풀 수 없는 문제가 있을 때, 애노테이션 처리로 클래스를 더 만드는 방법을 먼저 보고, 그래도 기존 클래스 파일을 다뤄야 할 때 Weaver를 쓴다고 홈이 설명한다.

확인 시점 릴리스는 2.0이다. 최신 API 문서는 사이트의 Javadoc에 있다.

## 구성

- Core Framework: `commons-weaver-processor`가 weaver module 서비스 제공자 인터페이스와, `ServiceLoader`로 모듈을 찾아 파일 시스템 기반 바이트코드 위빙을 실행하는 기능을 정의한다.
- Weaver Modules: 여러 모듈이 있고, 모듈은 문서화된 설정 속성을 따를 수 있다.
- Maven Plugin: Maven 빌드에 Weaver를 넣는다.
- Antlib: Ant 빌드에 Weaver를 넣는다.

## Maven

dependency-info의 첫 좌표는 `org.apache.commons:commons-weaver-base:2.0`이었다. 실제 사용은 모듈과 플러그인을 고른다. 홈이 보여 주는 privilizer 모듈 설정 예:

```xml
<plugin>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-weaver-maven-plugin</artifactId>
  <version>${commons.weaver.version}</version>
  <configuration>
    <weaverConfig>
      <privilizer.accessLevel>${privilizer.accessLevel}</privilizer.accessLevel>
      <privilizer.policy>${privilizer.policy}</privilizer.policy>
      <privilizer.verify>${privilizer.verify}</privilizer.verify>
    </weaverConfig>
  </configuration>
  <executions>
    <execution>
      <goals>
        <goal>prepare</goal>
        <goal>weave</goal>
      </goals>
    </execution>
  </executions>
  <dependencies>
    <dependency>
      <groupId>org.apache.commons</groupId>
      <artifactId>commons-weaver-privilizer-api</artifactId>
      <version>${commons.weaver.version}</version>
    </dependency>
    <dependency>
      <groupId>org.apache.commons</groupId>
      <artifactId>commons-weaver-privilizer</artifactId>
      <version>${commons.weaver.version}</version>
    </dependency>
  </dependencies>
</plugin>
```

확인 시점 홈 표 릴리스 2.0을 `${commons.weaver.version}`에 넣는다.

Ant에서는 `commons-weaver-antlib` jar와 필요한 모듈 jar를 Ant에 알린 뒤, `clean` 또는 `weave` 태스크에 settings를 넘긴다. 두 태스크를 함께 쓰면 settings를 참조로 정의하고 `settingsref`로 가리키라고 권한다.

```xml
<settings id="weavesettings"
    target="target/classes"
    classpathref="maincp">
  <properties>
    <privilizer.accessLevel>${privilizer.accessLevel}</privilizer.accessLevel>
    <privilizer.policy>${privilizer.policy}</privilizer.policy>
    <privilizer.verify>${privilizer.verify}</privilizer.verify>
  </properties>
</settings>

<clean settingsref="weavesettings" />
<weave settingsref="weavesettings" />
```

모듈별 속성과 나머지 API는 각 모듈 문서와 Javadoc을 본다.
