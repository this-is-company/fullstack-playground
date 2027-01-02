# Commons JCI

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-jci/
- https://commons.apache.org/proper/commons-jci/usage.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons JCI](https://commons.apache.org/proper/commons-jci/)는 Java Compiler Interface다. Java, 또는 Groovy나 JavaScript처럼 Java 클래스로 컴파일될 수 있는 다른 언어를 Java로 컴파일하는 데 쓸 수 있다. JCI의 컴파일·다시 로드 클래스 로더와 함께 쓸 수 있는 파일 시스템 변경 감시와 잘 연결되어 있다. 현재 지원하는 컴파일러는 모두 메모리 안 컴파일을 지원한다.

확인 시점 릴리스는 1.1이고, 릴리스 날짜는 2013-10-14다. 컴포넌트 사이트 게시도 2013-10-14이고 버전 표시는 1.1이다. 사이트에는 확인일에 `dependency-info.html`이 없었다.

## Maven

Commons 홈 Central 링크는 `org.apache.commons:commons-jci:1.1`이다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-jci</artifactId>
  <version>1.1</version>
</dependency>
```

컴파일러 구현은 별도 모듈일 수 있다. 사용 페이지의 예는 `"eclipse"` 컴파일러를 고른다. 필요한 모듈은 컴포넌트의 모듈 목록을 본다.

## 사용 예

사용 문서는 `JavaCompiler`가 단순하다고 한다. 소스 경로, 소스를 어디서 읽을지, 클래스를 어디에 둘지를 준 뒤 컴파일러 하나를 고른다. 결과는 `CompilationResult`다.

```java
JavaCompiler compiler = new JavaCompilerFactory().createCompiler("eclipse");
CompilationResult result = compiler.compile(
    sources, new FileResourceReader(sourceDir), new FileResourceStore(targetDir));

System.out.println(result.getErrors().length + " errors");
System.out.println(result.getWarnings().length + " warnings");
```

오류 줄 번호 같은 정보는 같은 방식으로 읽을 수 있다. 컴파일러가 지원하면 컴파일이 끝나기 전에 `CompilationProblemHandler`로 오류를 받을 수 있다. 예제 모듈에는 단순한 JSP 서블릿과 javac와 비슷한 명령줄이 있다.

## 파일 시스템 감시와 다시 로드

사용 문서는 JCI의 하위 프로젝트가 `FilesystemAlterationMonitor`를 제공한다고 한다. `ReloadingListener`나 비슷한 리스너를 붙이면 `ReloadingClassLoader`의 클래스 다시 로드를 일으킬 수 있다.

```java
ReloadingClassLoader classloader = new ReloadingClassLoader(this.getClass().getClassLoader());
ReloadingListener listener = new ReloadingListener();

listener.addReloadNotificationListener(classloader);

FilesystemAlterationMonitor fam = new FilesystemAlterationMonitor();
fam.addListener(directory, listener);
fam.start();
```

설정 파일 변경만 알고 싶으면 `FileChangeListener`를 확장해 직접 리스너를 만들 수 있다고 문서가 적는다. Eclipse 컴파일러를 쓰려면 `commons-jci-eclipse` 1.1을 넣는다. 다른 artifact는 `commons-jci-groovy`, `commons-jci-janino`, `commons-jci-rhino`다.
