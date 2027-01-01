# Commons VFS

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-vfs/
- https://commons.apache.org/proper/commons-vfs/commons-vfs2-examples/index.html
- https://commons.apache.org/proper/commons-vfs/dependency-info.html
- https://commons.apache.org/proper/commons-vfs/filesystems.html

## 무엇을 위한 라이브러리인가

[Commons VFS](https://commons.apache.org/proper/commons-vfs/)는 여러 파일 시스템을 하나의 API로 접근하게 한다. 로컬 디스크, HTTP 서버, Zip 아카이브 안의 파일을 하나의 논리 파일 시스템처럼 보여 준다. Commons 홈의 설명도 파일, FTP, SMB, ZIP 같은 것을 하나의 논리 파일 시스템으로 다룬다고 한다.

홈이 드는 기능은 다음과 같다.

- 서로 다른 종류의 파일에 대한 하나의 일관된 API
- 여러 파일 시스템 유형. 목록은 [filesystems.html](https://commons.apache.org/proper/commons-vfs/filesystems.html)
- 파일 정보 캐시. JVM 안에 두고, 원격 파일 정보는 로컬 파일 시스템에 선택적으로 복제할 수 있다
- 이벤트 전달
- 여러 파일 시스템의 파일로 만든 논리 파일 시스템
- VFS를 아는 ClassLoader와 URLStreamHandlerFactory
- VFS를 쓰는 Ant 태스크

확인 시점 Commons 홈 릴리스는 2.10.0이다. 컴포넌트 dependency-info는 2.11.0-SNAPSHOT과 프로젝트 artifact `commons-vfs2-project`를 보여 주었다. Commons 홈 Central 링크는 `org.apache.commons:commons-vfs2:2.10.0`이다.

## Maven

홈 표와 Central 링크 기준:

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-vfs2</artifactId>
  <version>2.10.0</version>
</dependency>
```

일부 파일 시스템 제공자는 추가 의존성이 필요하다. 필요한 라이브러리는 컴포넌트의 dependencies 문서를 본다.

## 예제

예제 모듈은 `org.apache.commons.vfs2.example` 패키지의 학습용 소스를 담는다. `org.apache.commons.vfs2.libcheck`는 VFS 제공자가 쓰는 라이브러리 기능을 시험하는 클래스이며, 주로 유지보수자를 위한 것이다.

명령줄 셸 예제는 여러 제공자를 시험하고 설치를 확인하는 데 쓴다. 셸을 시작하는 예는 예제 페이지에 Linux/Unix와 Windows용으로 나뉘어 있다. 셸의 `info` 명령은 `StandardFileSystemManager`가 자동으로 찾는 스킴을 보여 준다. 라이선스 때문에 sandbox 컴포넌트는 로컬에서 빌드해 저장소에 설치해야 한다.

파일 시스템별 사용법과 API 호출은 Javadoc과 예제 소스를 본다. 짧은 애플리케이션 코드 예는 예제 모듈 소개 페이지에 없고, 셸과 소스 위치를 안내한다.
