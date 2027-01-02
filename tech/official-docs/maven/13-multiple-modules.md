# 여러 모듈 빌드

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/mini/guide-multiple-modules.html
- https://maven.apache.org/guides/mini/guide-multiple-modules-4.html
- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/guides/getting-started/

POM 입문에서 본 것처럼 Maven은 상속과 함께 집합을 지원한다. 이 노트는 Maven 3 여러 모듈 가이드를 중심으로, 학습자가 멀티모듈을 다루는 방법을 적는다. Maven 4 가이드의 차이만 끝에 짧게 적는다. 권장 안정판은 3.10.3이다.

## 리액터

멀티모듈 프로젝트를 다루는 Maven 핵심 부분을 리액터라고 한다. 하는 일은 다음과 같다.

- 빌드할 모듈을 모두 모은다.
- 올바른 빌드 순서로 정렬한다.
- 선택된 프로젝트를 그 순서로 빌드한다.

모듈끼리 의존할 수 있으므로, 어떤 프로젝트가 필요해지기 전에 그 프로젝트가 먼저 빌드되도록 정렬한다. 정렬에 반영되는 관계는 다음과 같다.

- 빌드 안의 다른 모듈에 대한 프로젝트 의존성
- 플러그인이 빌드 안의 다른 모듈인 플러그인 선언
- 빌드 안의 다른 모듈에 대한 플러그인 의존성
- 빌드 안의 다른 모듈에 대한 빌드 확장 선언
- 부모가 빌드 안의 다른 모듈일 때의 부모
- 다른 규칙이 없을 때 `<modules>`에 선언된 순서

실제로 인스턴스화되는 참조만 쓴다. `dependencyManagement`와 `pluginManagement`는 리액터 정렬을 바꾸지 않는다.

시작 가이드의 멀티모듈 예에서는 부모가 `my-app`과 `my-webapp`을 모듈로 두고, 웹 모듈이 JAR 모듈에 의존한다. 부모에서 `mvn verify`하면 JAR가 먼저 빌드되고 WAR에 포함된다.

## 명령줄 옵션

리액터를 쓰는 데 특별한 설정은 필요 없다. 동작은 바꿀 수 있다.

- `--projects` (`-pl`): 지정한 프로젝트만 빌드한다. 상대 경로 또는 `[groupId]:artifactId`로 준다. 이름만 주면 항상 경로로 읽는다. `-pl my-module`은 디렉터리 `my-module`, `-pl :my-module`은 그 artifactId의 프로젝트다.
- `--resume-from` (`-rf`): 지정한 프로젝트부터 리액터를 재개한다. 중간에 실패했을 때 쓴다.
- `--also-make` (`-am`): 지정한 프로젝트와, 리액터 안에서 그것들이 의존하는 프로젝트도 빌드한다.
- `--also-make-dependents` (`-amd`): 지정한 프로젝트와, 그것들에 의존하는 프로젝트도 빌드한다.
- `--fail-fast` (`-ff`): 기본 동작. 모듈 빌드가 실패하면 전체 빌드를 바로 멈춘다.
- `--fail-at-end` (`-fae`): 한 모듈이 실패해도 나머지 리액터를 계속하고, 끝에 실패한 모듈을 모두 보고한다.
- `--fail-never` (`-fn`): 빌드를 실패로 끝내지 않는다. 실패한 모듈에 대해 `BUILD FAILURE`는 보고하지만 종료 코드 0으로 끝나고, 실패한 모듈에 의존하는 모듈도 빌드하려고 한다.
- `--non-recursive` (`-N`): 현재 프로젝트가 모듈을 선언해도 리액터 빌드를 쓰지 않고, 현재 디렉터리의 프로젝트만 빌드한다.

옵션의 전체 목록은 Maven CLI 레퍼런스와 `mvn -h`에 있다.

## Maven 4에서 달라지는 점

Maven 4 가이드는 모듈을 하위 프로젝트라고 부른다. 학습자가 Maven 4를 시험할 때 알아 둘 차이는 다음과 같다.

- 하위 프로젝트 수집은 집합 프로젝트의 `<subproject>`에서 시작하고, 집합이 다시 집합일 수 있어 재귀적이다.
- 시작 POM이 어디든, Maven은 `.mvn` 형제 디렉터리가 있거나 `root` 속성이 true인 POM을 찾을 때까지 위로 올라가 루트를 찾는다. 루트를 못 찾으면 시작 POM을 루트로 본다. 일관된 동작을 위해 루트에 `.mvn`을 두거나 루트 POM의 `root`를 true로 두라고 한다.
- `-pl`에서 `!` 또는 `-`로 제외하고, `+`로 명시 선택할 수 있다. 선택자가 기존 하위 프로젝트로 풀리지 않으면 빌드가 실패한다. `?`를 붙이면 실패하지 않는다. Maven 3은 `?`를 지원하지 않는다.
- 집합을 선택하면 자식도 선택된다. 제외도 같다. 이 재귀를 막으려면 `-pl`과 `-N`을 함께 쓴다.
- 실패한 빌드를 다시 시작할 때 `--resume` 또는 `-r`로 마지막 실패 지점부터 재개할 수 있다.
- What's new in Maven 4는 일상 빌드에 `mvn clean install` 대신 `mvn verify`를 권한다. 하위 프로젝트끼리의 SNAPSHOT 시각이 맞춰지고, 모든 하위 프로젝트가 성공했을 때만 배포하도록 `deployAtEnd` 기본값이 `true`가 되었다고 한다. Starting with Maven 4는 `installAtEnd`도 기본 `true`라고 적는다. `mvn verify`만으로는 로컬 저장소에 설치되지 않으므로, 다른 프로젝트가 그 결과를 써야 하면 `install`이 필요하다는 점은 Running Apache Maven이 적는다.

Maven 3에서 집합과 자식을 함께 빌드하는 `-pl` 목록과, Maven 4에서 집합만 적어도 자식이 따라오는 차이는 Maven 4 가이드의 비교 표에 있다. 표 전체는 옮기지 않았다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven by Example의 6장 A Multi-module Project. 가이드가 더 읽을거리로 안내하지만, Maven 4 변경은 포함하지 않는다고 Maven 4 가이드가 적는다.
- Maven 4 여러 하위 프로젝트 가이드의 시나리오 비교 표 전체와 프로젝트 로컬 저장소 `.mvn/target/project-local-repo` 세부.
- CLI 레퍼런스의 리액터와 무관한 옵션. [15-command-line.md](15-command-line.md)에 학습자가 자주 쓰는 옵션만 적었다.
