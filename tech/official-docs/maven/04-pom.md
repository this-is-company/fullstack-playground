# POM

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/pom.html
- https://maven.apache.org/ref/current/maven-model/maven.html
- https://maven.apache.org/ref/3-LATEST/maven-model-builder/super-pom.html
- https://maven.apache.org/guides/

## POM이란

POM(Project Object Model)은 Maven 작업의 기본 단위다. 프로젝트 정보와, Maven이 프로젝트를 빌드할 때 쓰는 설정이 담긴 XML 파일이다. 대부분의 프로젝트에 기본값이 있다. 예로 빌드 디렉터리는 `target`, 소스는 `src/main/java`, 테스트 소스는 `src/test/java`다. 목표를 실행하면 Maven은 현재 디렉터리의 POM을 읽고 설정을 얻은 뒤 목표를 실행한다.

POM에 적을 수 있는 설정에는 의존성, 실행할 플러그인과 골, 빌드 프로파일이 있다. 프로젝트 버전, 설명, 개발자, 메일링 리스트 같은 정보도 적을 수 있다. POM Reference는 POM을 “누가, 무엇을, 어디에”의 선언으로, 빌드 생명주기를 “언제, 어떻게”로 설명한다. Ant의 `build.xml`이 절차를 적는 것과 달리 POM은 설정을 선언한다.

Getting Started 가이드는 코드가 없는 프로젝트도 `pom.xml`만으로 프로젝트가 될 수 있다고 적는 POM Reference와 같은 관점을 짧게 반복한다.

## Super POM

Super POM은 Maven의 기본 POM이다. 모든 POM은 명시적으로 끄지 않는 한 Super POM을 확장하므로, 그 설정을 물려받는다. 입문 가이드는 최신 Maven 3의 Super POM을 Maven Core 레퍼런스에서 보라고 한다. 확인일에는 Super POM 본문이 Maven 3 Model Builder 페이지에 게시되어 있다.

그 페이지가 보여 주는 기본값은 다음과 같다.

- 인코딩: `project.build.sourceEncoding`과 `project.reporting.outputEncoding`은 `UTF-8`.
- 재현 가능한 빌드용 고정 시각: `project.build.outputTimestamp`는 `1980-02-01T00:00:00Z`.
- 저장소와 플러그인 저장소: id `central`, URL `${maven.repo.central}`, layout `default`, SNAPSHOT 비활성.
- 빌드 디렉터리: `${project.basedir}/target`.
- 출력: `target/classes`, 테스트 출력 `target/test-classes`.
- 최종 이름: `${project.artifactId}-${project.version}`.
- 소스: `src/main/java`, 테스트 소스 `src/test/java`, 스크립트 소스 `src/main/scripts`.
- 리소스: `src/main/resources`, 테스트 리소스 `src/test/resources`.
- 보고 출력: `target/site`.

입문 가이드의 최소 POM 설명은 저장소를 적지 않으면 Super POM의 `https://repo.maven.apache.org/maven2`를 물려받는다고 적는다. Super POM 본문은 URL을 `${maven.repo.central}`로 적는다. Maven 3.10.0부터 `MAVEN_REPO_CENTRAL` 또는 `maven.repo.central`로 이 주소를 바꿀 수 있다. 학습할 때는 기본값이 Central이라는 점과, 실제 Super POM 표기가 프로퍼티라는 점을 함께 기억한다.

## 최소 POM

POM의 최소 요구는 다음과 같다.

- `project` 루트
- `modelVersion` — `4.0.0`
- `groupId` — 프로젝트 그룹 id
- `artifactId` — 아티팩트(프로젝트) id
- `version` — 그 그룹 안에서의 아티팩트 버전

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
</project>
```

세 값이 정규 아티팩트 이름을 이룬다. 형식은 `groupId:artifactId:version`이다. 위 예의 이름은 `com.mycompany.app:my-app:1`이다. 모델 레퍼런스는 Maven 3이 지원하는 `modelVersion`이 `4.0.0`뿐이라고 적는다. Maven 4의 `4.1.0`은 [16-maven-4-for-learners.md](16-maven-4-for-learners.md)에 있다.

packaging을 적지 않으면 기본값은 `jar`다. 모델 레퍼런스가 예로 드는 값은 `jar`, `war`, `ear`, `pom`이고, 플러그인이 자기 packaging을 추가할 수 있다.

부모에서 `groupId`나 `version`을 물려받으면 자식 POM에 그 값을 다시 적지 않아도 된다. `artifactId`는 모델 레퍼런스에서 필수로 표시된다.

## 학습자가 자주 쓰는 요소

POM Reference와 현재 모델 레퍼런스를 학습 순서로 묶으면 다음과 같다. 필드 표 전체는 옮기지 않았다.

기본:

- `parent`: 상속할 부모의 groupId, artifactId, version, 선택적 `relativePath`. 자식은 비워 둔 값을 부모에서 기본으로 받는다. `parent`의 자식 요소는 보간되지 않고 리터럴이어야 한다.
- `packaging`: 이 프로젝트가 만드는 아티팩트 종류. 기본 `jar`.
- `dependencies`: 빌드 클래스패스를 구성하는 의존성. 프로젝트에 정의된 저장소에서 받는다.
- `dependencyManagement`: 상속하는 프로젝트의 의존성 기본값. 여기 적힌 의존성은 바로 해석되지 않고, 자식이 같은 groupId와 artifactId를 선언하면 버전 등이 채워진다.
- `modules`: 함께 빌드할 모듈. 각 값은 모듈 디렉터리의 상대 경로다. 모듈 이름을 artifactId와 맞추라고 권한다.
- `properties`: POM 전역 치환과, 필터링을 켰을 때 리소스 필터에 쓰이는 값.

빌드:

- `build`: 프로젝트를 빌드하는 데 필요한 정보. 플러그인, 리소스, 디렉터리, `finalName` 등.
- `reporting`: `mvn site` 때 실행할 보고 플러그인.
- `profiles`: 활성화되면 빌드를 바꾸는 프로젝트 로컬 프로파일.

프로젝트 정보:

- `name`: 전체 이름. 없으면 artifactId를 쓴다.
- `description`, `url`, `inceptionYear`, `licenses`, `organization`, `developers`, `contributors`.

환경:

- `scm`: 소스 관리 연결.
- `repositories`, `pluginRepositories`: 의존성·확장과 플러그인을 찾을 원격 저장소.
- `distributionManagement`: 아티팩트와 사이트를 원격에 배포하는 정보.
- `issueManagement`, `ciManagement`, `mailingLists`, `prerequisites`: 사이트와 플러그인 프로젝트용 부가 정보.

`reports` 요소는 폐기되었고 Maven이 무시한다.

## 다음에 읽을 곳

상속, 집합, 변수는 [05-inheritance-and-variables.md](05-inheritance-and-variables.md), 의존성은 [07-dependencies.md](07-dependencies.md), 플러그인은 [09-plugins.md](09-plugins.md)에 있다. 요소의 전체 목록은 [POM Reference](https://maven.apache.org/pom.html)와 [모델 레퍼런스](https://maven.apache.org/ref/current/maven-model/maven.html)를 본다.

## 이 노트에서 펼치지 않은 공식 페이지

- POM Reference의 버전 범위 문법, 버전 순서 시험, 라이선스·개발자·SCM·배포 필드 설명 전체.
- 모델 레퍼런스의 developer, contributor, mailingList, notifier 하위 필드 전체.
- Maven 4 API Model 레퍼런스의 새 요소. Maven 4 학습 차이는 [16-maven-4-for-learners.md](16-maven-4-for-learners.md)에만 적었다.
- POM Overview라는 이름의 옛 기술 서술자 페이지. 확인일 문서 목록에는 POM 입문과 POM Reference가 있다.
