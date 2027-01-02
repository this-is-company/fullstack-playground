# Commons BSF

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-bsf/
- https://commons.apache.org/proper/commons-bsf/manual.html
- https://commons.apache.org/proper/commons-bsf/faq.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Bean Scripting Framework](https://commons.apache.org/proper/commons-bsf/)는 Java 애플리케이션 안에서 스크립트 언어를 지원하고, 스크립트 언어에서 Java 객체와 메서드에 접근하게 하는 Java 클래스 모음이다. BSF는 Java가 아닌 언어로 JSP를 쓰면서 Java 클래스 라이브러리에 접근하게 한다. 어떤 Java 애플리케이션이든 일부를 스크립트로 구현하거나 실행 중에 확장할 수 있다. Commons 홈의 한 줄 설명은 스크립트 언어 인터페이스이며 JSR-223을 포함한다고 한다.

확인 시점 Commons 홈 릴리스는 3.1이고, 릴리스 날짜는 2010-06-24다. 컴포넌트 사이트 게시는 2011-10-17이고 표시 버전은 2.5.0-SNAPSHOT이다. 사이트에는 확인일에 `dependency-info.html`이 없었다. Commons 홈 Central 링크는 `org.apache.bsf` / `parent` / 3.1을 가리킨다. 애플리케이션에 넣을 실제 artifact 이름은 컴포넌트 다운로드 페이지와 Central에서 다시 확인한다.

## 사용 문서

문서 입구는 [manual.html](https://commons.apache.org/proper/commons-bsf/manual.html)이다. 매뉴얼은 BSF의 두 중심 요소로 `BSFManager`와 `BSFEngine`을 설명한다. `BSFManager`는 스크립트 실행 엔진을 다루고, 스크립트가 Java 객체에 접근하게 하는 객체 저장소를 유지한다. `BSFEngine`은 언어를 BSF에서 쓰려면 구현해야 하는 인터페이스다.

클래스 라이브러리로 쓰려면 다운로드한 `bsf.jar`와, 쓰려는 언어에 필요한 jar를 클래스패스에 넣는다.

서블릿이나 애플리케이션에서 쓰는 순서는 매뉴얼이 다음과 같이 적는다.

1. BSF 클래스를 import하고 `BSFManager`를 만든다.
2. 스크립트 엔진에 보여 줄 Java 객체를 등록하거나 선언한다.
3. 평가 값이 필요하면 `eval()`, 실행만 하면 `exec()`를 호출한다. 또는 `loadScriptingEngine()`으로 해당 언어의 `BSFEngine`을 받은 뒤 그 엔진의 `exec()`나 `eval()`을 호출한다.

스크립트 실행 문맥에는 `bsf`라는 객체가 선언되며, 그 엔진에 연결된 `BSFManager`를 나타낸다. 스크립트에서 가장 많이 쓰는 메서드는 객체 저장소의 객체에 접근하는 `lookupBean()`이라고 한다.

매뉴얼이 중요하다고 적은 `BSFManager` 메서드:

- `BSFManager()` 생성자
- `eval()`: 스크립트를 평가하고 값을 돌려준다
- `exec()`: 스크립트를 실행한다
- `loadScriptingEngine()`: 원하는 언어의 `BSFEngine`을 돌려준다
- `registerBean()`: 객체를 저장소에 넣는다
- `lookupBean()`: 저장소에서 객체를 꺼낸다
- `declareBean()`: 로드된 스크립트 언어 문맥에 암시 객체를 만든다. `lookupBean()` 없이 접근한다

덜 쓰는 메서드로 `apply()`, `compileExpr()`, `compileScript()`, `compileApply()`가 있다.

매뉴얼과 [FAQ](https://commons.apache.org/proper/commons-bsf/faq.html)는 `BSFManager`를 만들고 `registerBean`한 뒤 `eval`이나 `exec`를 호출하는 완성된 Java 애플리케이션 예제를 싣지 않는다. FAQ의 How do I 절도 설치만 다루고, 애플리케이션 호출 코드는 없다. 위 순서가 공식 문서가 보여 주는 사용법이다.

## JSP

BSF가 켜진 애플리케이션 서버에서는 지원 언어로 JSP를 쓸 수 있다. page 지시어의 language를 바꾼다.

```jsp
<%@ page language="javascript" %>
```

그러면 JSP 안의 scriptlet과 expression이 BSF를 거쳐, 이 예에서는 Rhino로 넘어간다. 스크립트 언어는 JSP에서 호출되었다는 사실을 모르므로, 생성된 페이지의 입출력은 JSP 암시 객체를 써야 한다. 한 줄을 출력하려면 `out`의 `println()`을 쓴다.

한 JSP에서 여러 언어를 쓰려면 BSF 태그 라이브러리의 `scriptlet`과 `expression` 태그를 쓰고, 각 태그에 language를 지정한다. 독립 스크립트는 `java org.apache.bsf.Main`으로 도움말을 본 뒤 실행한다고 매뉴얼이 적는다.
