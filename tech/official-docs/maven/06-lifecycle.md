# 빌드 생명주기

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/run.html
- https://maven.apache.org/ref/current/maven-core/

## 생명주기와 단계

Maven은 빌드 생명주기를 중심에 둔다. 아티팩트를 만들고 배포하는 과정이 정해져 있으므로, 프로젝트를 빌드하는 사람은 작은 명령 집합만 배우면 되고, POM이 원하는 결과를 보장한다.

내장 생명주기는 세 가지다.

- `default`: 프로젝트 배포를 다룬다.
- `clean`: 프로젝트 정리를 다룬다.
- `site`: 프로젝트 웹 사이트 생성을 다룬다.

각 생명주기는 단계의 목록이다. 단계는 생명주기의 한 시점을 나타낸다. `default`를 끝까지 쓰면 검증하고, 소스를 컴파일하고, 테스트하고, JAR 등으로 패키징하고, 통합 테스트를 하고, 검증하고, 로컬 저장소에 설치한 뒤, 원격 저장소에 배포한다.

## 명령줄에서 자주 쓰는 호출

원하는 결과에 맞는 단계를 고른다. JAR가 필요하면 `package`, 단위 테스트를 돌리려면 `test`다. 무엇을 원하는지 확실하지 않으면 `mvn verify`를 권한다. 이 명령은 `verify`까지의 `default` 단계를 순서대로 실행한다. 마지막 단계만 호출하면 된다. 통합 테스트가 있으면 그때 함께 실행된다. `verify`에서는 Checkstyle 규칙 같은 추가 검사도 할 수 있다.

빌드 환경에서 깨끗이 빌드해 공유 저장소에 배포하려면 다음을 쓴다.

```
mvn clean deploy
```

멀티모듈에서도 같다. Maven은 각 하위 프로젝트로 들어가 `clean`을 실행한 뒤 `deploy`와 그 앞 단계를 실행한다. Running 페이지는 문서 사이트까지 배포할 때 `mvn clean deploy site-deploy`를 예로 들고, 다른 프로젝트에서 재사용하지 않으면 `mvn verify`가 가장 흔한 호출이라고 한다.

## 단계와 플러그인 골

단계는 생명주기의 한 걸음을 맡고, 실제로 그 일을 하는 것은 그 단계에 묶인 플러그인 골이다. 골은 단계보다 작은 작업이다. 골은 0개 이상의 단계에 묶일 수 있고, 어느 단계에도 묶이지 않은 골은 생명주기 밖에서 직접 호출한다. 실행 순서는 골과 단계를 호출한 순서를 따른다.

```
mvn clean dependency:copy-dependencies package
```

이 명령은 먼저 `clean` 생명주기의 앞 단계와 `clean`을 실행하고, 다음으로 `dependency:copy-dependencies` 골을 실행한 뒤, `package`와 그 앞의 `default` 단계를 실행한다.

골이 하나 이상의 단계에 묶이면 그 모든 단계에서 호출된다. 단계에 묶인 골이 없으면 그 단계는 실행되지 않는다. 한 단계에 여러 골이 있으면 POM에 선언된 순서로 실행된다.

같은 플러그인의 실행을 여러 번 선언할 수 있다. 그렇다고 `<plugins>`에 같은 플러그인을 여러 번 선언해도 된다는 뜻은 아니다. Maven 3은 경고하고, Maven 4는 빌드를 실패시킨다.

## 명령줄에서 잘 부르지 않는 단계

하이픈이 들어간 단계(`pre-*`, `post-*`, `process-*`)는 보통 명령줄에서 직접 부르지 않는다. 빌드를 순서 짓는 중간 결과라서 빌드 밖에서는 쓸모가 적다. `integration-test`를 직접 부르면 환경이 중간 상태로 남을 수 있다.

JaCoCo 같은 커버리지 도구와 Tomcat, Cargo, Docker 같은 실행 컨테이너 플러그인은 `pre-integration-test`에 골을 묶어 환경을 준비하고, `post-integration-test`에 골을 묶어 커버리지를 모으거나 컨테이너를 내린다. Failsafe와 커버리지 플러그인은 `integration-test`와 `verify`에 골을 묶는다. 그래서 테스트·커버리지 보고서는 `verify` 뒤에 나온다. Maven 3에서 `integration-test`만 부르면 보고서가 없고, Tomcat이나 Docker가 켜진 채로 남을 수 있으며, Maven이 스스로 끝나지 않을 수도 있다.

이 설명은 Maven 3에 해당한다. Maven 4는 모든 단계에 `before:`와 `after:`를 두고, `pre-`/`post-`를 대신한다. 옛 이름 바인딩은 계속 동작한다. Maven 4는 호출한 단계의 앞뒤 단계를 항상 함께 실행한다. `mvn integration-test`도 `post-integration-test`에 묶인 골을 실행한다. `mvn compile`은 `process-classes`에 묶인 골도 실행한다. `jar` 프로젝트에서 `mvn prepare-package`는 이미 `jar:jar`를 실행해 JAR를 만든다. Maven 3은 `package`부터 그렇게 한다.

## 생명주기를 프로젝트에 맞추는 방법

### packaging

가장 흔한 방법은 POM의 `<packaging>`이다. 유효한 값의 예는 `jar`, `war`, `ear`, `pom`이다. 없으면 기본값은 `jar`다.

각 packaging은 특정 단계에 묶을 골 목록을 가진다. `jar` packaging은 다음을 묶는다.

| 단계 | `jar` packaging의 plugin:goal |
| --- | --- |
| `process-resources` | `resources:resources` |
| `compile` | `compiler:compile` |
| `process-test-resources` | `resources:testResources` |
| `test-compile` | `compiler:testCompile` |
| `test` | `surefire:test` |
| `package` | `jar:jar` |
| `install` | `install:install` |
| `deploy` | `deploy:deploy` |

어떤 packaging은 다르게 동작한다. packaging이 `pom`인 메타데이터 전용 프로젝트는 `install`과 `deploy`에만 골을 묶는다. 5분 가이드는 `package`가 JAR 프로젝트에서는 `jar:jar`, WAR 프로젝트에서는 `war:war`를 실행한다고 같은 점을 짧게 적는다.

일부 packaging을 쓰려면 `<build>`에 해당 플러그인을 넣고 `<extensions>true</extensions>`를 지정해야 한다. 가이드 예는 `plexus-application`, `plexus-service` packaging을 제공하는 Plexus 플러그인이다.

### 플러그인으로 골 추가

두 번째 방법은 프로젝트에 플러그인을 설정하는 것이다. 플러그인은 Maven에 골을 제공하는 아티팩트다. Compiler 플러그인에는 `compile`과 `testCompile`이 있다. 플러그인을 넣기만 해서는 부족하고, 빌드에서 실행할 골을 적어야 한다.

설정한 골은 packaging이 이미 묶은 골에 더해진다. 한 단계에 골이 여러 개면 packaging의 골이 먼저, 그다음 POM에서 설정한 골이 실행된다. 순서를 더 제어하려면 `<executions>`를 쓴다.

Modello 플러그인은 기본적으로 `modello:java`를 `generate-sources`에 묶는다. 모델에서 소스를 만들어 빌드에 넣으려면 다음처럼 실행을 적는다. 가이드의 플러그인 버전은 1.8.1이다.

```xml
<plugin>
  <groupId>org.codehaus.modello</groupId>
  <artifactId>modello-maven-plugin</artifactId>
  <version>1.8.1</version>
  <executions>
    <execution>
      <configuration>
        <models>
          <model>src/main/mdo/maven.mdo</model>
        </models>
        <version>4.0.0</version>
      </configuration>
      <goals>
        <goal>java</goal>
      </goals>
    </execution>
  </executions>
</plugin>
```

`<executions>`가 있는 이유는 같은 골을 다른 설정으로 여러 번 실행할 수 있게 하기 위해서다. 실행에 id를 주면 상속이나 프로파일에서 설정을 합칠지, 별도 실행으로 둘지 제어할 수 있다.

기본 단계가 마땅하지 않은 골은 단계를 직접 적는다. 가이드 예는 `display:time`을 `process-test-resources`에 묶어 테스트 시작 시각을 찍는다.

```xml
<plugin>
  <groupId>com.mycompany.example</groupId>
  <artifactId>display-maven-plugin</artifactId>
  <version>1.0</version>
  <executions>
    <execution>
      <phase>process-test-resources</phase>
      <goals>
        <goal>time</goal>
      </goals>
    </execution>
  </executions>
</plugin>
```

## 생명주기 레퍼런스

아래 단계는 지정한 단계까지 적힌 순서로 실행된다.

### Clean

| 단계 | 설명 |
| --- | --- |
| `pre-clean` | 실제 정리 전에 필요한 처리 |
| `clean` | 이전 빌드가 만든 파일 제거 |
| `post-clean` | 정리를 마무리하는 처리 |

### Default

| 단계 | 설명 |
| --- | --- |
| `validate` | 프로젝트가 올바른지, 필요한 정보가 있는지 검증 |
| `initialize` | 빌드 상태 초기화. 프로퍼티 설정, 디렉터리 생성 등 |
| `generate-sources` | 컴파일에 넣을 소스 생성 |
| `process-sources` | 소스 처리. 값 필터링 등 |
| `generate-resources` | 패키지에 넣을 리소스 생성 |
| `process-resources` | 리소스를 대상 디렉터리로 복사·처리 |
| `compile` | 프로젝트 소스 컴파일 |
| `process-classes` | 컴파일 결과 후처리. 바이트코드 향상 등 |
| `generate-test-sources` | 테스트 소스 생성 |
| `process-test-sources` | 테스트 소스 처리 |
| `generate-test-resources` | 테스트용 리소스 생성 |
| `process-test-resources` | 테스트 리소스를 테스트 대상 디렉터리로 복사·처리 |
| `test-compile` | 테스트 소스를 테스트 대상 디렉터리로 컴파일 |
| `process-test-classes` | 테스트 컴파일 결과 후처리 |
| `test` | 단위 테스트 프레임워크로 테스트. 패키징이나 배포가 필요하면 안 됨 |
| `prepare-package` | 실제 패키징 전 준비. 풀린 처리본을 만드는 경우가 많음 |
| `package` | 컴파일된 코드를 JAR 같은 배포 형식으로 묶음 |
| `pre-integration-test` | 통합 테스트 전 환경 준비 |
| `integration-test` | 필요하면 패키지를 통합 테스트 환경에 배포하고 실행 |
| `post-integration-test` | 통합 테스트 뒤 환경 정리 |
| `verify` | 패키지가 유효하고 품질 기준을 만족하는지 검사 |
| `install` | 로컬 저장소에 설치. 다른 프로젝트가 로컬에서 의존성으로 사용 |
| `deploy` | 통합 또는 릴리스 환경에서 최종 패키지를 원격 저장소로 복사 |

5분 가이드가 짧게 나열하는 단계는 `validate`, `compile`, `test`, `package`, `integration-test`, `verify`, `install`, `deploy`다. 전체 목록은 위 표다.

### Site

| 단계 | 설명 |
| --- | --- |
| `pre-site` | 사이트 생성 전 처리 |
| `site` | 프로젝트 사이트 문서 생성 |
| `post-site` | 사이트 생성 마무리와 배포 준비 |
| `site-deploy` | 생성한 사이트를 지정한 웹 서버에 배포 |

## 기본 바인딩

### Clean

| 단계 | plugin:goal |
| --- | --- |
| `clean` | `clean:clean` |

### packaging `ejb` / `jar` / `rar` / `war`

| 단계 | plugin:goal |
| --- | --- |
| `process-resources` | `resources:resources` |
| `compile` | `compiler:compile` |
| `process-test-resources` | `resources:testResources` |
| `test-compile` | `compiler:testCompile` |
| `test` | `surefire:test` |
| `package` | `ejb:ejb` 또는 `jar:jar` 또는 `rar:rar` 또는 `war:war` |
| `install` | `install:install` |
| `deploy` | `deploy:deploy` |

### packaging `ear`

| 단계 | plugin:goal |
| --- | --- |
| `generate-resources` | `ear:generate-application-xml` |
| `process-resources` | `resources:resources` |
| `package` | `ear:ear` |
| `install` | `install:install` |
| `deploy` | `deploy:deploy` |

### packaging `maven-plugin`

`jar`와 같고, `generate-resources`에 `plugin:descriptor`, `package`에 `jar:jar`와 `plugin:addPluginArtifactMetadata`가 더해진다.

### packaging `pom`

`package`에는 골이 없고, `install`은 `install:install`, `deploy`는 `deploy:deploy`다.

### Site

| 단계 | plugin:goal |
| --- | --- |
| `site` | `site:site` |
| `site-deploy` | `site:deploy` |

전체 생명주기는 `maven-core`의 `components.xml`에, 기본 바인딩은 `default-bindings.xml`에 정의된다고 가이드가 적는다. 최신 문서는 Lifecycles Reference와 Plugin Bindings for default Lifecycle을 가리킨다.

## 이 노트에서 펼치지 않은 공식 페이지

- 소스에서 생성되는 Lifecycles Reference와 default-bindings 원문.
- Maven Core의 골 실행 순서 한계. 한 단계에서 골 순서가 보장되지 않을 수 있다는 개발자용 설명이다.
- 플러그인 설정의 실행 병합, 보고 플러그인. [09-plugins.md](09-plugins.md)에 학습자가 쓰는 설정만 적었다.
