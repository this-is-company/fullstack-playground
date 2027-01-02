# 패키징, 빌드 플러그인, 명세, How-to

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/packaging/index.html
- https://docs.spring.io/spring-boot/reference/packaging/efficient.html
- https://docs.spring.io/spring-boot/reference/packaging/native-image/index.html
- https://docs.spring.io/spring-boot/reference/packaging/native-image/introducing-graalvm-native-images.html
- https://docs.spring.io/spring-boot/reference/packaging/native-image/advanced-topics.html
- https://docs.spring.io/spring-boot/reference/packaging/aot.html
- https://docs.spring.io/spring-boot/reference/packaging/aot-cache.html
- https://docs.spring.io/spring-boot/reference/packaging/checkpoint-restore.html
- https://docs.spring.io/spring-boot/reference/packaging/container-images/index.html
- https://docs.spring.io/spring-boot/reference/packaging/container-images/efficient-images.html
- https://docs.spring.io/spring-boot/reference/packaging/container-images/dockerfiles.html
- https://docs.spring.io/spring-boot/reference/packaging/container-images/cloud-native-buildpacks.html
- https://docs.spring.io/spring-boot/maven-plugin/index.html
- https://docs.spring.io/spring-boot/gradle-plugin/index.html
- https://docs.spring.io/spring-boot/build-tool-plugin/index.html
- https://docs.spring.io/spring-boot/specification/executable-jar/index.html
- https://docs.spring.io/spring-boot/specification/configuration-metadata/index.html
- https://docs.spring.io/spring-boot/appendix/auto-configuration-classes/index.html
- https://docs.spring.io/spring-boot/appendix/dependency-versions/index.html
- https://docs.spring.io/spring-boot/how-to/index.html
- https://docs.spring.io/spring-boot/spring-projects.html

로컬 실행, 실행 가능 jar, war의 기본은 [07-packaging-and-running.md](07-packaging-and-running.md)에 있다. Packaging 입구는 GraalVM 네이티브 이미지, AOT cache, Checkpoint and Restore로 배포를 최적화하고, 컨테이너 이미지로 패키징할 수 있다고 짧게 적는다.

## 효율적인 배포와 AOT

효율적인 배포 절은 실행 가능 jar를 풀어 계층별로 복사하면 컨테이너 이미지를 다시 만들 때 바뀐 계층만 올릴 수 있다고 설명한다. Maven·Gradle 플러그인이 계층형 jar를 지원한다.

JVM용 AOT 처리는 빌드 때 빈 정의와 프록시 같은 준비를 미리 해 시작을 빠르게 한다. Maven은 `spring-boot:process-aot`, Gradle은 AOT 작업을 쓴다. 네이티브 이미지의 AOT와 같은 처리 결과를 JVM 배포에도 쓸 수 있다.

AOT cache는 JVM이 시작 때 쓰는 캐시다. Boot는 그 캐시를 만들고 쓰는 방법을 Packaging 장에서 안내한다. How-to의 AOT와 AOT cache 페이지는 짧은 질문 답이다.

Checkpoint and Restore는 실행 중인 애플리케이션의 상태를 저장했다가 복원하는 기술이다. Boot는 CRaC 지원을 제공한다. 복원 뒤 다시 연결해야 하는 자원이 있으므로, 관련 생명주기 콜백을 문서가 안내한다.

## GraalVM 네이티브 이미지

시스템 요구 사항은 GraalVM 25 이상과 Native Build Tools 1.1.21을 지원한다고 적는다. Maven·Gradle 네이티브 플러그인, GraalVM의 `native-image`, Paketo 네이티브 빌드팩으로 이미지를 만들 수 있다.

네이티브 이미지는 JVM 배포와 다르다. 닫힌 세계 가정 때문에 리플렉션, 리소스, 프록시, 직렬화는 미리 알려 줘야 한다. Spring AOT는 소스 코드, 힌트 파일, 프록시 클래스를 생성해 그 정보를 준비한다. 시작은 빠르고 메모리는 적지만, 빌드가 길고 동적 기능에 제약이 있다.

고급 주제는 리플렉션 힌트, 리소스 힌트, 프록시, 직렬화, JNI를 직접 등록하는 방법과, 네이티브에서 달라지는 테스트를 다룬다. 첫 네이티브 애플리케이션 how-to는 프로젝트를 만들고 `native` 프로파일 또는 `nativeCompile`로 이미지를 빌드하는 단계를 보여 준다. 네이티브 테스트 how-to는 AOT 처리된 테스트를 실행하는 방법을 안내한다.

## 컨테이너 이미지

컨테이너 이미지 입구는 Dockerfile 또는 Cloud Native Buildpacks로 Docker 호환 이미지를 만들 수 있다고 짧게 적는다.

효율적인 이미지 절은 계층형 jar를 풀어 의존성과 애플리케이션 클래스를 나눠 복사하라고 권한다. 애플리케이션 코드만 바뀌면 마지막 계층만 다시 만든다.

Dockerfile 절은 그 계층 복사를 쓰는 Dockerfile 예를 보여 준다. Buildpacks는 Maven의 `spring-boot:build-image`와 Gradle의 `bootBuildImage`로 이미지를 만든다. Docker 데몬이 필요하다. 이미지 이름, 빌더, 환경 변수는 플러그인 설정으로 바꾼다.

## Maven·Gradle 플러그인과 다른 빌드

Maven 플러그인 문서는 Getting Started, Using the Plugin, Goals, Packaging, AOT, Build Image, Build Info, Help, Run, Integration Tests로 나뉜다. `repackage`가 실행 가능 아카이브를 만들고, `run`이 애플리케이션을 실행하며, `build-image`가 OCI 이미지를 만든다. `build-info`는 `build-info.properties`를 만든다.

Gradle 플러그인 문서는 Introduction, Getting Started, Managing Dependencies, Packaging, Packaging OCI Image, Publishing, AOT, Running, Reacting, Integrating with Actuator로 나뉜다. `bootJar`, `bootRun`, `bootBuildImage`가 중심 작업이다. Actuator 연동 절은 `buildInfo`로 빌드 정보를 만들고 `info` 엔드포인트에 쓰이게 하는 방법을 적는다.

[Build Tool Plugins](https://docs.spring.io/spring-boot/build-tool-plugin/index.html)는 Maven과 Gradle 플러그인 문서로 가는 입구다. [Antlib](https://docs.spring.io/spring-boot/build-tool-plugin/antlib.html)는 Ant에서 실행 가능 jar를 만드는 작업을 제공한다. [Other Build Systems](https://docs.spring.io/spring-boot/build-tool-plugin/other-build-systems.html)는 Maven·Gradle이 아닌 빌드에서도 실행 가능 jar 형식을 따를 수 있다고 안내한다.

플러그인 API Javadoc은 클래스와 메서드 목록이다. 사용법 공부 페이지가 아니므로 각 플러그인 가이드를 본다.

## 실행 가능 jar 명세와 설정 메타데이터

[Executable Jar Format](https://docs.spring.io/spring-boot/specification/executable-jar/index.html)은 Boot 실행 가능 jar의 형식이다. 중첩 jar, 런처, `JarFile`, `PropertiesLauncher`, 제약, 대안을 하위 페이지가 설명한다. 애플리케이션을 실행하는 사용자는 `java -jar`만 알면 되고, 형식을 구현하거나 도구를 만들 때 이 명세를 본다.

[Configuration Metadata](https://docs.spring.io/spring-boot/specification/configuration-metadata/index.html)는 jar 안의 메타데이터 파일이 IDE의 프로퍼티 완성을 돕는다고 적는다. 대부분은 `@ConfigurationProperties`를 컴파일할 때 annotation processor가 만든다. 형식이 필요하면 Format, Annotation Processor, Manual Hints 페이지를 본다. 직접 자동 구성을 만들 때 이 명세가 필요하다.

## 부록

[Auto-configuration Classes](https://docs.spring.io/spring-boot/appendix/auto-configuration-classes/index.html)는 Boot가 제공하는 자동 구성 클래스의 목록과 javadoc·소스 링크다. 어떤 기능이 켜졌는지는 `--debug` 조건 보고서나 Actuator `conditions`로 본다. 모듈별 페이지(예: `spring-boot-jdbc`)는 클래스 이름과 javadoc 링크만 나열한다. 사용법 본문은 없고, 목록이다.

[Dependency Versions](https://docs.spring.io/spring-boot/appendix/dependency-versions/index.html)는 Boot가 관리하는 의존성 버전의 목록이라고만 적는다. 좌표 표와 프로퍼티 표는 찾아보기용이다. 버전을 바꿀 때는 해당 Maven·Gradle 프로퍼티를 덮는다.

## How-to 안내

[How-to Guides](https://docs.spring.io/spring-boot/how-to/index.html)는 자주 나오는 질문에 답하며, 범위가 전부는 아니라고 적는다. 없으면 Stack Overflow의 `spring-boot` 태그를 보라고 한다. 각 how-to 페이지의 주제는 다음과 같다. 자세한 사용법은 해당 레퍼런스 장과 이 폴더의 관련 노트에 있다.

- Application: 시작 실패 분석, 배너 끄기 같은 애플리케이션 질문
- Build: 의존성 버전 바꾸기, 실행 가능 jar
- Data Access, Database Initialization, NoSQL: [18-data-advanced.md](18-data-advanced.md)
- Deployment: 전통 배포, 클라우드, OS 서비스 설치
- Docker Compose, Hot Swapping: [13-devtools-and-dev-services.md](13-devtools-and-dev-services.md)
- HTTP Clients, Jersey, Spring MVC, Web Server: 클라이언트 빈, Jersey 매핑, JSON·XML REST, 포트·압축
- Logging: [12-logging.md](12-logging.md)
- Messaging, Batch, Security: 메시지 변환, 배치 작업, 보안 끄기·바꾸기
- Properties and Configuration: 외부 설정 질문
- Testing: [21-testing-advanced.md](21-testing-advanced.md)
- Actuator: [20-actuator.md](20-actuator.md)
- Native Image, AOT, AOT cache: 위 패키징 절
- Deployment installing: init.d 또는 systemd 서비스로 설치

## Spring 프로젝트와 짧은 페이지

[Spring Projects](https://docs.spring.io/spring-boot/spring-projects.html)는 Boot와 함께 쓰는 Spring 프로젝트를 소개하는 목록이다. 각 프로젝트의 사용법은 그 프로젝트 문서에 있다.

Maven·Gradle 플러그인 문서 홈, How-to의 Native Image 입구, Deployment 입구는 하위 페이지로 안내하는 짧은 목차다. 공부할 본문은 하위 페이지에 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven·Gradle 플러그인의 골·작업 파라미터 표 전체와 API Javadoc
- 실행 가능 jar 명세의 런처 구현 세부
- 설정 메타데이터 형식의 필드 표 전체
- 자동 구성 클래스와 의존성 버전의 개별 행
- How-to 각 페이지의 질문별 예 전체. 페이지에서 해당 질문을 연다.
- Spring Security, Spring Data, Spring Cloud의 개별 프로젝트 문서. Boot·Framework 레퍼런스가 아니다.
