# 명령줄, Wrapper, 도구

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/run.html
- https://maven.apache.org/ref/current/maven-embedder/cli.html
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/wrapper/
- https://maven.apache.org/tools/
- https://maven.apache.org/configure.html
- https://maven.apache.org/download.cgi

## `mvn`을 부르는 방법

Running Apache Maven이 적는 문법은 다음과 같다.

```
mvn [options] [<goal(s)>] [<phase(s)>]
```

옵션 전체는 `mvn -h`로 본다. 확인 시점 `ref/current` CLI 레퍼런스는 Maven 3.10.3의 표다.

프로젝트를 빌드할 때는 보통 생명주기 단계를 준다. 예: `mvn verify`. 다른 프로젝트에서 다시 쓰지 않을 패키지면 `verify`가 가장 흔한 호출이라고 그 페이지가 적는다. 로컬 저장소에 넣어 다른 프로젝트가 쓰게 하려면 `mvn install`이다. 패키지와 사이트를 만들고 저장소 관리자에 올리려면 `mvn clean deploy site-deploy`다.

프로젝트 빌드가 아닐 때는 플러그인 골을 직접 부른다. 예: `mvn archetype:generate`, `mvn checkstyle:check`.

5분 가이드는 단계와 골을 이어서 부를 수 있다고 한다.

```
mvn clean dependency:copy-dependencies package
```

단계의 의미는 [06-lifecycle.md](06-lifecycle.md)에 있다.

## 학습자가 자주 쓰는 옵션

확인 시점 CLI 레퍼런스에서, 앞선 노트에 이미 나온 옵션을 포함해 자주 쓰는 것만 적는다.

| 옵션 | 하는 일 |
| --- | --- |
| `-h`, `--help` | 도움말 |
| `-v`, `--version` | 버전을 보여 주고 멈춤 |
| `-V`, `--show-version` | 빌드를 멈추지 않고 버전을 보여 줌 |
| `-B`, `--batch-mode` | 비대화. 출력 색도 끔 |
| `-q`, `--quiet` | 오류만 출력 |
| `-X`, `--debug` | 디버그 출력 |
| `-e`, `--errors` | 실행 오류 메시지 |
| `-o`, `--offline` | 오프라인 |
| `-U`, `--update-snapshots` | 빠진 릴리스와 갱신된 SNAPSHOT을 원격에서 다시 확인 |
| `-nsu`, `--no-snapshot-updates` | SNAPSHOT 갱신 안 함 |
| `-C`, `--strict-checksums` | 체크섬이 다르면 빌드 실패 |
| `-c`, `--lax-checksums` | 체크섬이 다르면 경고 |
| `-D`, `--define` | 사용자 프로퍼티 |
| `-P`, `--activate-profiles` | 쉼표로 나눈 프로파일 |
| `-f`, `--file` | 다른 POM 파일 또는 `pom.xml`이 있는 디렉터리 |
| `-s`, `--settings` | 사용자 설정 파일 위치 |
| `-gs`, `--global-settings` | 전역 설정 파일 위치 |
| `-t`, `--toolchains` | 사용자 툴체인 파일 위치 |
| `-T`, `--threads` | 스레드 수. `4` 또는 `2C`처럼 코어 배수 |
| `-l`, `--log-file` | 빌드 출력을 파일로. 색 끔 |
| `-ntp`, `--no-transfer-progress` | 전송 진행 표시 안 함 |
| `-rf`, `--resume-from` | 지정한 프로젝트부터 리액터 재개 |
| `-pl`, `--projects` | 빌드할 리액터 프로젝트 |
| `-am`, `--also-make` | 지정한 프로젝트가 필요로 하는 프로젝트도 빌드 |
| `-N`, `--non-recursive` | 하위 프로젝트로 내려가지 않음 |

리액터 옵션의 동작은 [13-multiple-modules.md](13-multiple-modules.md)에 있다. `-itr`은 전이 의존성이 가져온 원격 저장소를 무시한다. `-UA`는 빠진 아티팩트를 다시 받고, `-UM`은 원격 메타데이터(플러그인 접두어, 버전 범위, SNAPSHOT)를 갱신한다. `-C`와 `-c`는 체크섬 실패 시 실패 또는 경고다.

레퍼런스는 `-cpu`, `-npr`, `-npu`, `-up`을 호환을 위해 남겼고 효과가 없다고 적는다. `--legacy-local-repository`는 지원하지 않으며, 쓰면 Maven 호출이 실패한다. `--raw-streams`는 무시되는 Maven 4 옵션이라고 3.10.3 표가 적는다.

Maven 4 가이드와 What's new가 적는 옵션 중, 이 3.10.3 표에 없는 것은 `-r`/`--resume`, `-it`/`--install-toolchains`, `--fail-on-severity`/`-fos`다. `-gt`/`--global-toolchains`는 3.10.3 표에 있고, 툴체인 가이드는 Maven 4에서 `-gt`가 동작하지만 폐기되었다고 한다. 확인 시점에 Maven 4 CLI 레퍼런스 URL(`ref/4-LATEST`, `ref/4.0.0-rc-7`)은 열리지 않아, Maven 4 옵션 표 전체는 옮기지 않았다.

## Maven Wrapper

Wrapper는 프로젝트가 정한 Maven 버전(또는 JDK)으로 빌드하게 한다. 처음 `mvnw`를 실행할 때 `.mvn/wrapper/maven-wrapper.properties`에 적힌 버전이 없으면 받아서 설치한 뒤 그 버전으로 빌드한다. 이후에는 받아 둔 버전을 쓴다.

프로젝트에 Wrapper를 넣거나 갱신하려면 다음을 실행한다.

```
mvn wrapper:wrapper
```

그다음 Unix에서는 `./mvnw clean install`, Windows에서는 `mvnw.cmd clean install`처럼 부른다. 스크립트는 `~/.m2/wrapper/dists`에서 배포를 찾고, 있으면 그 안의 `mvn`을 실행한다. `MAVEN_OPTS`, `MAVEN_ARGS`, `.mvn/jvm.config`, `.mvn/maven.config`도 설치된 Maven과 같이 동작한다.

기본 유형은 `only-script`다. 스크립트가 첫 실행 때 작은 Java 프로그램을 컴파일하므로 JDK(`javac`)가 필요하다. `bin`은 `.mvn/wrapper/maven-wrapper.jar`를 넣어 JRE(`java`)만으로도 된다. 예전 `script`, `source` 유형은 더 이상 지원하지 않으므로 `mvn wrapper:wrapper -Dtype=only-script` 또는 `-Dtype=bin`으로 바꾼다. Windows의 `mvnw.cmd`는 PowerShell이 필요하다.

버전을 바꾸려면 `distributionUrl`을 고친다. Wrapper 문서의 예는 3.5.4 URL이다. 학습할 때는 확인 시점 권장 안정판에 맞게 고른다.

```
distributionUrl=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.10.3/apache-maven-3.10.3-bin.zip
```

위 URL은 문서의 형식에 확인 시점 버전을 넣은 것이다. 스킴이 없으면 `.mvn/wrapper/` 기준 파일 경로다. `http`, `https`, `file`의 zip을 받을 수 있다.

체크섬을 넣으려면 `wrapperSha256Sum`/`distributionSha256Sum`, 또는 Apache가 공개하는 SHA-512인 `wrapperSha512Sum`/`distributionSha512Sum`을 쓴다. 둘 다 있으면 둘 다 검사한다. 플러그인이 기록하게 하려면 다음을 실행한다.

```
mvn wrapper:wrapper
mvn wrapper:lockdown
```

`wrapper:lockdown`은 잠글 때 받은 파일만큼만 믿을 수 있으므로, 믿는 네트워크에서 실행하라고 한다. Maven이나 Wrapper 버전을 바꾼 뒤 다시 실행한다.

내부 저장소 관리자를 쓰면 `distributionUrl`을 그 주소로 두거나, 환경 변수 `MVNW_REPOURL`을 둔다. `MVNW_REPOURL`이 없으면 Maven 3.10.0 이상의 `MAVEN_REPO_CENTRAL`을 쓴다. `maven.repo.central` 사용자 프로퍼티는 Wrapper가 지원하지 않는다.

배포 다운로드에 Basic 인증이 필요하면 `MVNW_USERNAME`과 `MVNW_PASSWORD`, 또는 `distributionUrl`의 사용자 정보, 또는 `NETRC`/`~/.netrc`를 쓴다. 자격 증명은 `distributionUrl`의 scheme, host, port에만 보낸다.

프록시는 다음 순서로 본다. `JAVA_TOOL_OPTIONS`의 Java 프록시 프로퍼티, `~/.m2/settings.xml`의 첫 활성 `<proxy>`, 환경 변수 `https_proxy`/`http_proxy`/`no_proxy`, 운영체제 프록시. `settings.xml`의 암호화된 프록시 비밀번호는 Wrapper가 지원하지 않는다. 경고한 뒤 자격 증명 없이 프록시를 쓴다.

`MVNW_VERBOSE`를 `true`로 두면 자세한 출력을 낸다. 설치 위치의 기본은 `$HOME/.m2`이고, `MAVEN_USER_HOME`으로 바꿀 수 있다.

Maven Daemon을 쓰려면 `mvn wrapper:wrapper -Dmvnd=`에 버전을 준다. 문서 예는 1.0.3이다. 확인 시점 다운로드 페이지의 현재 Daemon은 1.1.0이다. mvnd 배포의 체크섬 검증과 `wrapper:lockdown`은 지원하지 않는다.

예전 Wrapper가 Maven에 넘기던 `MAVEN_CONFIG`는 더 이상 읽지 않는다. Maven이 3.9.0부터 지원하는 `MAVEN_ARGS`를 쓴다. Jenkins Pipeline의 `withMaven`처럼 `MAVEN_CONFIG`를 대신 넣는 도구도 확인하라고 한다.

## 도구

Maven Tools 페이지가 안내하는 도구는 다음과 같다.

- Maven Daemon (`mvnd`): 데몬 프로세스와 캐시로 빌드를 빠르게 한다. 매뉴얼은 GitHub에 있고, 다운로드는 별도다.
- Maven Shell (`mvnsh`): 개발 중에 JVM 하나를 다시 쓴다. Maven에 들어 있는 도구다.
- Maven Upgrade Tool (`mvnup`): Maven 4부터, 프로젝트를 새 Maven 버전에 맞게 올린다. Maven에 들어 있다.
- Maven POM Validation Tool (`mvnval`): 빌드 없이 POM 문제를 모두 보고한다. 도구 페이지는 Maven 4.2.0에 들어 있다고 적는다. 확인 시점 Maven 4 미리보기는 4.0.0-rc-7이므로, 이 도구를 현재 미리보기의 사용법으로 보지 않는다.
- Maven Wrapper (`mvnw`): 프로젝트가 정한 Maven과 JDK를 받아 빌드한다.

다운로드 페이지는 Maven Daemon 1.1.0을 현재판으로, 2.0.0-rc-3을 미리보기로 두고, 미리보기는 운영 사용에 안전하지 않다고 적는다. 서명 검증을 권한다.

## 이 노트에서 펼치지 않은 공식 페이지

- CLI 레퍼런스의 모든 옵션 설명과, 열리지 않은 Maven 4 CLI 레퍼런스.
- Maven Daemon GitHub 매뉴얼, Maven Shell·Upgrade Tool의 개별 사용 페이지. 도구 이름과 위치만 적었다.
- Maven 4.2.0의 POM Validation. 확인 시점 미리보기 버전과 도구 페이지의 도입 버전이 맞지 않아 사용 절차를 펼치지 않았다.
- Wrapper의 인증·프록시·재시도 세부 전부. 학습자가 설치하고 버전과 체크섬을 고정하는 데 필요한 부분만 적었다.
- BASH 자동 완성 가이드.
