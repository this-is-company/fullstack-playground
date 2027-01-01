# POM이란 무엇인가

확인일: 2027-01-01

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/guides/

POM(Project Object Model)은 Maven 작업의 기본 단위다. 프로젝트 정보와 빌드 설정이 담긴 XML 파일이다. 빌드 디렉터리의 기본값은 `target`, 소스는 `src/main/java`, 테스트 소스는 `src/test/java`다. 목표를 실행하면 Maven은 현재 디렉터리의 POM을 읽고 설정을 얻은 뒤 목표를 실행한다. POM에는 의존성, 플러그인, 프로파일, 버전, 설명을 적을 수 있다.

Super POM은 Maven의 기본 POM이다. 모든 POM은 Super POM을 확장하므로 그 설정을 물려받는다.

최소 POM에는 `project`, `modelVersion` 4.0.0, `groupId`, `artifactId`, `version`이 필요하다.

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>

  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
</project>
```

세 값이 정규 아티팩트 이름을 이룬다. 위 예의 이름은 `com.mycompany.app:my-app:1`이다. packaging을 적지 않으면 기본값은 `jar`다. 저장소를 적지 않으면 Super POM의 `https://repo.maven.apache.org/maven2`를 물려받는다.

다른 Maven 가이드는 [https://maven.apache.org/guides/](https://maven.apache.org/guides/)에 있다.
