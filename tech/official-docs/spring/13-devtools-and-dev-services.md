# 개발자 도구와 개발 시점 서비스

확인일: 2027-01-02

공식 출처:

- https://docs.spring.io/spring-boot/reference/using/devtools.html
- https://docs.spring.io/spring-boot/reference/features/dev-services.html
- https://docs.spring.io/spring-boot/how-to/hotswapping.html
- https://docs.spring.io/spring-boot/how-to/docker-compose.html

## Developer Tools

`spring-boot-devtools`는 개발을 편하게 하는 추가 도구다. Maven에서는 `optional`로, Gradle에서는 `developmentOnly`로 넣는다. 이렇게 해야 이 프로젝트를 쓰는 다른 모듈로 전이되지 않는다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <optional>true</optional>
</dependency>
```

완전히 패키징된 애플리케이션, 즉 `java -jar`로 시작하거나 특별한 클래스로더로 시작한 경우에는 개발자 도구가 자동으로 꺼진다. 운영에서 켜는 것은 보안 위험이므로 하지 말라고 문서가 적는다. 다시 패키징한 아카이브에는 기본적으로 들어가지 않는다.

멀티 모듈에서는 재시작용 클래스로더 두 개가 클래스 로딩 문제를 일으킬 수 있다. 재시작을 끄고 문제가 사라지는지 본 뒤, 재시작 클래스로더에 프로젝트 전체를 넣는다.

개발 중에는 템플릿 캐시와 정적 리소스 캐시가 방금 바꾼 내용을 가릴 수 있다. devtools는 그런 캐시를 기본으로 끈다. 추적 샘플링도 개발 중에 100%로 둔다.

## 자동 재시작

클래스패스 파일이 바뀌면 애플리케이션을 다시 시작한다. 재시작은 두 클래스로더를 쓴다. 바뀌지 않는 의존성은 기반 클래스로더에, 개발 중인 코드는 재시작 클래스로더에 올린다. 재시작이 전체 콜드 스타트보다 빠른 이유다.

조건 평가가 바뀌면 로그에 남길 수 있다. 정적 자원처럼 재시작이 필요 없는 경로는 `spring.devtools.restart.exclude`로 뺀다. 기본 제외에는 `META-INF/maven`, `META-INF/resources`, `resources`, `static`, `public`, `templates`가 있다. 추가 감시 경로는 `spring.devtools.restart.additional-paths`다. 재시작을 끄려면 `spring.devtools.restart.enabled=false`다.

트리거 파일은 `spring.devtools.restart.trigger-file`로 지정한다. 그 파일이 바뀔 때만 재시작한다. IDE가 컴파일할 때마다 재시작하지 않게 할 때 쓴다.

LiveReload 서버는 기본으로 켜져 있고, 자원이 바뀌면 브라우저를 새로 고친다. 끄려면 `spring.devtools.livereload.enabled=false`다. 전역 설정은 홈 디렉터리의 `.spring-boot-devtools.properties`에 둔다. 파일 시스템 감시 주기도 여기서 바꿀 수 있다.

원격 애플리케이션에는 원격 클라이언트와 원격 업데이트를 쓸 수 있다. 운영에 쓰지 말라고 문서가 다시 경고한다. 원격 비밀은 `spring.devtools.remote.secret`으로 맞춘다.

## 개발 시점 서비스

개발 시점 서비스는 개발 중에 필요한 외부 의존성을 띄운다. 배포된 애플리케이션에서는 꺼진다. Boot는 Docker Compose와 Testcontainers를 지원한다.

### Docker Compose

`spring-boot-docker-compose`를 넣으면 작업 디렉터리에서 `compose.yml` 같은 파일을 찾고, 필요하면 `docker compose up`을 호출하고, 지원하는 컨테이너마다 서비스 연결 빈을 만들고, 종료 때 `docker compose stop`을 호출한다. 이미 서비스가 떠 있으면 연결만 만들고 시작·중지는 하지 않는다.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-docker-compose</artifactId>
    <optional>true</optional>
</dependency>
```

수명 주기는 `spring.docker.compose.lifecycle-management`로 `start-and-stop`, `start-only`, `none`을 고른다. 파일 이름은 `spring.docker.compose.file`로 지정한다. 준비 확인은 컨테이너의 헬스체크나 시작 로그를 기다린다. 서비스 연결이 연결 프로퍼티보다 우선한다.

[Docker Compose how-to](https://docs.spring.io/spring-boot/how-to/docker-compose.html)는 특정 서비스만 쓰거나, Compose 파일 위치를 바꾸는 방법을 짧게 안내한다.

### Testcontainers

개발 중에도 Testcontainers로 서비스를 띄울 수 있다. 테스트용 `@ServiceConnection`과 같은 방식으로 연결 세부를 자동 구성한다. 개발용 메인 메서드에서 컨테이너를 시작하는 예를 문서가 보여 준다. 테스트 쪽 사용은 [06-testing.md](06-testing.md)와 [21-testing-advanced.md](21-testing-advanced.md)에 있다.

## 핫 스와핑 how-to

[Hot swapping](https://docs.spring.io/spring-boot/how-to/hotswapping.html)은 JVM 핫 스와핑이 바꿀 수 있는 바이트코드가 제한적이라고 다시 적고, 더 완전한 해로 JRebel을 들며, 빠른 재시작은 `spring-boot-devtools`를 보라고 한다. 정적 자원을 다시 로드하려면 해당 템플릿 엔진의 캐시를 끈다. devtools가 그 캐시를 이미 끈다.

## 이 노트에서 펼치지 않은 공식 페이지

- Devtools의 원격 클라이언트 실행 단계 전체와 알려진 제한 목록
- Docker Compose가 지원하는 서비스 이미지와 연결 프로퍼티 표 전체. 해당 절의 표를 본다.
