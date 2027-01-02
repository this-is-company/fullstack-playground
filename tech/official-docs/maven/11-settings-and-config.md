# 설정, 미러, 프록시, 툴체인

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/mini/guide-configuring-maven.html
- https://maven.apache.org/settings
- https://maven.apache.org/ref/current/maven-settings/settings.html
- https://maven.apache.org/ref/3-LATEST/maven-settings/settings.html
- https://maven.apache.org/docs/3.8.1/release-notes.html
- https://maven.apache.org/configure.html
- https://maven.apache.org/guides/mini/guide-mirror-settings.html
- https://maven.apache.org/guides/mini/guide-proxies.html
- https://maven.apache.org/guides/mini/guide-encryption.html
- https://maven.apache.org/guides/mini/guide-using-toolchains.html

## 설정이 있는 곳

Maven 설정은 세 수준이다.

- 프로젝트: 대부분의 고정 설정은 `pom.xml`.
- 설치: Maven 설치에 한 번 넣는 설정.
- 사용자: 특정 사용자에게만 해당하는 설정.

프로젝트 설정은 누가 빌드하든 적용되고, 설치·사용자 설정은 현재 환경의 설정이다. 설치·사용자 설정으로 `<organization>`이나 `<distributionManagement>` 같은 공유 프로젝트 정보를 넣을 수는 없다. 그런 값은 회사 공통 부모 POM을 상속하게 한다.

사용자 설정은 `${user.home}/.m2/settings.xml`에 둔다. 파일이 없어도 기본값으로 동작한다. 전역 설정은 `${maven.home}/conf/settings.xml`이다. 둘 다 있으면 내용이 합쳐지고, 사용자 설정이 우선한다. Maven 4는 프로젝트 최상위 `.mvn/settings.xml`도 읽는다. 그 파일은 프로젝트의 일부이므로 `localRepository`와 서버 자격 증명처럼 개인 설정은 무시한다. `-e`로 실행할 때만 경고한다.

처음부터 사용자 설정을 만들려면 설치본의 전역 `settings.xml`을 `~/.m2`로 복사하는 방법이 쉽다고 설정 레퍼런스가 적는다. 기본 파일은 주석과 예가 있는 템플릿이다.

`settings.xml`은 `${user.home}` 같은 시스템 프로퍼티와 `${env.HOME}` 같은 환경 변수로 보간할 수 있다. `settings.xml` 프로파일 안에 정의한 프로퍼티는 보간에 쓸 수 없다.

## 로컬 저장소, 프록시, 병렬 다운로드

로컬 저장소 위치는 사용자 설정에서 바꾼다. 기본값은 `${user.home}/.m2/repository/`다. 경로는 절대 경로여야 한다. 빌드 서버에서 로그인한 사용자가 공통 로컬 저장소를 쓰게 할 때 유용하다.

```xml
<settings>
  <localRepository>/path/to/local/repo/</localRepository>
</settings>
```

프록시는 `settings.xml`의 `<proxies>`에 둔다. 사용자 이름과 비밀번호는 프록시가 Basic 인증을 요구할 때만 필요하다. 비밀번호는 서버 비밀번호처럼 암호화할 수 있다. `nonProxyHosts`는 와일드카드를 받고, 프록시를 거치지 않을 호스트는 `|`로 나눈다. NTLM 프록시는 시험되지 않아 현재 지원하지 않는다고 가이드가 적는다.

```xml
<proxies>
  <proxy>
    <id>example-proxy</id>
    <active>true</active>
    <protocol>http</protocol>
    <host>proxy.example.com</host>
    <port>8080</port>
    <username>proxyuser</username>
    <password>somepassword</password>
    <nonProxyHosts>www.google.com|*.example.com</nonProxyHosts>
  </proxy>
</proxies>
```

여러 프록시가 활성이면, 프로토콜이 맞는 첫 번째를 쓴다. `settings.xml`은 운영체제에 맞는 권한으로 보호한다.

기본으로 Maven은 서로 다른 그룹에서 아티팩트를 한 번에 최대 다섯 개까지 받는다. 스레드 수를 바꾸려면 `-Dmaven.artifact.threads`를 준다. 한 번에 하나만 받으려면 `mvn -Dmaven.artifact.threads=1 verify`다. 항상 쓰려면 `MAVEN_OPTS`에 넣는다. 예: `export MAVEN_OPTS=-Dmaven.artifact.threads=3`.

## 서버 인증과 암호화

배포할 저장소는 프로젝트의 `<distributionManagement>`에 정의한다. 사용자 이름, 비밀번호 같은 보안 설정은 프로젝트에 넣을 수 없다. 배포 저장소의 `id`와 같은 `id`로 사용자 설정에 `<server>`를 둔다. 다운로드에 인증이 필요한 저장소도 같은 방식으로 지정한다. 보통 `username`과 `password`, 또는 SSH 개인 키다. 개인 키로 로그인하면 `<password>`를 빼야 한다. 그렇지 않으면 키가 무시된다. 개인 키 기본 경로는 `${user.home}/.ssh/id_dsa`다.

Maven 3.10.0과 4.0.0-rc-6부터(설정 모델 1.3.0) 서버에 `aliases`를 둘 수 있다. 같은 자격 증명을 id가 다른 여러 저장소·미러에 쓸 때 서버 요소를 복사하지 않아도 된다. Maven 3.9.16 이하는 `aliases`를 모르는 태그로 보고 무시한다.

설정 레퍼런스는 Maven 3.10.0과 4.0.0부터 서버 자격 증명이 같은 id로 선언된 저장소·미러의 origin(scheme, host, port)에 묶인다고 적는다. 예전에는 id만 맞으면 의존성이나 부모의 POM이 같은 id로 다른 호스트를 가리켜 자격 증명을 받을 수 있었다. 시작 시점에 알 수 없는 저장소를 위해 `repositoryOrigins`를 적을 수 있다. 값은 `https://repo.example.org`처럼 origin이지 전체 URL이 아니다. 같은 페이지는 Maven 4.0.0-rc-7과 그 이전 RC가 `repositoryOrigins`를 지원하지 않는다고도 적는다. 확인 시점 Maven 4 미리보기가 rc-7이므로, 이 기능을 쓰려면 문서가 안내하는 Maven 3.10.0을 쓰거나 이후 Maven 4 릴리스를 확인한다. `maven.repository.credentialScope` 기본값은 `origin`이다. `strict`는 origin이 없는 서버를 쓰지 않고, `id`는 예전처럼 id만으로 맞춘다.

설정 레퍼런스는 Maven 3.10.3과 4.0.0(설정 모델 `1.4.0`)부터 서버가 bearer `token` 또는 `tokenHeaders`로 인증할 수 있고, 토큰과 토큰 헤더 값도 비밀번호처럼 암호화할 수 있다고 적는다. 확인 시점 현재 설정 모델 레퍼런스(`ref/current`, 3.10.3)의 server 표에는 `aliases`와 `repositoryOrigins`가 있으나 `token`·`tokenHeaders`는 없다. 쓸 때는 설정 레퍼런스와 설치한 Maven 버전을 함께 본다.

명령줄에서 groupId 없이 플러그인을 부를 때 찾는 groupId는 `<pluginGroups>`에 더한다. 목록에는 원래 `org.apache.maven.plugins`와 `org.codehaus.mojo`가 있다. 예는 `mvn jetty:run`이다.

비밀번호 암호화(Maven 3)의 요지는 다음과 같다. 여러 사용자가 빌드 머신을 공유하고 `settings.xml`을 같이 쓸 때, 권한이 있는 사용자만 `${user.home}/.m2/settings-security.xml`을 갖는다. 마스터 비밀번호는 `mvn --encrypt-master-password`로 만들고, 서버 비밀번호는 `mvn --encrypt-password`로 만든다. 3.2.1부터는 비밀번호 인자를 생략하면 프롬프트가 나온다. 가이드는 Maven 3.x 암호화가 난독화 수준이며, 단호한 공격자를 막지 못한다고 명시한다. `settings.xml` 권한을 제한하고(`chmod 600` 등), 비밀 저장소나 CI 비밀을 쓰거나, 더 강한 보호가 필요하면 Maven 4로 가라고 한다. 암호화된 마스터 비밀번호는 고정 키로 암호화되므로 평문처럼 다뤄야 한다. Maven 4 암호화 가이드는 이 노트에서 펼치지 않았다.

## 미러

프로젝트에 저장소를 선언하면 그 프로젝트를 공유하는 사람이 설정을 바로 얻는다. 프로젝트 파일을 바꾸지 않고 다른 미러를 쓰고 싶을 때 `settings.xml`에 미러를 둔다. Central의 기본 id는 `central`이다.

```xml
<mirrors>
  <mirror>
    <id>other-mirror</id>
    <name>Other Mirror Repository</name>
    <url>https://other-mirror.repo.other-company.com/maven2</url>
    <mirrorOf>central</mirrorOf>
  </mirror>
</mirrors>
```

한 저장소에 대한 미러는 최대 하나다. 같은 `<mirrorOf>`를 가진 여러 미러를 모아 쓰지 않고, 첫 일치를 고른다. 여러 저장소를 한 화면처럼 쓰려면 저장소 관리자를 쓴다.

모든 요청을 한 저장소로 보내려면 `mirrorOf`를 `*`로 둔다. 그 저장소가 필요한 아티팩트를 모두 갖거나 다른 저장소로 프록시할 수 있어야 한다. 회사 내부 저장소 관리자에 흔히 쓴다.

고급 `mirrorOf` 문법의 요지:

- `*`는 모든 저장소 id.
- `external:*`는 localhost와 파일 기반이 아닌 모든 저장소.
- Maven 3.8.0부터 `external:http:*`는 localhost가 아닌 HTTP 저장소.
- 쉼표로 여러 id를 나열하고, `!`로 제외한다. `!repo1, *`처럼 쉼표 주변에 공백을 넣으면 아무것도 미러하지 않는다. `!repo1,*`는 `repo1`을 제외한 전부다.
- 정확한 id 일치가 먼저이고, 그다음 선언 순서의 첫 와일드카드 일치다.

설정 모델 레퍼런스는 Maven 3.8.0부터 미러의 `blocked`가 true이면 그 미러로의 다운로드를 막고 이유를 설명하며 실패한다고 적는다. 3.8.1 릴리스 노트는 외부 HTTP 저장소를 기본으로 막는 미러 `maven-default-http-blocker`를 설치본 `conf/settings.xml`에 넣었다고 한다. 막히면 POM의 HTTP URL을 HTTPS로 고치거나, 의존성을 HTTPS 저장소를 쓰는 버전으로 올리거나, `settings.xml`에 미러를 둔다.

Central 전체 미러는 허용되지 않는다. 대역폭을 아끼려면 저장소 관리자를 프록시로 둔다. 알려진 미러 목록은 Repository Metadata에 있으나, 내용이 같지 않을 수 있고 Maven이 지원하지 않는다.

## 프로파일, 오프라인, 대화 모드

저장소 설정은 프로파일 안에도 둘 수 있다. 여러 프로파일 중 하나를 활성으로 두면 환경을 바꾸기 쉽다. 자세한 활성화는 [12-profiles.md](12-profiles.md)에 있다.

`<offline>` 기본값은 `false`다. `<interactiveMode>` 기본값은 `true`다. 설정 레퍼런스 개요 예는 스키마 `1.2.0`을, aliases 예는 `1.3.0`을, 토큰 예는 `1.4.0`을 보여 준다. 확인 시점 설정 모델 레퍼런스의 예는 `1.3.0`이다. 파일을 새로 쓸 때는 쓰는 Maven 버전이 지원하는 스키마를 확인한다. 같은 id의 `settings.xml` 프로파일은 POM의 같은 id 프로파일보다 값이 우선한다고 설정 레퍼런스가 적는다.

## 프로젝트별 Maven 설정

Apache Maven 설정 페이지가 안내하는 위치는 다음과 같다.

- `MAVEN_OPTS`: Maven을 실행하는 JVM 옵션. 예: `-Xms256m -Xmx512m`. 같은 옵션이 `.mvn/jvm.config`에도 있으면 Maven 3은 `MAVEN_OPTS`, Maven 4는 `jvm.config`를 쓴다.
- `MAVEN_ARGS`: Maven 3.9.0부터, CLI 인자 앞에 붙는 인자. 예: `-B -V checkstyle:checkstyle`.
- `MAVEN_REPO_CENTRAL`: Maven 3.10.0부터 Central URL `https://repo.maven.apache.org/maven2`를 바꾼다. `maven.repo.central` 사용자 프로퍼티도 같다.

프로젝트 최상위 `.mvn`에는 `maven.config`, `jvm.config`, `extensions.xml`을 둘 수 있다. 이 디렉터리는 프로젝트의 일부이고 버전 관리에 넣을 수 있다.

`.mvn/maven.config`는 매번 치기 어려운 옵션을 둔다. 예: `-T3`, `-U`, `--fail-at-end`. Maven 3.9.0부터 인자 하나를 한 줄에 둔다. Maven 3.9.3부터 `#`으로 시작하는 줄은 주석이다. Maven 3.8.x 이하는 이 파일의 주석을 지원하지 않는다.

`.mvn/jvm.config`는 프로젝트별 JVM 옵션이다. 예: `-Xmx2048m -Xms1024m`. `#` 주석은 Maven 4에서만 된다. Maven 3에서는 `#` 줄이 `Could not find or load main class #`로 실패한다.

확장은 예전에 `${MAVEN_HOME}/lib/ext`에 jar를 넣거나 `-Dmaven.ext.class.path`로 지정했다. 지금은 `.mvn/extensions.xml`에 groupId, artifactId, version을 적는다. 전이 의존성도 받는다. Maven 3.10.0부터 `${user.home}/.m2/extensions.xml`과 `${maven.home}/conf/extensions.xml`도 같은 형식으로 읽는다.

`$HOME/.mavenrc`(Windows Maven 4는 `%USERPROFILE%\mavenrc.cmd`, Maven 3은 `%USERPROFILE%\mavenrc_pre.cmd`)는 빌드 때 쓰는 환경 변수를 정의할 수 있다.

## 툴체인

툴체인은 프로젝트가 빌드에 쓸 JDK(또는 다른 도구)를 지정하게 한다. 플러그인마다, 또는 모든 `pom.xml`에 경로를 적지 않아도 된다. JDK 툴체인을 쓰면 Maven을 실행하는 JDK와 다른 JDK로 프로젝트를 빌드할 수 있다.

쓰려면 두 가지가 필요하다.

1. 프로젝트 POM의 `maven-toolchains-plugin`
2. 빌드 머신의 `toolchains.xml`

`toolchains.xml`은 기본적으로 `${user.home}/.m2`에 둔다. Maven 3.3.1부터 `-t,--toolchains`로 사용자 파일 위치를, `-gt,--global-toolchains`로 전역 파일 위치를 바꿀 수 있다. Maven 4는 전역 파일을 설치 툴체인 파일이라 부르고, 옵션은 `-it,--install-toolchains`다. `-gt`는 동작하지만 폐기되었다.

가이드 예는 compiler 플러그인 3.16.0과 toolchains 플러그인 3.3.0으로 JDK 버전 21, vendor `temurin`을 요청한다. `toolchains.xml`의 `jdkHome`이 실제 경로다. 플러그인은 `toolchains.xml`에서 조건이 모두 맞는 툴체인을 찾고, compiler 플러그인은 그 JDK로 컴파일한다.

JDK 툴체인의 type은 `jdk`다. `version`은 단일 값이면 `toolchains.xml`의 값과 같아야 한다. `17`은 `17.0.20`과 맞지 않고, `8`이나 `1.8`은 `1.8.0_504`와 맞지 않는다. 범위 `[17,18)`는 `17`과 `17.0.20`을 모두 받는다. Java 8은 `[8,9)` 또는 `[1.8,1.9)`를 쓴다. `vendor` 같은 다른 토큰은 대소문자를 무시하는 정확 일치다. Maven은 `jdkHome` 디렉터리가 있는지만 확인하고, 그 디렉터리가 정말 요청한 JDK인지는 검사하지 않는다.

Toolchains 플러그인 3.2.0부터 `toolchains:select-jdk-toolchain`으로 설치된 JDK를 찾아 고르고, `toolchains:generate-jdk-toolchains-xml`로 `toolchains.xml` 형식을 출력할 수 있다.

한 플러그인만 다른 JDK를 쓰게 하려면 compiler 플러그인 3.6 이상의 `jdkToolchain`을 쓴다. Surefire, Failsafe, Javadoc도 같은 파라미터가 있다. 툴체인 없이 compiler만 다른 `javac`를 쓰려면 `fork`를 `true`로 두고 `executable`에 경로를 준다. 이식성을 위해 그 경로는 `settings.xml` 프로파일이나 환경 변수에 둔다.

툴체인을 인식하는 플러그인 표에는 compiler 2.1, jar 3.4.0, surefire 2.4.3, javadoc 2.5 등이 있다. 커스텀 툴체인 구현은 플러그인 개발 범위라 이 노트에서 펼치지 않았다.

## 이 노트에서 펼치지 않은 공식 페이지

- Settings 모델의 proxy, server, repository policy 필드 표 전체. 학습에 필요한 기본값만 적었다. `token`은 설정 레퍼런스에만 있고 현재 모델 표에는 없다는 차이만 적었다.
- HTTP 차단 미러의 릴리스 노트 전체. 학습자가 빌드가 막혔을 때 고치는 방법만 적었다.
- Maven 4 Password Encryption 가이드와 `mvnenc`.
- HTTP Wagon 고급 설정, Resolver Transport 가이드. Maven 3.9.0 이후 기본 전송은 Wagon이 아니라고 그 페이지가 적는다.
- Maven 4 `maven.properties` 계층과 Configuration Options 전체 목록.
- 툴체인 설계 문서와 커스텀 툴체인 구현.
- `help:effective-settings`의 출력 예 전체.
