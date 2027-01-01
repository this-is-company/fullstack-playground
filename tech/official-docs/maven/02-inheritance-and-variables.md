# POM의 상속, 집합, 변수

확인일: 2027-01-01

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html

상속에서는 의존성, 개발자, 플러그인 목록, 같은 id의 플러그인 실행, 플러그인 설정, 리소스가 합쳐진다. 자식 POM은 `parent`에 부모의 정규 이름을 적는다. 부모 POM이 한 단계 위에 있지 않으면 `relativePath`로 상대 경로를 적는다.

```xml
<parent>
  <groupId>com.mycompany.app</groupId>
  <artifactId>my-app</artifactId>
  <version>1</version>
  <relativePath>../parent/pom.xml</relativePath>
</parent>
<artifactId>my-module</artifactId>
```

집합은 부모 POM의 packaging을 `pom`으로 바꾸고 `modules`에 자식 디렉터리를 적는다. 부모에 Maven 명령을 실행하면 모듈에도 같은 명령이 실행된다. 상속과 집합을 함께 쓸 수도 있다.

같은 값을 반복하지 않으려고 `${project.version}`처럼 변수를 쓴다. 변수는 상속이 끝난 뒤에 처리된다. `${project.groupId}`처럼 모델 필드를 참조할 수 있고, 접두어 `pom.`이나 접두어 생략은 더 이상 쓰지 말라고 가이드가 적는다. `project.basedir`, `project.baseUri`, `maven.build.timestamp`는 특별한 변수다. POM의 `properties`에 정의한 값도 변수로 쓸 수 있다.
