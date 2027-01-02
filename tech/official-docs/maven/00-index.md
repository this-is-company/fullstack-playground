# Maven 학습 노트

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/
- https://maven.apache.org/guides/
- https://maven.apache.org/download.cgi
- https://maven.apache.org/install.html

이 폴더는 Apache Maven 공식 문서를 따라 사용법을 정리한다. 확인 시점의 권장 안정판은 Maven 3.10.3이고, 이전 안정 계열은 3.9.16, 미리보기는 4.0.0-rc-7이다. Maven 4는 공식 다운로드 페이지가 운영 사용에 안전하지 않다고 적는다. Commons는 [../commons/](../commons/)에, Apache 위키는 [../apache-wiki/](../apache-wiki/)에 있다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://maven.apache.org/
- https://maven.apache.org/guides/
- https://maven.apache.org/download.cgi
- https://maven.apache.org/install.html
- https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
- https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html
- https://maven.apache.org/guides/mini/guide-configuring-plugins.html
- https://maven.apache.org/guides/introduction/introduction-to-repositories.html
- https://maven.apache.org/plugins/
- https://maven.apache.org/settings.html
- https://maven.apache.org/wrapper/
- https://maven.apache.org/whatsnewinmaven4.html
- https://maven.apache.org/guides/mini/guide-migration-to-mvn4.html

## 파일

학습 순서다.

| 파일 | 공부하는 것 |
| --- | --- |
| [01-install.md](01-install.md) | JDK 요구, 바이너리 설치, 패키지 관리자, 버전 확인 |
| [02-getting-started.md](02-getting-started.md) | 첫 프로젝트, 컴파일, 테스트, JAR, SNAPSHOT, 리소스 |
| [03-directory-layout.md](03-directory-layout.md) | 표준 디렉터리, `target`, `.mvn` |
| [04-pom.md](04-pom.md) | POM, Super POM, 최소 POM, 학습자가 자주 쓰는 요소 |
| [05-inheritance-and-variables.md](05-inheritance-and-variables.md) | 상속, 집합, `${project.*}` 변수 |
| [06-lifecycle.md](06-lifecycle.md) | clean·default·site, 단계와 골, 패키징별 바인딩 |
| [07-dependencies.md](07-dependencies.md) | 전이 의존성, 범위, dependencyManagement, BOM |
| [08-optional-and-exclusions.md](08-optional-and-exclusions.md) | 선택 의존성, 제외 |
| [09-plugins.md](09-plugins.md) | 플러그인 설정, 실행, 접두어, 학습자가 쓰는 골 |
| [10-repositories.md](10-repositories.md) | 로컬·원격 저장소, Central, 오프라인, 배포 |
| [11-settings-and-config.md](11-settings-and-config.md) | `settings.xml`, 미러, 프록시, 툴체인, 프로젝트 설정 |
| [12-profiles.md](12-profiles.md) | 프로파일 활성화, 적용 범위, 함정 |
| [13-multiple-modules.md](13-multiple-modules.md) | 멀티모듈 빌드, 리액터, `-pl` |
| [14-java-target-and-toolchains.md](14-java-target-and-toolchains.md) | `release`/`source`/`target`, JDK 툴체인 |
| [15-command-line.md](15-command-line.md) | `mvn` 호출, 자주 쓰는 옵션, Wrapper, 도구 |
| [16-maven-4-for-learners.md](16-maven-4-for-learners.md) | Maven 4에서 학습자가 알아야 할 차이 |

이전의 짧은 파일 `01-pom.md`, `02-inheritance-and-variables.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

요청한 주제는 설치, POM, 생명주기, 의존성, 플러그인, 저장소, 학습자가 쓰는 사용법을 중심으로 펼쳤다. 공식 페이지를 통째로 옮기지는 않았다. 폴더 전체에서 본문을 노트에 옮기지 않은 공식 범위는 다음과 같다. 각 노트 끝에도 그 노트가 펼치지 않은 페이지를 적었다.

- 플러그인 개발: Plugin Development, Developing Java Plugins, Mojo API, Plugin Documentation Standard. 학습자가 플러그인을 쓰기 위한 설정은 [09-plugins.md](09-plugins.md)에 적었다.
- 사이트 작성: Creating a Site, Site Descriptor, APT, Snippet Macro. `mvn site`만 [02-getting-started.md](02-getting-started.md)와 [06-lifecycle.md](06-lifecycle.md)에 적었다.
- Central 게시: Uploading Artifacts to the Central Repository, Central Portal, 메타데이터 수정. 저장소에서 의존성을 받는 사용은 [10-repositories.md](10-repositories.md)에 적었다.
- 저장소 운영: Repository Management, Multiple Repositories, Large Scale Centralized Deployments, Deployment and Security Settings, Deploying over HTTP/FTP/SSH, 3rd party JAR 설치·배포. 학습자가 쓰는 미러와 내부 저장소 선언만 적었다.
- 플러그인별 파라미터 표와 Javadoc, Retired 플러그인의 옛 문서, MojoHaus 플러그인의 개별 매뉴얼.
- POM Reference의 라이선스·개발자·메일링 리스트·이슈 관리·CI 관리 필드 전체, `reports` 폐기 요소.
- Maven 개발: Building Maven from Scratch, Developing Maven, Modello, Maven Conventions.
- Assembly, Archive, Filtering, Generating Sources, Manifest, Release Plugin, Toolchains의 커스텀 구현, Reproducible Builds, Building Multi-Release JARs, Injecting POM Properties via settings.xml, BASH 자동 완성.
- Maven Daemon의 GitHub 매뉴얼, Maven Shell·Upgrade Tool·POM Validation의 개별 사용 페이지. 도구 목록만 [15-command-line.md](15-command-line.md)에 적었다.
- Maven 4 Password Encryption, DI, 실험적 Maven API, 이슈 트래커 전체.
- 철학·역사, 용어집, 커뮤니티, 3rd Party Resources.
- Maven by Example 책. 공식 가이드가 주소를 안내하지만 이 폴더의 출처는 maven.apache.org 문서다.
