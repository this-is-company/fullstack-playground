# 표준 디렉터리 배치

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/configure.html
- https://maven.apache.org/ref/3-LATEST/maven-model-builder/super-pom.html

공통 배치를 쓰면 한 Maven 프로젝트를 아는 사람이 다른 프로젝트에서도 바로 위치를 안다. 배치는 프로젝트 서술자로 바꿀 수 있지만, 가능하면 표준을 따르라고 가이드가 적는다.

## 최상위

최상위에는 프로젝트를 설명하는 `pom.xml`이 있다. 소스를 받은 사람이 바로 읽을 문서로 `README.txt`, `LICENSE.txt`, `NOTICE.txt`를 둔다. 하위 디렉터리는 `src`와 `target` 두 개다. 그 밖에 기대되는 것은 `.git` 같은 메타데이터와, 멀티프로젝트 빌드의 하위 프로젝트다. 하위 프로젝트도 같은 배치를 쓴다.

`target`은 빌드 출력을 모두 담는다. Super POM의 기본 빌드 디렉터리는 `${project.basedir}/target`이고, 컴파일 결과는 `target/classes`, 테스트 컴파일 결과는 `target/test-classes`다.

## `src` 아래

| 경로 | 내용 | 설정 없이 쓰이는가 |
| --- | --- | --- |
| `src/main/java` | 애플리케이션·라이브러리 소스 | 예 |
| `src/main/resources` | 애플리케이션·라이브러리 리소스 | 예 |
| `src/main/filters` | 리소스 필터 파일 | 관례만. POM의 `<build><filters>`에 파일을 적어야 읽음 |
| `src/main/webapp` | 웹 애플리케이션 소스 | WAR 플러그인이 기본으로 사용 |
| `src/test/java` | 테스트 소스 | 예 |
| `src/test/resources` | 테스트 리소스 | 예 |
| `src/test/filters` | 테스트 리소스 필터 파일 | 관례만 |
| `src/it` | 통합 테스트(주로 플러그인용) | Invoker 플러그인이 기본으로 사용 |
| `src/assembly` | 어셈블리 서술자 | 관례만. Assembly 플러그인의 `descriptors`에 적어야 읽음 |
| `src/site` | 사이트 | Site 플러그인이 기본으로 사용 |

`src`는 빌드, 사이트 등에 필요한 소스 자료를 담는다. `main`은 주 아티팩트, `test`는 단위 테스트 코드와 리소스다. `main`과 `test` 안에는 언어 디렉터리 `java`(그 아래 패키지 계층)와, 기본 리소스 정의에 따라 대상 클래스패스로 복사되는 `resources`가 있다. 다른 소스가 아티팩트에 기여하면 다른 하위에 둔다. 가이드 예는 Antlr 문법 파일을 담는 `src/main/antlr`이다.

시작 가이드는 `${project.basedir}`가 `pom.xml`이 있는 디렉터리라고 한다. 손으로 프로젝트를 만들 때도 이 배치를 권한다.

## `.mvn`

빠른 시작 아키타입이 만드는 `.mvn/maven.config`와 `.mvn/jvm.config`는 처음에 비어 있다. 프로젝트 최상위 `.mvn`은 버전 관리에 넣어도 되는 프로젝트 설정이다. 자세한 사용은 [11-settings-and-config.md](11-settings-and-config.md)에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- POM의 `sourceDirectory` 등을 바꿔 표준 배치를 벗어나는 방법. Super POM 기본값만 적었다.
- Assembly, Invoker, Site 플러그인의 파라미터 표.
