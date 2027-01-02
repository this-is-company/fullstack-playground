# 설치, CLI, 업그레이드

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/installing.html
- https://docs.spring.io/spring-boot/cli/index.html
- https://docs.spring.io/spring-boot/cli/installation.html
- https://docs.spring.io/spring-boot/cli/using-the-cli.html
- https://docs.spring.io/spring-boot/upgrading.html
- https://docs.spring.io/spring-boot/documentation.html
- https://docs.spring.io/spring-boot/tutorial/index.html
- https://docs.spring.io/spring-boot/community.html

## Java 개발자로 설치

설치 페이지는 Spring Boot를 일반 Java 라이브러리와 같이 쓴다고 적는다. Java SDK 17 이상이 필요하고, 시작 전에 `java -version`으로 설치를 확인한다. `spring-boot-*.jar`를 클래스패스에 넣으면 되고, 특별한 IDE 연동은 필요 없다. jar를 직접 복사할 수도 있지만, Maven 3.6.3 이상이나 Gradle 8.x(8.14 이상)·9.x처럼 의존성 관리를 지원하는 빌드 도구를 쓰라고 권한다.

Maven에서는 보통 `spring-boot-starter-parent`를 상속하고 스타터를 선언한다. Gradle에서는 `org.springframework.boot` 그룹의 스타터를 선언하고, Gradle Wrapper로 빌드를 시작한다. 플러그인의 Getting Started 절이 각각의 시작 방법을 더 자세히 안내한다.

## Spring Boot CLI

CLI는 프로토타이핑용 명령줄 도구다. Boot를 쓰는 데 CLI가 없어도 된다. CLI 소개 페이지는 start.spring.io에서 새 프로젝트를 만들거나 암호를 인코딩하는 도구라고만 짧게 적는다. 설치 페이지의 CLI 설치 절이 본문이다.

수동 설치는 `spring-boot-cli-4.2.1-bin.zip` 또는 `.tar.gz`를 풀고 `INSTALL.txt`를 따른다. 아카이브의 `bin/`에 `spring` 스크립트(`spring.bat`)가 있다. SDKMAN!에서는 `sdk install springboot` 뒤 `spring --version`으로 확인한다. macOS Homebrew는 `brew tap spring-io/tap`과 `brew install spring-boot`, MacPorts는 `sudo port install spring-boot-cli`, Windows Scoop은 `scoop bucket add extras`와 `scoop install springboot`를 쓴다.

BASH·zsh 명령 완성은 CLI에 들어 있는 `spring` 또는 `_spring` 스크립트를 source한다. Homebrew나 MacPorts로 설치하면 완성 스크립트가 셸에 자동 등록된다.

```shell
$ sdk install springboot
$ spring --version
Spring CLI v4.2.1
```

## CLI 사용

인자 없이 `spring`을 실행하면 도움말이 나온다. 명령은 `init`, `encodepassword`, `shell`이다. `--debug`는 자세한 상태를 출력한다. `spring help init`으로 옵션을 본다.

`init`은 셸을 떠나지 않고 start.spring.io로 프로젝트를 만든다.

```shell
$ spring init --dependencies=web,data-jpa my-project
$ spring init -d=web,jpa --build=gradle my-dir
$ spring init --list
```

주요 옵션은 `--artifact-id`, `--boot-version`, `--build`, `--dependencies`, `--java-version`, `--language`, `--packaging`, `--type`이다. `--list`는 서비스가 제공하는 의존성과 프로젝트 형식을 나열한다. CLI 예의 `-d=web`은 start.spring.io의 의존성 식별자다.

`encodepassword`는 Spring Security에 쓸 암호를 인코딩한다. `shell`은 중첩 셸을 연다. Windows처럼 bash·zsh가 아닐 때 쓴다. 셸 안에서는 `version`을 바로 실행하고, 네이티브 명령은 `!` 접두사를 붙이며, `ctrl-c`로 나간다.

## 업그레이드

업그레이드 페이지는 이전 버전에서 올리는 방법을 프로젝트 위키의 이전 가이드와 릴리스 노트에서 보라고 한다. 업그레이드 안내는 릴리스 노트의 첫 항목이다. 여러 버전을 건너뛰면 건너뛴 버전의 릴리스 노트도 본다.

- 1.x에서: [Spring Boot 2.0 이전 가이드](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-2.0-Migration-Guide)
- 2.x에서: [Spring Boot 3.0 이전 가이드](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide)
- 3.x에서: [Spring Boot 4.0 이전 가이드](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide)
- 릴리스 노트 목록: [https://github.com/spring-projects/spring-boot/wiki#release-notes](https://github.com/spring-projects/spring-boot/wiki#release-notes)

새 기능 릴리스로 올릴 때 프로퍼티 이름이 바뀌거나 빠질 수 있다. `spring-boot-properties-migrator`를 runtime 범위로 넣으면 시작 시 진단을 출력하고, 실행 중에 프로퍼티를 임시로 옮긴다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-properties-migrator</artifactId>
    <scope>runtime</scope>
</dependency>
```

`spring.properties.migrator.fail`은 `never`(기본, 시작을 막지 않음), `on-error`(더 이상 지원하지 않는 프로퍼티), `on-warning`(이름이 바뀌었거나 지원이 끝난 프로퍼티)이다. 진단은 이 설정과 관계없이 기록된다. `@PropertySource`처럼 늦게 들어온 프로퍼티는 보지 않는다. 이전을 마치면 이 모듈을 뺀다.

CLI를 패키지 관리자로 설치했다면 해당 업그레이드 명령을 쓰고, 수동 설치했다면 `PATH`에서 이전 참조를 지운다.

## 문서 지도와 짧은 페이지

[Documentation Overview](https://docs.spring.io/spring-boot/documentation.html)는 나머지 문서의 지도다. 처음이면 Overview, Requirements, Installation과 튜토리얼을 보고, 기능·웹·데이터·메시징·IO·컨테이너 이미지·운영·패키징·고급 주제로 이어진다. 이 페이지는 링크 지도이며, 각 주제의 사용법은 해당 장에 있다.

[Tutorials](https://docs.spring.io/spring-boot/tutorial/index.html)는 “Spring Boot를 쓰기 시작하도록 돕는 튜토리얼을 제공한다”고만 적는다. 공부할 본문은 없고, 실제 튜토리얼은 [첫 애플리케이션](https://docs.spring.io/spring-boot/tutorial/first-application/index.html)이다.

[Community](https://docs.spring.io/spring-boot/community.html)는 How-to, spring.io 문서, Stack Overflow의 `spring-boot` 태그, GitHub 이슈, 문서 기여를 안내한다. 사용법 본문은 없다.

## 이 노트에서 펼치지 않은 공식 페이지

- start.spring.io 자체 사용자 가이드. Boot CLI와 첫 튜토리얼이 주소를 안내하지만, 그 사이트 문서는 Boot·Framework 레퍼런스가 아니다.
- 위키의 이전 가이드 본문. 업그레이드 페이지가 가리키는 다음 읽을거리다.
