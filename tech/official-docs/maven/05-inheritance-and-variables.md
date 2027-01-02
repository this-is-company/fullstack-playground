# POM의 상속, 집합, 변수

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/ref/current/maven-model/maven.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/pom.html

## 상속

상속에서 합쳐지는 요소는 다음과 같다.

- dependencies
- developers and contributors
- plugin lists (including reports)
- plugin executions with matching ids
- plugin configuration
- resources

Super POM도 상속의 한 예다. 직접 만든 부모 POM을 쓰려면 자식에 `parent`를 적는다.

### 부모가 한 단계 위일 때

`my-app`의 POM이 루트 `pom.xml`이고, `my-module/pom.xml`이 모듈이라고 하자. 부모로 만들려면 모듈 POM에 부모의 정규 이름을 적는다.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>

  <parent>
    <groupId>com.mycompany.app</groupId>
    <artifactId>my-app</artifactId>
    <version>1</version>
  </parent>

  <groupId>com.mycompany.app</groupId>
  <artifactId>my-module</artifactId>
  <version>1</version>
</project>
```

모듈의 `groupId`나 `version`이 부모와 같으면 그 요소를 빼고 부모 값을 물려받을 수 있다.

```xml
<parent>
  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
</parent>
<artifactId>my-module</artifactId>
```

이 배치는 부모 POM이 로컬 저장소에 이미 설치되어 있거나, 부모 `pom.xml`이 모듈보다 한 단계 위에 있을 때 동작한다. 모델 레퍼런스는 `relativePath`의 기본값이 `../pom.xml`이라고 적는다. Maven은 먼저 파일 시스템에서 그 위치를 보고, 다음으로 로컬 저장소, 마지막으로 원격 저장소에서 부모를 찾는다. groupId, artifactId, version은 여전히 필요하고, 가리킨 파일과 맞지 않으면 저장소에서 POM을 찾는다. 항상 저장소에서만 부모를 찾게 하려면 `relativePath`를 빈 문자열로 둔다.

### 부모 경로가 다를 때

부모가 `parent/pom.xml`에 있고 모듈이 `my-module/pom.xml`에 있으면 `relativePath`를 적는다.

```xml
<parent>
  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
  <relativePath>../parent/pom.xml</relativePath>
</parent>
<artifactId>my-module</artifactId>
```

`relativePath`는 모듈 `pom.xml`에서 부모 `pom.xml`까지의 상대 경로다.

## 집합

집합은 상속과 비슷하지만, 모듈이 부모를 가리키는 대신 부모 POM이 모듈을 적는다. 그러면 부모에 Maven 명령을 실행할 때 모듈에도 같은 명령이 실행된다. 하려면 다음이 필요하다.

- 부모 POM의 packaging을 `pom`으로 바꾼다.
- 부모 POM에 모듈(자식 POM) 디렉터리를 적는다.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
  <packaging>pom</packaging>

  <modules>
    <module>my-module</module>
  </modules>
</project>
```

`<module>` 값은 부모에서 모듈 POM까지의 상대 경로다. 관례로 모듈 디렉터리 이름을 artifactId와 같게 둔다. 부모가 `parent/`에 있으면 `<module>../my-module</module>`처럼 경로를 적는다.

집합만 하고 상속은 하지 않을 수도 있다. 그 경우 모듈 POM에 `parent`가 없어도, 부모에서 명령을 실행하면 모듈도 빌드된다. 다만 시작 가이드의 멀티모듈 예는 배포된 뒤에도 부모를 찾을 수 있게 각 자식에 `parent`를 넣으라고 한다.

## 상속과 집합을 함께 쓰기

비슷한 설정이 여러 프로젝트에 있으면 공통 설정을 부모로 빼고 상속한다. 함께 빌드하는 프로젝트 묶음이 있으면 부모가 그 프로젝트들을 모듈로 선언한다. 둘 다 쓰려면 다음 세 가지를 모두 적용한다.

- 모든 자식 POM에 부모를 적는다.
- 부모 packaging을 `pom`으로 바꾼다.
- 부모 POM에 모듈 디렉터리를 적는다.

```xml
<!-- parent/pom.xml -->
<packaging>pom</packaging>
<modules>
  <module>../my-module</module>
</modules>
```

```xml
<!-- my-module/pom.xml -->
<parent>
  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
  <relativePath>../parent/pom.xml</relativePath>
</parent>
<artifactId>my-module</artifactId>
```

입문 가이드는 프로파일 상속도 POM과 같은 상속 전략을 쓴다고 적는다. 프로파일 가이드는 프로파일 자체는 자식 POM에 상속되지 않고, 활성 프로파일의 효과만 상속된다고 적는다. 학습할 때는 두 문장을 같이 본다. 프로파일 동작은 [12-profiles.md](12-profiles.md)에 있다.

## 변수

Maven은 같은 값을 여러 곳에 반복하지 않게 하려고, 미리 정의된 변수와 직접 만든 변수를 POM에서 쓰게 한다. 예를 들어 프로젝트 버전은 다음과 같이 참조한다.

```xml
<version>${project.version}</version>
```

변수는 상속이 끝난 뒤에 처리된다. 부모 프로젝트가 변수를 쓰면, 결국 쓰이는 정의는 부모가 아니라 자식의 정의다.

### 프로젝트 모델 변수

모델의 단일 값 필드는 변수로 참조할 수 있다. 예: `${project.groupId}`, `${project.version}`, `${project.build.sourceDirectory}`. 전체 목록은 POM 레퍼런스를 본다.

이 변수는 모두 접두어 `project.`로 참조한다. `pom.` 접두어나 접두어를 생략한 형식도 볼 수 있지만, 지금은 폐기되었고 쓰지 말라고 가이드가 적는다. 시작 가이드의 리소스 필터 절은 `pom`을 루트 요소의 별칭으로 허용한다고 남아 있으나, POM 입문 가이드의 현재 문구는 폐기 형식이라고 한다. 새 코드에서는 `project.`를 쓴다.

### 특별한 변수

| 변수 | 뜻 |
| --- | --- |
| `project.basedir` | 현재 프로젝트가 있는 디렉터리 |
| `project.baseUri` | 같은 디렉터리를 URI로 표현. Maven 2.1.0부터 |
| `maven.build.timestamp` | 빌드 시작 시각(UTC). Maven 2.1.0-M1부터 |

빌드 시각 형식은 `maven.build.timestamp.format`으로 바꾼다.

```xml
<properties>
  <maven.build.timestamp.format>yyyy-MM-dd'T'HH:mm:ss'Z'</maven.build.timestamp.format>
</properties>
```

형식은 `SimpleDateFormat` 규칙을 따른다. 프로퍼티가 없으면 위 예의 형식이 기본이다.

### 사용자 프로퍼티

프로젝트 `properties`에 정의한 값도 변수로 쓸 수 있다.

```xml
<properties>
  <mavenVersion>3.0</mavenVersion>
</properties>

<dependencies>
  <dependency>
    <groupId>org.apache.maven</groupId>
    <artifactId>maven-artifact</artifactId>
    <version>${mavenVersion}</version>
  </dependency>
  <dependency>
    <groupId>org.apache.maven</groupId>
    <artifactId>maven-core</artifactId>
    <version>${mavenVersion}</version>
  </dependency>
</dependencies>
```

설정 파일의 `${user.home}`, `${env.HOME}` 보간과, `settings.xml` 프로파일 안의 프로퍼티는 보간에 쓸 수 없다는 제한은 [11-settings-and-config.md](11-settings-and-config.md)에 있다. Maven 4의 `${project.rootDirectory}` 등은 [16-maven-4-for-learners.md](16-maven-4-for-learners.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- POM Reference의 상속 병합 규칙 전체와 `combine.children`, `combine.self`.
- 여러 모듈 가이드의 리액터 옵션. [13-multiple-modules.md](13-multiple-modules.md)에 적었다.
- Maven 4의 부모 추론과 `<subprojects>`.
