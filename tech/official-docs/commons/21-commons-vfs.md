# Commons VFS

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-vfs/
- https://commons.apache.org/proper/commons-vfs/api.html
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

확인 시점 Commons 홈 릴리스는 2.10.0이다. 2.10.0은 Java 8이 필요하다. 컴포넌트 dependency-info는 2.11.0-SNAPSHOT과 프로젝트 artifact `commons-vfs2-project`를 보여 주었다. Commons 홈 Central 링크는 `org.apache.commons:commons-vfs2:2.10.0`이다.

2.10.0은 이전에 `commons-vfs2`에 들어 있던 클래스를 `commons-vfs2-ant`, `commons-vfs2-bom`, `commons-vfs2-hdfs` 모듈로 나눈다. 많은 파일 시스템은 해당 프로토콜을 켜려면 선택 구성 요소가 필요하다고 홈이 적는다.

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

## 파일 찾기와 목록

[Using The API](https://commons.apache.org/proper/commons-vfs/api.html)는 `FileSystemManager`가 Commons VFS의 입구라고 한다. 가장 단순한 방법은 정적 `VFS.getManager()`로 기본 구현을 받는 것이다. 그다음 `resolveFile()`로 이름으로 파일을 찾는다.

```java
FileSystemManager fsManager = VFS.getManager();
FileObject jarFile = fsManager.resolveFile("jar:lib/aJarFile.jar");
```

각 파일은 `FileObject`다. 만들기, 지우기, 자식 나열, 내용 읽기와 쓰기를 할 수 있다.

```java
FileSystemManager fsManager = VFS.getManager();
FileObject jarFile = fsManager.resolveFile("jar:lib/aJarFile.jar");

FileObject[] children = jarFile.getChildren();
System.out.println("Children of " + jarFile.getName().getURI());
for (int i = 0; i < children.length; i++) {
    System.out.println(children[i].getName().getBaseName());
}
```

파일 시스템 자원을 명시적으로 풀려면 `VFS.getManager().closeFileSystem(fs)`를 호출한다. API 문서는 싱글톤으로 쓸 때 이 호출이 모든 스레드의 파일 시스템을 닫는다고 경고한다. 로컬 파일처럼 전역으로 쓰는 파일 시스템은 닫지 말라고 한다.

## 캐시와 인증

Commons VFS는 애플리케이션이 더 이상 쓰지 않는 파일을 메모리에서 놓기 위해 `SoftRefFilesCache`를 쓴다. 파일 객체를 강하게 붙잡고 있는 동안에는 같은 인스턴스를 돌려준다. 캐시 전략은 `DefaultFileSystemManager`에서 바꿀 수 있다.

```java
((DefaultFileSystemManager) VFS.getManager()).setCacheStrategy(CacheStrategy.ON_CALL);
```

자격 증명을 URL에 넣으면 비밀번호가 쉽게 드러난다. API 문서는 `UserAuthenticator`를 쓰라고 한다.

```java
StaticUserAuthenticator auth = new StaticUserAuthenticator("domain", "username", "password");
FileSystemOptions opts = new FileSystemOptions();
DefaultFileSystemConfigBuilder.getInstance().setUserAuthenticator(opts, auth);

FileObject fo = VFS.getManager().resolveFile("smb://host/anyshare/dir", opts);
```

인증이 필요할 때마다 `requestAuthentication`이 호출된다. FTP는 연결마다, SMB/JCIFS는 객체마다 호출될 수 있다고 문서가 적는다.

## 관리자 설정

기본 `VFS.getManager()`는 클래스패스의 `/META-INF/vfs-providers.xml`도 찾는다. 이미 등록된 스킴의 파일 시스템을 덮어쓰려 하면 예외가 난다.

프로그램으로 설정하려면 빈 `DefaultFileSystemManager`를 만들고 제공자를 더한 뒤 `init()`한다. 끝나면 `close()`한다. 파일로 설정하려면 `StandardFileSystemManager`의 `setConfiguration()`을 쓴다. 설정 파일의 루트는 `<providers>`다. API 문서의 짧은 설정 예는 zip 제공자, 확장자 매핑, MIME 매핑, FTP 제공자, 기본 URL 제공자를 보여 준다.

예제 모듈의 명령줄 셸과 학습용 소스는 [예제 페이지](https://commons.apache.org/proper/commons-vfs/commons-vfs2-examples/index.html)를 본다.
