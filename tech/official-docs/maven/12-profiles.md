# 빌드 프로파일

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-profiles.html
- https://maven.apache.org/settings
- https://maven.apache.org/ref/current/maven-settings/settings.html
- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html

Maven은 빌드가 이식 가능하도록 POM 안에 설정을 두고, 상속·의존성 등에서 파일 시스템 경로를 피하며, 로컬 저장소의 메타데이터에 기댄다. 그래도 이식성이 완전하지 않을 때가 있다. 플러그인에 로컬 경로가 필요하거나, 의존성 집합이 조금 달라지거나, 아티팩트 이름을 조금 바꿔야 하거나, 환경에 따라 플러그인을 생명주기에 넣어야 할 수 있다. 빌드 프로파일이 이런 경우를 다룬다.

프로파일은 POM 요소의 부분집합(그리고 추가 절 하나)으로 적고, 여러 방식으로 켜진다. 빌드 때 POM을 수정하며, 개발·시험·운영처럼 대상 환경마다 동등하지만 다른 파라미터를 주는 보완 집합으로 쓰라고 한다. 잘못 쓰면 팀원마다 빌드 결과가 달라질 수 있다. 제대로 쓰면 이식성을 지키면서 `-f`로 다른 POM을 고르는 일을 줄일 수 있다.

## 프로파일이 정의되는 곳

- 프로젝트별: POM(`pom.xml`)
- 사용자별: Maven 설정(`%USER_HOME%/.m2/settings.xml`)
- 전역: 전역 Maven 설정(`${maven.home}/conf/settings.xml`)

프로파일은 자식 POM에 상속되지 않는다. Maven Model Builder가 일찍 해석하고, 활성 프로파일의 효과(예: 프로파일에 정의된 플러그인)만 상속된다. 암시적 활성화는 그 프로파일이 들어 있는 컨테이너에만 영향을 주고, id가 같아도 다른 프로파일에는 영향을 주지 않는다.

## 활성화

프로파일은 명시적으로, 또는 JDK 버전, 운영체제, 시스템·CLI 사용자 프로퍼티, packaging 프로퍼티, 파일 존재 여부로 암시적으로 켜진다.

### 명시적 활성화

`-P` 뒤에 쉼표로 구분한 프로파일 id를 준다. 활성화 설정이나 `settings.xml`의 `<activeProfiles>`로 켜진 프로파일에 더해진다. Maven 4부터는 해석할 수 없는 프로파일을 켜거나 끄면 거부한다. 막으려면 id 앞에 `?`를 붙여 선택으로 표시한다.

```
mvn groupId:artifactId:goal -P profile-1,profile-2,?profile-3
```

`settings.xml`의 `<activeProfiles>`에 적은 프로파일은 그 설정을 쓰는 프로젝트에서 기본으로 켜진다.

POM에서 `<activeByDefault>true</activeByDefault>`인 프로파일의 설명은 가이드 안에서 두 문장으로 나뉜다. 한 문장은, 같은 POM의 다른 프로파일이 앞서 적은 방법으로 켜지지 않는 한 모든 빌드에서 켜지고, POM의 프로파일이 명령줄이나 활성화 설정으로 켜지면 기본 활성 프로파일은 모두 꺼진다고 한다. 다른 문장은, `activeByDefault`는 명령줄, `settings.xml`, 다른 활성화로 다른 프로파일이 명시적으로 켜지지 않을 때만 평가되고, 그 밖에는 효과가 없다고 한다. 기본값은 `false`다.

Resolver 저수준 옵션(`aether.*` 시스템 프로퍼티)을 `settings.xml` 프로파일에 둘 때는 `<activeByDefault>`만으로 부족하다. Resolver 세션이 활성화 조건보다 먼저 만들어지기 때문이다. `<activeProfiles>`에 id를 넣거나 `-P`를 준다.

### JDK

`<jdk>1.4</jdk>`는 Maven을 실행하는 JDK 버전이 `1.4`로 시작할 때 켜진다. `1.8`이나 `11`에서는 켜지지 않는다. 범위는 `[` 또는 `(`로 시작해야 한다. `[1.3,1.6)`는 1.3, 1.4, 1.5를 받는다. 상한 `,1.5]`는 패치 버전이 붙은 대부분의 1.5를 포함하지 않을 수 있다. `[`나 `(`로 시작하지 않으면 vendor 접두어로 본다. `!`로 시작하면 부정이다. `<jdk>zulu64</jdk>`는 `zulu64` JDK에서 켜진다.

### 운영체제

`<os>`의 `name`, `family`, `arch`, `version`은 Java 시스템 프로퍼티 `os.name`, `os.arch`, `os.version`과, 그로부터 유도한 family에 맞춘다. 값은 문자열이고 대소문자를 무시한다. 앞에 `!`를 붙이면 부정이다. 적은 OS 조건은 모두 맞아야 한다. Maven 3.9.7부터 `version` 앞에 `regex:`를 붙이면 소문자 `os.version`에 정규식을 적용한다. 실제 OS 값은 `mvn --version`으로 본다. 자세한 OS 값은 Enforcer의 Require OS Rule을 보라고 한다.

### 프로퍼티

시스템 프로퍼티 또는 CLI 사용자 프로퍼티가 있으면 켜진다. 값이 있으면 그 값과 맞아야 한다.

- `<name>debug</name>`만 있으면 `-Ddebug`처럼 값이 무엇이든 켜진다.
- `<name>!debug</name>`이면 `debug`가 전혀 없을 때 켜진다.
- `<name>debug</name><value>true</value>`이면 `-Ddebug` 또는 `-Ddebug=true`일 때 켜진다.
- `<value>!true</value>`이면 `debug`가 없거나 값이 `true`가 아닐 때 켜진다.
- `<name>environment</name><value>test</value>`이면 `-Denvironment=test`일 때 켜진다.

POM 프로파일은 `settings.xml`의 활성 프로파일이 준 프로퍼티로도 켜질 수 있다. 환경 변수 `FOO`는 `env.FOO`로 쓸 수 있다. Windows에서는 환경 변수 이름이 모두 대문자로 정규화된다.

Maven 3.9.0부터 프로퍼티 이름 `packaging`으로 POM의 packaging 값을 볼 수 있다. 여러 프로젝트가 공유하는 부모 POM에서 packaging이 `war`일 때만 켜는 식이다.

### 파일

파일의 `existence` 또는 `missing`으로 켤 수 있다. 이 요소의 보간은 `${project.basedir}`, 시스템 프로퍼티, request 프로퍼티로 제한된다. `${user.home}`, `${env.HOME}`은 쓸 수 있다. POM에 정의한 프로퍼티는 쓸 수 없다. 가이드 예는 `${project.build.directory}` 대신 경로 `target`을 직접 적는다.

### 여러 조건, 연쇄, 끄기

서로 다른 암시적 활성화 종류는 한 프로파일에 함께 둘 수 있고, 조건이 모두 맞을 때만 켜진다. 같은 종류를 한 프로파일에 두 번 쓰는 것은 지원하지 않는다.

가이드는 연쇄 활성화를 “Since Maven 4.2”라고 적는다. 확인 시점 Maven 4 미리보기는 4.0.0-rc-7이므로, 이 기능은 현재 권장 안정판 3.10.3의 사용법으로 보지 않는다. 문서의 설명만 짧게 남긴다. POM 프로파일이 켜지며 `<properties>`를 정의하면, 같은 POM의 다른 프로파일이 그 프로퍼티로 켜질 수 있다. 더 이상 새로 켜지는 프로파일이 없을 때까지 반복한다. `settings.xml` 프로파일에는 적용되지 않는다. `-D` 사용자 프로퍼티와 시스템 프로퍼티가 연쇄 프로퍼티보다 우선한다.

프로파일을 끄려면 id 앞에 `!` 또는 `-`를 붙인다. Bash 등에서는 `!`를 `\`로 이스케이프하거나 따옴표로 감싼다. `-`로 시작하는 값은 CLI-309 문제가 있어 `-P=-profilename` 형식을 권한다.

```
mvn groupId:artifactId:goal -P !profile-1,!profile-2,!?profile-3
mvn groupId:artifactId:goal -P=-profile-1,-profile-2,-?profile-3
```

기본 활성 프로파일이나 활성화 설정으로 켜질 프로파일을 끌 때 쓴다.

## 프로파일이 바꿀 수 있는 것

외부 파일(`settings.xml`, `profiles.xml`)의 프로파일은 엄격한 의미의 이식이 아니다. 빌드 결과를 바꿀 가능성이 큰 것은 POM 안의 프로파일로 제한된다. 외부 프로파일은 `<repositories>`, `<pluginRepositories>`, 그리고 추가 `<properties>`만 바꿀 수 있다. 프로퍼티는 `${profile.provided.path}`처럼 POM 보간에 들어간다.

POM 안의 프로파일은 그 프로젝트와 하위 모듈만 바꾸므로 더 많은 요소를 허용한다.

- `<repositories>`, `<pluginRepositories>`
- `<dependencies>`, `<dependencyManagement>`
- `<plugins>`, `<properties>`, `<modules>`
- `<reports>`, `<reporting>`
- `<distributionManagement>`
- `<build>`의 일부: `<defaultGoal>`, `<resources>`, `<testResources>`, `<directory>`, `<finalName>`, `<filters>`, `<pluginManagement>`, `<plugins>`

그 밖의 `<build>` 요소를 바꾸려는 프로파일은 잘못되었고, “malformed POM” 오류로 빌드가 실패한다.

가이드 예는 `run-its` 프로파일에서 Invoker 플러그인을 넣고, `integration-test` 실행에서 `install`과 `integration-test` 골을 돌린다.

외부 프로파일이 의존성처럼 빌드에 중요한 요소를 바꾸지 못하게 하는 이유는, 그렇게 만든 유효 POM이 저장소에 배포되지 않아 다른 사람이 같은 빌드를 재현할 수 없기 때문이다. 빌드 데이터는 POM에 있어야 한다.

## 순서

활성 프로파일의 요소는 POM의 같은 이름 전역 요소를 덮거나, 컬렉션이면 확장한다. 같은 POM이나 외부 파일에서 여러 프로파일이 활성이면, 나중에 정의된 쪽이 이긴다. id와 활성화 순서와는 관계없다. 가이드 예에서 전역 `global-repo`와 기본 활성 `profile-1-repo`, `profile-2-repo`가 있으면 목록은 `profile-2-repo, profile-1-repo, global-repo`가 된다.

## 함정

외부 프로퍼티는 이식성을 깨기 쉽다. POM 플러그인 설정이 `${appserver.home}`을 쓰고, 그 값을 자기 `settings.xml` 프로파일에만 두면, 같은 설정이 없는 동료의 빌드는 실패한다. POM에 프로파일을 넣거나, 팀 공통 부모의 `pluginManagement`에 두는 편이 낫다. 개발 환경을 표준화하는 방법은 생산성을 해칠 수 있다고 가이드가 적는다.

자연스러운 프로파일 집합을 빠짐없이 적지 않는 함정도 있다. `env=dev`와 `env=dev-2`만 있으면 `mvn -Denv=production integration-test`는 `${appserver.home}`이 치환되지 않아 실패한다. 대상 환경 전체를 다뤄야 한다. 사용자별 프로파일도 새 팀원이 들어오면 같은 문제가 생길 수 있다.

## 어떤 프로파일이 켜졌는지 보기

```
mvn help:active-profiles
```

`-Denv=dev`이면 `appserverConfig-dev (source: pom)`처럼 id와 출처가 나온다. `settings.xml`에서 활성으로 둔 프로파일도 목록에 나온다. `-P appserverConfig-dev`와 설정 프로파일이 함께 있으면 둘 다 활성으로 나온다. 실제 적용 결과를 보려면 다음을 쓴다.

```
mvn help:effective-pom -P appserverConfig-dev
```

가이드는 `settings.xml` 프로파일이 POM 프로파일보다 우선한다고 적는다. 출력을 파일로 받으려면 `-Doutput=effective-pom.xml`을 준다.

## 이름

프로파일 id가 용도를 드러내게 짓는다. 시스템 프로퍼티 트리거를 이름에 넣는 방법이 있다. `env-dev`, `env-test`, `env-prod`처럼 두면, 테스트 환경 빌드는 `mvn -Denv=test <phase>`가 된다. 프로파일 id의 `-`를 `=`로 바꾸면 명령줄 옵션이 된다.

## 이 노트에서 펼치지 않은 공식 페이지

- Maven 4 condition 기반 활성화의 함수와 전체 문법. What's new 페이지는 MNG-8286을 가리킨다.
- `profiles.xml`의 현재 지원 여부. 가이드는 외부 파일 예로 `settings.xml`과 `profiles.xml`을 함께 적지만, 설정 레퍼런스의 현재 위치 목록에는 `profiles.xml`이 없다.
- Help 플러그인의 다른 골.
- Maven 4.2 연쇄 활성화 예 전체. 확인 시점 미리보기 버전과 문서의 “Since Maven 4.2”가 맞지 않아, 사용 절차로 펼치지 않았다.
