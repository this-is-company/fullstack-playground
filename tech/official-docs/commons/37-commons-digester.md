# Commons Digester

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-digester/
- https://commons.apache.org/proper/commons-digester/guide/core.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons Digester](https://commons.apache.org/proper/commons-digester/)는 XML을 Java 객체로 대응시키는 유틸리티다. 많은 프로젝트가 XML 설정 파일을 읽어 시스템 안의 Java 객체를 초기화한다. Digester는 여러 프로젝트에서 쓸 수 있는 공통 구현을 제공한다.

Digester는 XML에서 Java 객체로의 대응 모듈을 설정하게 하고, 특정하게 중첩된 XML 요소 패턴을 알아보면 규칙이라고 부르는 동작을 실행한다. 미리 정의된 규칙이 많고, 직접 규칙을 만들 수도 있다.

확인 시점 Commons 홈 릴리스는 3.2이고, 릴리스 날짜는 2011-12-13이다. 컴포넌트 사이트 게시는 2013-01-11이고 표시 버전은 3.3-SNAPSHOT이다. 사이트는 현재 릴리스를 3.2로 적고, 3.2가 객체 생성자 기능을 더한 유지보수 릴리스라고 한다.

문서 입구는 Core APIs 가이드다. Rules Binder, 생성자 기반 규칙, async parser, plugins, substitution, XML rules, annotations, FAQ도 있다. 소스의 examples 디렉터리, 특히 api 아래 AddressBook 예제를 읽으라고 홈이 안내한다.

## Maven

컴포넌트 사이트에는 확인일에 `dependency-info.html`이 없었다. Commons 홈 Central 링크는 `org.apache.commons:commons-digester3:3.2`다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-digester3</artifactId>
  <version>3.2</version>
</dependency>
```

## Core APIs의 예

가이드는 `Foo`가 이름과 `Bar` 목록을 갖고, `Bar`가 id와 title을 갖는 모델과 다음 XML을 예로 든다.

```xml
<foo name="The Parent">
  <bar id="123" title="The First Child" />
  <bar id="456" title="The Second Child" />
</foo>
```

규칙을 설정하고 파싱하는 예:

```java
Digester digester = new Digester();
digester.setValidating(false);
digester.addObjectCreate("foo", "mypackage.Foo");
digester.addSetProperties("foo");
digester.addObjectCreate("foo/bar", "mypackage.Bar");
digester.addSetProperties("foo/bar");
digester.addSetNext("foo/bar", "addBar", "mypackage.Bar");
Foo foo = digester.parse();
```

`addObjectCreate`는 패턴에 맞는 요소를 만나면 객체를 만든다. `addSetProperties`는 XML 속성을 객체 속성에 넣는다. `addSetNext`는 자식 객체를 부모의 `addBar`로 연결한다. `parse`가 입력 문서를 처리하고 루트 객체를 돌려준다. 가이드의 `parse` 호출은 입력 파일을 받는 형태로 이어진다.

나머지 규칙과 XML로 규칙을 적는 방법은 [guide/core.html](https://commons.apache.org/proper/commons-digester/guide/core.html)과 이어지는 가이드 페이지를 본다.
