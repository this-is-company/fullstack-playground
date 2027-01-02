# 학습자가 알아야 할 Maven 4 차이

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/download.cgi
- https://maven.apache.org/whatsnewinmaven4.html
- https://maven.apache.org/guides/mini/guide-migration-to-mvn4.html
- https://maven.apache.org/guides/mini/guide-multiple-modules-4.html
- https://maven.apache.org/guides/introduction/introduction-to-profiles.html
- https://maven.apache.org/guides/mini/guide-using-toolchains.html
- https://maven.apache.org/settings.html
- https://maven.apache.org/configure.html
- https://maven.apache.org/tools/

확인 시점 권장 안정판은 Maven 3.10.3이다. 다운로드 페이지는 미리보기 4.0.0-rc-7을 시험하고 문제를 알리라고 하면서, 운영 사용에 안전하지 않다고 적는다. Maven 4.0+는 실행에 JDK 17 이상이 필요하고, 툴체인으로 Java 8 등을 대상으로 빌드할 수 있다. What's new는 Java 17이 Maven을 실행하는 데만 필요하고, 더 오래된 Java를 대상으로 하는 compiler 설정은 그대로라고 한다.

이 노트는 학습자가 Maven 4 문서를 읽을 때 구분해야 할 차이만 적는다. 일상 학습은 3.10.3 기준으로 앞선 노트를 따른다.

## 시작 가이드가 말하는 순서

Starting with Maven 4는 이전을 세 단계로 나눈다.

1. 준비: 최신 Maven 3로 전제를 맞춘다.
2. 시험: 최신 Maven 4 RC로 나란히 빌드하고, Maven 3과 호환되는 최소 수정만 한다.
3. 이전: Maven 3을 내려놓고 선택적인 Maven 4 기능을 넣는다. Maven Upgrade Tool을 본다.

가이드의 준비 절은 “최신 Maven 3.9”로 프로젝트가 빌드된다고 가정한다. 확인 시점 다운로드 페이지의 이전 안정 계열은 3.9.16이고, 권장판은 3.10.3이다. 가이드 문구와 다운로드 페이지를 함께 본다. 준비 단계에서는 Maven 4를 요구하는 플러그인 버전으로 올리지 말라고 한다. Maven 4 전용 플러그인으로 올리는 것은 그 플러그인이 Maven 4 수정이 꼭 필요할 때만이다.

빌드 환경을 Java 17로 올린 뒤 Maven 4를 설치한다. Maven 3도 Java 17로 실행할 수 있다. Wrapper의 `maven-wrapper.properties`, Enforcer의 필요 Maven 버전, CI 설정도 Maven 4에 맞게 볼 수 있다.

Maven 3.9에서 경고만 나던 잘못된 플러그인 설정 중 일부는 Maven 4에서 빌드를 실패시킨다. 분석할 때 `--fail-on-severity WARN`으로 경고에서 빌드를 멈출 수 있다. 같은 플러그인을 두 번 선언하면 Maven 4는 실패한다. 제거된 디렉터리 프로퍼티 `executionRootDirectory`, `multiModuleProjectDirectory`는 `${project.rootDirectory}`, `${session.topDirectory}`, `${session.rootDirectory}`로 바꾼다. `pre-integration-test`, `post-integration-test` 바인딩은 `before:integration-test`, `after:integration-test`로 바꾼다.

가이드는 Maven 4.0.0-rc-4부터 “3단계 – 이전”을 위한 도구가 Maven에 들어 있다고 한다. 도구 페이지의 이름은 Maven Upgrade Tool (`mvnup`)이다. `check`로 미리 보고 `apply`로 적용한다. 이 노트는 도구의 명령 전체를 펼치지 않았다.

## POM과 소비자

Maven 4는 소비자 POM을 만들어 아티팩트의 POM(`<artifactId>-<version>.pom`)으로 배포한다. 빌드에 쓴 전체 `pom.xml`은 `<artifactId>-<version>-build.pom`(classifier `build`)으로 옆에 배포한다. What's new는 Maven 4.0.0-rc-7에서 flattening 여부와 관계없이 이렇게 한다고 적는다.

기본 소비자 POM은 `provided`를 포함한 모든 의존성을 남긴다. rc-7에서는 `<parent>`, `<properties>`, `<build>`와 플러그인 설정도 남긴다. flattening을 켜면 부모를 풀어 넣고, `<build>`와 `<properties>`를 빼고, BOM import를 의존성 목록으로 펼치고, `compile`·`runtime`만 남긴다. 켜려면 사용자 프로퍼티 `maven.consumer.pom.flatten`을 `true`로 둔다. 기본은 꺼져 있다.

모델 버전 4.1.0과 네임스페이스 `http://maven.apache.org/POM/4.1.0`은 빌드 POM에만 쓴다. Central 같은 원격 저장소의 소비자 POM은 계속 4.0.0이다. Maven 4는 Maven 3의 4.0.0 프로젝트도 빌드한다. 새 기능이 필요 없으면 빌드 POM을 4.1.0으로 올릴 필요가 없다고 What's new가 적는다. Starting with Maven 4는 4.1.0이 `root` 속성, `bom` packaging, 선택 프로파일 같은 새 기능에만 필요하고, 4.0.0으로 Maven 4 빌드가 된 뒤에 기능을 하나씩 넣으라고 한다. 앞으로의 Maven 버전에서는 4.1.0 이상이 필요해질 것이라고도 한다.

`<modules>`는 모델 4.1.0에서 폐기되었고 계속 쓸 수 있다. 새 이름은 `<subprojects>`다. packaging `bom`은 부모 POM과 의존성 관리 BOM을 나눈다. 빌드 POM에서만 4.1.0으로 쓰고, 빌드 때 Maven 3 호환 소비자 POM을 만든다.

What's new는 모델 4.1.0에서 부모의 version, groupId, artifactId를 생략할 수 있다고 한다. `<parent/>`는 상위 디렉터리(`..`)를 본다. rc-7은 모델 4.0.0에서도 이 형식을 받고 소비자 POM에 부모 좌표를 적으며, Maven 3은 그런 POM을 거부한다고 한다. 같은 빌드의 다른 하위 프로젝트 의존성에서 version을 빼는 것은 4.1.0이 필요하고, 4.0.0이면 빌드가 실패한다. 하위 프로젝트 자동 발견은 packaging이 `pom`이고 `<subprojects>`/`<modules>`가 없으며 바로 아래 디렉터리에 `pom.xml`이 있을 때다.

루트는 `.mvn` 디렉터리 또는 루트 POM의 `root="true"`로 표시한다. `root`는 4.1.0 속성이다. `.mvn`은 Maven 3에서도 쓸 수 있다. 루트를 못 찾으면 경고가 난다.

소스 디렉터리는 Maven 3의 `<sourceDirectory>`/`<testSourceDirectory>` 대신 `<sources>` 아래 여러 `<source>`로 적을 수 있다.

CI용 `${revision}` 같은 변수는 Maven 3.5.0부터 일부만 지원했고, 전체 기능에는 Flatten Maven Plugin이 필요했다. Maven 4는 추가 플러그인 없이 지원한다고 What's new가 적는다. Starting with Maven 4는 자동 버전 추론에 기대면 Flatten Maven Plugin 없이 `install`과 `deploy`가 된다고 적는다. 값은 명령줄, `.mvn/maven.config`, 루트 또는 부모 POM에 둔다.

## 빌드 동작

What's new는 일상 빌드에 `mvn clean install` 대신 `mvn verify`를 권한다. 하위 프로젝트의 SNAPSHOT 시각이 맞춰지고, 모든 하위 프로젝트가 성공한 뒤에만 설치·배포하도록 `installAtEnd`와 `deployAtEnd` 기본값이 `true`가 되었다고 한다. 예전 기본값 `false`에 기대는 빌드는 그 값을 직접 적어야 한다. 가이드는 그런 빌드가 대개 설정 오류를 숨긴 경우라고 본다.

Maven 3 리액터에서 `-rf`만으로 재개하면, 이미 빌드된 의존 하위 프로젝트를 찾지 못해 다시 실패할 수 있었다. What's new는 `-am`이 무시되던 문제(MNG-6863)가 Maven 4에서 고쳐졌다고 한다. 실패한 빌드는 `--resume` 또는 `-r`로 마지막 실패 지점부터 재개할 수 있다.

Maven 4 여러 하위 프로젝트 가이드의 `-pl` 선택, 제외, `?`, 집합을 고르면 자식도 따라오는 동작은 [13-multiple-modules.md](13-multiple-modules.md)에 있다.

생명주기는 Maven 3의 단계 목록에서 Maven 4의 단계 트리로 바뀌었다. 기본 실행은 Maven 3과 크게 다르지 않고, 트리를 쓰려면 `-b concurrent`로 concurrent builder를 켠다. 모든 단계에 `before:`와 `after:`가 있다. 옛 `pre-*`, `post-*`는 폐기된 별칭이고 앞으로 없어질 수 있으니 쓰지 말라고 What's new가 적는다. Starting with Maven 4는 그 단계가 제거되었다고 적는다. 두 페이지의 표현이 다르므로, 새 바인딩은 `before:`/`after:`로 적는다. 한 단계를 호출하면 Maven 4는 그 단계의 `before:`와 `after:`를 항상 실행한다. Maven 3에서 `mvn clean`은 `post-clean`을 실행하지 않았고, Maven 4에서는 실행한다. `all`, `each`, `before:all`, `after:all`, `before:each`, `after:each`도 생겼다.

플러그인 기본 버전은 Super POM이 올린다. 버전을 고정하지 않으면 Maven 버전에 따라 빌드가 달라질 수 있다. Maven 4는 Super POM 기본 버전에 기대면 경고한다. What's new는 Maven 2 API에 머문 오래된 플러그인은 Maven 4에서 동작하지 않을 수 있다고 한다. 새 Maven 4 플러그인 API는 4.0.0에서 실험 단계다.

## 프로파일, 설정, 인코딩

Maven 4부터 없는 프로파일을 `-P`로 켜거나 끄면 빌드가 실패한다. 없어도 되게 하려면 id 앞에 `?`를 붙인다. Maven 3은 없는 프로파일을 거부하지 않았다.

조건 기반 활성화는 `<activation>`의 `<condition>`이다. 지원 함수와 전체 문법은 What's new가 MNG-8286을 가리킨다. 프로파일 가이드의 연쇄 활성화는 “Since Maven 4.2”라고 적는다. 확인 시점 미리보기는 4.0.0-rc-7이므로, 그 기능은 이 미리보기의 사용법으로 보지 않는다.

설정은 `${maven.home}/conf/settings.xml`, `${user.home}/.m2/settings.xml`에 더해 `${session.rootDirectory}/.mvn/settings.xml`을 읽는다. 설정 레퍼런스는 프로젝트 설정이 프로젝트의 일부이므로 `localRepository`와 서버 자격 증명을 무시하고, `-e`일 때만 경고한다고 한다. What's new는 팀이 저장소, 미러, 서버 설정을 프로젝트 소스로 공유할 수 있다고 적는다. 개인 자격 증명을 프로젝트 파일에 넣는 방법으로 읽지 않는다. `repositoryOrigins`는 프로젝트 설정에서 무시된다.

What's new의 프로젝트 설정 절은 팀이 저장소·미러·서버 설정을 공유할 수 있다고만 적고, 무시되는 요소 목록은 설정 레퍼런스에 있다.

Maven 4는 `maven.properties` 계층을 둔다. 시작점은 `${maven.home}/conf/maven.properties`이고, 사용자 `~/.m2/maven-user.properties`와 프로젝트 `${session.rootDirectory}/.mvn/maven-user.properties`를 더 읽는다. UTF-8이고, `${includes}`로 파일을 포함하고, 환경 변수·시스템 프로퍼티·세션 프로퍼티를 치환한다.

CI를 자동으로 알아챈다. GitHub Actions, Jenkins, CircleCI, TeamCity, Travis CI, 그리고 `CI=true`인 환경이다. CI에서는 `-B` 없이 batch mode와 로그에 맞는 단순한 출력을 쓴다.

소스 인코딩 기본값은 UTF-8이다. Maven 3은 플랫폼 기본 인코딩을 썼다. `.mvn/maven.config`의 `#` 주석은 Maven 3.9.3부터이고, What's new도 Maven 4의 주석 지원을 적는다. `.mvn/jvm.config`의 `#` 주석은 설정 페이지가 Maven 4에서만 된다고 한다. 같은 JVM 옵션이 `MAVEN_OPTS`와 `jvm.config`에 있으면 Maven 4는 `jvm.config`를 쓴다.

Maven 3 비밀번호 암호화는 What's new도 난독화에 가깝다고 한다. Maven 4 암호화는 `mvnenc`에 기반하고, 복호화와 외부 vault를 지원한다고 한다. Maven 4 암호화 가이드는 펼치지 않았다.

툴체인 가이드는 Maven 4가 전역 파일을 설치 툴체인 파일이라 부르고, 옵션은 `-it`/`--install-toolchains`이며 `-gt`는 동작하지만 폐기되었다고 한다. 확인 시점 3.10.3 CLI 표에는 `-gt`가 있고 `-it`는 없다.

설정 레퍼런스는 서버 자격 증명의 origin 묶음을 “Maven 3.10.0 and 4.0.0”부터라고 하면서, Maven 4.0.0-rc-7과 그 이전 RC는 `repositoryOrigins`를 지원하지 않는다고 적는다. 확인 시점 미리보기에서는 이 요소를 쓸 수 없다.

## 이 노트에서 펼치지 않은 공식 페이지

- What's new의 내부 구조, DI, 실험적 Maven API, JPMS, Resolver 2.0 세부, 이슈 트래커.
- Maven Upgrade Tool의 `check`/`apply` 옵션 전체와 POM 수정 목록.
- Maven 4 Password Encryption 가이드.
- 조건 기반 활성화의 함수 목록. 페이지가 이슈 MNG-8286을 가리키고 전체 문법을 이 노트에 옮기지 않았다.
- 프로파일 가이드의 Maven 4.2 연쇄 활성화 예. 확인 시점 미리보기와 문서의 도입 버전이 맞지 않는다.
- 새 아티팩트 type(`classpath-jar` 등)의 compiler 플러그인 지원 범위. What's new는 4.0.0 시점에 Compiler Plugin 4.0.0-beta-3 이상만 지원한다고 적고, 다른 플러그인은 차례로 갱신된다고 한다.
- Maven 4 CLI 레퍼런스. 확인 시점에 해당 URL이 열리지 않았다.
- HOCON 등 대체 POM 문법.
