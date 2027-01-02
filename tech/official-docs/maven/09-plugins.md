# 플러그인

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/plugins/
- https://maven.apache.org/guides/mini/guide-configuring-plugins.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html
- https://maven.apache.org/guides/introduction/introduction-to-plugin-prefix-mapping.html
- https://maven.apache.org/guides/mini/guide-java-target.html

Maven은 핵심적으로 플러그인 실행 프레임워크다. 실제 일은 플러그인이 한다. 빌드 플러그인은 빌드 중에 실행되고 POM의 `<build/>`에 설정한다. 보고 플러그인은 사이트 생성 중에 실행되고 `<reporting/>`에 설정한다. 보고 결과는 생성된 사이트의 일부이므로 국제화·지역화가 필요하다고 플러그인 목록 페이지가 적는다.

## 빌드를 바꾸는 방법

시작 가이드는 빌드를 바꾸고 싶을 때 플러그인을 추가하거나 다시 설정한다고 한다. 플러그인은 의존성과 비슷하게 보이고, 요청한 버전이 있으면 그 버전을 받아 쓴다. 가이드의 옛 예는 compiler 플러그인 3.3으로 JDK 5.0 소스를 허용한다. 현재 학습에서는 그 예 대신 Java 대상 버전 가이드의 `release` 설정을 쓴다. [14-java-target-and-toolchains.md](14-java-target-and-toolchains.md)를 본다.

```xml
<build>
  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-compiler-plugin</artifactId>
      <version>3.16.0</version>
      <configuration>
        <release>17</release>
      </configuration>
    </plugin>
  </plugins>
</build>
```

`<configuration>`은 그 플러그인의 모든 골에 적용된다. 위처럼 compiler가 이미 빌드에 쓰이면 설정만 바뀐다. 새 골을 단계에 붙이는 방법은 생명주기 노트에 있다.

플러그인 목록 페이지의 확인 시점 핵심 플러그인 버전 예는 다음과 같다. 목록은 수시로 바뀌므로, 쓸 때는 공식 페이지를 다시 본다.

| 플러그인 | 확인 시점 버전 | 하는 일 |
| --- | --- | --- |
| clean | 3.5.0 | 빌드 정리 |
| compiler | 3.16.0 | Java 소스 컴파일 |
| resources | 3.5.0 | 리소스를 출력 디렉터리로 복사 |
| surefire | 3.7.0 | 단위 테스트 실행 |
| failsafe | 3.7.0 | 통합 테스트 실행 |
| jar | 3.5.1 | JAR 생성 |
| war | 3.5.1 | WAR 생성 |
| install | 3.2.0 | 로컬 저장소에 설치 |
| deploy | 3.2.0 | 원격 저장소에 배포 |
| site | 3.22.0 | 프로젝트 사이트 생성 |
| archetype | 3.4.1 | 아키타입으로 프로젝트 뼈대 생성 |
| dependency | 3.11.0 | 의존성 복사·분석 |
| help | 3.6.0 | 유효 POM, 활성 프로파일 등 환경 정보 |
| wrapper | 3.4.0 | Maven Wrapper 파일 설치 |

공식 플러그인 외에 MojoHaus의 `versions`, Jetty, Cargo, Checkstyle이 아닌 외부 플러그인도 목록 페이지가 짧게 소개한다. 각 플러그인 매뉴얼은 그 프로젝트 사이트에 있다.

## 최소 정보와 버전 고정

모든 플러그인에는 최소한 `groupId`, `artifactId`, `version`이 있어야 한다. `build`나 `reporting`에서 `groupId`를 생략하면 Maven은 `org.apache.maven.plugins`를 쓴다. 명령줄에서 정규 이름 없이 `mvn versions:set`처럼 부르면, Maven은 `org.apache.maven.plugins` 또는 `org.codehaus.mojo`에서 플러그인을 찾는다.

빌드 재현성을 위해 각 플러그인 버전을 항상 적으라고 설정 가이드가 강조한다. 빌드 플러그인 버전은 `<build><pluginManagement/></build>`에 두는 것이 좋다. `pluginManagement`는 부모 POM에 두는 경우가 많다. 보고 플러그인 버전은 `<reporting><plugins/></reporting>`에 적고, `<build><pluginManagement/></build>`에도 적는다. Maven 4 소개 페이지도 Super POM의 기본 플러그인 버전에 기대면 경고가 난다고 한다.

같은 플러그인을 `<plugins>`에 두 번 선언하지 않는다. 생명주기 가이드는 Maven 3에서는 경고, Maven 4에서는 빌드 실패라고 한다.

## 설정이 Mojo에 연결되는 방식

플러그인은 하나 이상의 Mojo로 이루어지고, Mojo 하나가 골 하나에 대응한다. `<configuration>`의 자식 요소 이름은 Mojo의 필드 또는 setter에 대응한다. 가이드 예는 `url`, `timeout`, `options`다.

명령줄에서 직접 실행하는 Mojo는 POM 설정 대신 시스템 프로퍼티로 값을 받는 경우가 많다. 플러그인 문서가 `${query.url}` 같은 식을 적으면, `mvn myquery:query -Dquery.url=http://maven.apache.org`처럼 준다. 시스템 프로퍼티 이름이 파라미터 이름과 항상 같지는 않다.

대부분의 플러그인에는 `help` 골이 있다. Javadoc 골의 파라미터를 자세히 보려면 다음을 실행한다.

```
mvn javadoc:help -Ddetail -Dgoal=javadoc
```

값 타입은 문자열에서 변환된다. `Boolean`은 `Boolean.valueOf`, `Integer`는 `Integer.decode`, `File`은 상대 경로면 프로젝트 기준 디렉터리를 붙인다. 컬렉션은 항목마다 자식 요소를 두거나, Maven 3.3.9부터 쉼표로 나열할 수 있다. Map과 Properties는 명령줄 문자열 변환이 없다.

## 빌드 플러그인 실행

생명주기 단계에 참여하는 Mojo는 `<executions>`로 설정하는 경우가 많다.

```xml
<plugin>
  <artifactId>maven-myquery-plugin</artifactId>
  <version>1.0</version>
  <executions>
    <execution>
      <id>execution1</id>
      <phase>test</phase>
      <goals>
        <goal>query</goal>
      </goals>
    </execution>
  </executions>
</plugin>
```

`<phase>`가 없고 골에 기본 단계가 있으면 그 단계에서 실행된다. 기본 단계도 없으면 생명주기 빌드에서는 실행되지 않는다. 한 플러그인 안에서 실행 id는 유일해야 하지만, 상속 계층 전체에서 유일할 필요는 없다. id가 다른 실행은 부모 다음 자식 순으로 모두 실행된다. 같은 id의 실행은 자식 설정이 덮어쓴다. 프로파일의 실행도 같다.

한 단계에 여러 실행이 있으면 POM 선언 순서로 실행된다. 상속된 정의도 같고, 부모 선언이 자식보다 먼저다. Maven 4부터는 단계 이름 끝에 `[100]`처럼 정수를 붙여 순서를 지정할 수 있다. 숫자가 클수록 나중에 실행된다.

골에 기본 단계가 있어도 `<execution>`의 `<phase>`로 다시 묶을 수 있다. Maven 3.3.1부터는 `mvn myquery:query@execution1`처럼 실행 id를 붙여 그 실행의 설정을 명령줄에서 쓸 수 있다.

플러그인이 쓰는 라이브러리 버전을 올리려면 플러그인 안의 `<dependencies>`를 쓴다. 가이드 예는 Antrun 플러그인 1.2가 쓰는 Ant 1.6.5를 1.7.1로 바꾸는 것이다. 자식 POM으로 플러그인 설정이 상속되지 않게 하려면 `<inherited>false</inherited>`를 둔다.

## 보고 플러그인

`mvn site`는 site 플러그인 3.4부터 `<reporting>`의 설정과 `<build>`의 설정을 함께 쓴다. 명령줄에서 `mvn aplugin:areportgoal`로 보고 골을 직접 부르면 `<reporting>` 설정은 무시되고 `<build>` 설정만 쓴다.

`mvn site`에서 일부 보고서만 만들려면 `<reportSets>`를 쓴다. 모든 보고서를 빼려면 빈 `<reports/>`를 둔다. 보고 플러그인도 `<inherited>false</inherited>`로 상속을 끊을 수 있다.

## 접두어

명령줄에서 `clean:clean`처럼 짧게 부르려면 접두어를 실제 플러그인에 연결해야 한다. 공식 플러그인의 artifactId 관례는 `maven-${prefix}-plugin`이고, 다른 출처는 `${prefix}-maven-plugin`이다. Maven은 artifactId에서 하이픈으로 둘러싸인 `maven`과 `plugin`을 빼 접두어를 짐작한다.

Maven은 설정된 플러그인 groupId마다 저장소의 `maven-metadata.xml`을 받아 접두어를 찾는다. 기본 검색 groupId는 `org.apache.maven.plugins`이고, 그다음 `org.codehaus.mojo`다. 다른 groupId를 찾게 하려면 `settings.xml`의 `<pluginGroups>`에 넣는다. 사용자가 지정한 그룹을 먼저 찾고, 그 순서가 중요하다. `com.myco.plugins`에 `clean` 접두어가 있으면 `clean:clean`이 `maven-clean-plugin` 대신 그 플러그인을 쓸 수 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- 플러그인 목록의 전체 행, 4.x 베타 열, Retired 표, MojoHaus 전체 목록.
- 설정 가이드의 복합 객체·adder·컬렉션 타입 추론 규칙 전체.
- 각 플러그인 사이트의 골·파라미터 레퍼런스.
- 플러그인 개발 가이드와 Mojo API.
- 멀티모듈에서 report set이 어느 모듈에서 실행되는지에 대한 How Report Sets Are Selected.
