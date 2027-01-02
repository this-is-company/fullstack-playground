# 의존성

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/introduction/introduction-to-optional-and-excludes-dependencies.html
- https://maven.apache.org/pom.html

의존성 관리는 Maven의 핵심 기능이다. 프로젝트 하나의 의존성은 다루기 쉽고, 모듈이 수백 개인 애플리케이션의 의존성도 다룰 수 있다. Maven은 잘 정의된 클래스패스와 라이브러리 버전으로 재현 가능한 빌드를 만들고 유지하게 돕는다. 선택 의존성과 제외는 [08-optional-and-exclusions.md](08-optional-and-exclusions.md)에 있다.

## 전이 의존성

Maven은 의존성의 프로젝트 파일을 원격 저장소에서 읽어, 그 의존성이 필요로 하는 라이브러리를 자동으로 포함한다. 일반적으로 그 프로젝트의 모든 의존성과, 부모가 물려준 의존성, 그 의존성의 의존성이 포함된다. 단계 수에는 제한이 없고, 순환 의존성이 발견될 때만 문제가 된다.

그래프가 커지므로 포함을 제한하는 기능이 있다.

- 의존성 중재: 같은 아티팩트의 여러 버전이 보이면 Maven은 “가장 가까운 정의”를 고른다. 의존성 트리에서 프로젝트에 더 가까운 버전이다. POM에 직접 선언하면 그 버전을 보장할 수 있다. 같은 깊이에 두 버전이 있으면 먼저 선언한 쪽이 이긴다.
- 의존성 관리: 전이 의존성이나 버전이 없는 의존성에서 쓸 버전을 직접 지정한다.
- 의존성 범위: 현재 빌드 단계에 맞는 의존성만 넣는다.
- 제외: 프로젝트 X가 Y에, Y가 Z에 의존할 때 X가 `exclusion`으로 Z를 뺄 수 있다.
- 선택 의존성: Y가 Z를 `optional`로 표시하면, X가 Y에 의존해도 Z는 따라오지 않는다. 기본으로 제외된 의존성처럼 생각하면 된다.

전이 의존성이 필요한 라이브러리를 암시적으로 넣어 주더라도, 소스 코드가 직접 쓰는 의존성은 POM에 명시하는 편이 좋다. A가 B에, B가 C에 의존하고 A가 C를 직접 쓰는데 A에 C를 적지 않으면, B가 C를 빼거나 바꾸는 순간 빌드가 깨질 수 있다. POM만 읽거나 `mvn dependency:tree`를 실행해도 의존성을 알 수 있다. `dependency:analyze`는 선언과 실제 사용을 비교하는 데 쓴다.

가까운 정의의 예: A → B → C → D 2.0 과 A → E → D 1.0 이면, A를 빌드할 때 경로가 더 짧은 D 1.0이 쓰인다. A에 D 2.0을 직접 넣으면 D 2.0을 강제할 수 있다.

## 의존성 범위

범위는 전이성을 제한하고, 의존성이 어느 클래스패스에 들어가는지 정한다. 범위는 여섯 가지다.

- `compile`: 기본값. 프로젝트의 모든 클래스패스에 있고, 이 프로젝트에 의존하는 프로젝트로 전파된다.
- `provided`: `compile`과 비슷하지만, 실행 때 JDK나 컨테이너가 제공한다고 본다. Java EE 웹 애플리케이션의 Servlet API가 예다. 컴파일과 테스트 클래스패스에는 들어가고, 실행 클래스패스에는 들어가지 않는다. 전이되지 않는다.
- `runtime`: 컴파일에는 필요 없고 실행에 필요하다. 실행과 테스트 클래스패스에는 들어가고, 컴파일 클래스패스에는 들어가지 않는다.
- `test`: 애플리케이션의 일반 사용에는 필요 없고, 테스트 컴파일과 실행에만 있다. 전이되지 않는다. JUnit, Mockito가 대표적이고, `src/test/java`에서만 쓰는 Commons IO 같은 라이브러리에도 쓴다.
- `system`: 컴파일과 실행에 필요하지만 저장소에서 받지 않는다. 로컬 파일 시스템의 지정 경로에서 jar를 찾는다.
- `import`: `<dependencyManagement>` 안의 type `pom` 의존성에만 쓴다. 지정한 POM의 `<dependencyManagement>` 목록으로 바뀐다. 바뀌므로 전이 제한에는 참여하지 않는다.

`import`를 제외한 범위는 전이 의존성에 다르게 작용한다. 프로젝트 의존성 A와 그 전이 의존성 B가 있을 때, 결과 범위는 다음과 같다. 칸이 비어 있으면 빌드에서 빠진다.

| A \ B | compile | provided | runtime | test |
| --- | --- | --- | --- | --- |
| compile | compile | - | runtime | - |
| provided | provided | - | provided | - |
| runtime | runtime | - | runtime | - |
| test | test | - | test | - |

예: A가 `compile`이고 B가 `runtime`이면 B의 결과는 `runtime`이다. A가 `compile`이고 B가 `provided`이면 B는 빠진다.

## 의존성 관리

`dependencyManagement`는 의존성 정보를 한곳에 모은다. 공통 부모를 상속하는 프로젝트들은 공통 POM에 버전, 범위, 제외를 두고, 자식은 groupId와 artifactId만 적어도 된다. jar가 아닌 의존성은 자식에서도 `type`을 적어야 한다. 관리 항목과 참조를 맞추는 최소 키는 `{groupId, artifactId, type, classifier}`다. 기본 type은 `jar`, 기본 classifier는 없음이라, 많은 경우 `{groupId, artifactId}`만으로 충분하다.

두 번째 중요한 용도는 전이 의존성의 버전을 제어하는 것이다. 가이드의 프로젝트 B 예에서, B를 빌드하면 아티팩트 a, b, c, d의 버전이 각 POM에 적힌 값과 관계없이 관리된 버전을 따른다.

- a와 c는 프로젝트 의존성으로 직접 선언되어 중재로 버전이 정해지고, 직접 적은 `runtime` 범위를 쓴다.
- b는 부모의 dependencyManagement에 있고, 전이 의존성에서는 의존성 관리가 중재보다 우선하므로 버전 1.0이 선택된다. 범위는 `compile`이다.
- d는 B 자신의 dependencyManagement에 있으므로, a나 c의 의존성으로 d가 나타나면 버전 1.0이 선택된다. 현재 POM의 선언이 부모 선언보다 우선한다.

Maven 3에서 빌드 중인 프로젝트의 의존성 관리(상속·가져온 관리 포함)가 전이 프로젝트 의존성의 버전을 제어한다. 중간 의존성이 선언한 관리는 하위 프로젝트 그래프의 버전을 덮지 않는다. A가 B에, B가 C에 의존하고 C가 D 버전 1을 선언할 때, B가 D를 버전 2로 관리해도 A가 버전 2를 고르지는 않는다. A가 D를 직접 관리하면 버전 2를 고를 수 있다.

의존성 관리는 같은 유효 POM에서 쓰는 플러그인의 (전이) 의존성에는 적용되지 않고, 프로젝트 의존성에만 적용된다.

시작 아키타입은 `junit-bom`을 `dependencyManagement`에 `import`하고, `junit-jupiter-api`는 버전 없이 `test` 범위로 선언한다. 버전이 관리 목록에서 오기 때문이다.

### 의존성 가져오기

프로젝트는 부모를 하나만 상속할 수 있다. 다른 프로젝트의 관리 목록을 쓰려면 type `pom`, scope `import`로 선언한다.

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>maven</groupId>
      <artifactId>A</artifactId>
      <version>1.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
```

가져온 목록은 이 POM에 직접 적은 관리 항목에 밀린다. 두 POM을 가져오고 둘 다 같은 아티팩트를 관리하면, 현재 POM에 그 아티팩트가 없을 때 먼저 선언한 import의 버전이 쓰인다. 가져오기는 재귀적이다. X가 Q를 가져오면, Z가 X를 가져올 때 Q의 관리 항목도 X에 정의된 것처럼 보인다.

### BOM

라이브러리의 여러 아티팩트 버전을 맞추려면 BOM POM을 만든다. 루트 BOM이 라이브러리 아티팩트 버전을 정의하고, 쓰는 쪽은 그 POM을 `dependencyManagement`에 import한 뒤 필요한 아티팩트만 버전 없이 선언한다.

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>com.test</groupId>
      <artifactId>bom</artifactId>
      <version>1.0.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
<dependencies>
  <dependency>
    <groupId>com.test</groupId>
    <artifactId>project1</artifactId>
  </dependency>
</dependencies>
```

가져올 때 주의할 점:

- 현재 POM의 하위 모듈에 정의된 POM을 import하지 않는다. 빌드가 그 POM을 찾지 못해 실패한다.
- import하는 POM을 대상 POM의 부모(또는 조부모)로 두지 않는다. 순환을 풀 수 없어 예외가 난다.
- 가져온 아티팩트의 POM에 전이 의존성이 있으면, 그 아티팩트 버전을 관리 의존성으로 적는다. 버전이 없으면 빌드가 실패할 수 있다. 빌드마다 버전이 바뀌지 않게 하는 모범 사례이기도 하다.

Maven 4.0부터는 전용 `bom` packaging이 있다. 모델 4.1.0의 빌드 POM에서 부모로 쓰지 않는 BOM을 정의하고, 설치·배포 때 Maven 3 호환 POM으로 바꾼다. 학습용으로는 Maven 3에서 쓰는 `packaging` `pom` + `import`를 먼저 익히면 된다.

## system 범위

저장소에 없고 로컬에만 있는 jar, 예를 들어 상용 애플리케이션의 jar가 필요할 때 `system` 범위를 쓸 수 있다. `systemPath`에 로컬 jar 경로를 적는다.

```xml
<dependency>
  <groupId>some.company</groupId>
  <artifactId>the-artifact</artifactId>
  <version>1.0.0</version>
  <scope>system</scope>
  <systemPath>path/to/lib/the.jar</systemPath>
</dependency>
```

지원은 되지만 사용은 권하지 않는다. 빌드가 특정 머신의 경로에 묶인다. 권하는 방법은 조직 안의 사설 저장소에 올리는 것이다. 그러면 `compile`이나 `test` 범위로 컴파일·실행용과 테스트용을 나눌 수도 있다.

과거에는 JDK의 `rt.jar`에 들어 있던 JAAS 같은 `javax` 라이브러리를 system 범위로 가리켰다. 지금은 대부분 Central에 있다. JDK에 포함된 클래스에 대해 명시적 의존성을 추가하지 말라고 가이드가 적는다.

## 시작 가이드에서의 사용

외부 의존성에는 보통 groupId, artifactId, version, scope가 필요하다. 로컬 저장소에 설치된 `my-app` `1.0-SNAPSHOT`은 다른 프로젝트에서 같은 좌표로 의존할 수 있다. 로컬에 없으면 기본 원격 저장소 https://repo.maven.apache.org/maven2/ 에서 받는다. WAR 예에서는 `test` 범위 JUnit이 `WEB-INF/lib`에 들어가지 않는다.

## 이 노트에서 펼치지 않은 공식 페이지

- POM Reference의 버전 요구 문법(`[1.0,2.0)`)과 버전 순서 시험 전체.
- 모델 레퍼런스의 dependency 필드 표 전체. classifier, optional, exclusions의 위치만 다른 노트와 함께 본다.
- `dependency:tree`, `dependency:analyze`의 파라미터 표.
- Maven 4의 새 아티팩트 type(`classpath-jar` 등)과 BOM classifier import. [16-maven-4-for-learners.md](16-maven-4-for-learners.md)에 짧게 적었다.
