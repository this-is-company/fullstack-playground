# Commons BSF

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-bsf/
- https://commons.apache.org/proper/commons-bsf/manual.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Bean Scripting Framework](https://commons.apache.org/proper/commons-bsf/)는 Java 애플리케이션 안에서 스크립트 언어를 지원하고, 스크립트 언어에서 Java 객체와 메서드에 접근하게 하는 Java 클래스 모음이다. BSF는 Java가 아닌 언어로 JSP를 쓰면서 Java 클래스 라이브러리에 접근하게 한다. 어떤 Java 애플리케이션이든 일부를 스크립트로 구현하거나 실행 중에 확장할 수 있다. Commons 홈의 한 줄 설명은 스크립트 언어 인터페이스이며 JSR-223을 포함한다고 한다.

확인 시점 Commons 홈 릴리스는 3.1이고, 릴리스 날짜는 2010-06-24다. 컴포넌트 사이트 게시는 2011-10-17이고 표시 버전은 2.5.0-SNAPSHOT이다. 사이트에는 확인일에 `dependency-info.html`이 없었다. Commons 홈 Central 링크는 `org.apache.bsf` / `parent` / 3.1을 가리킨다. 애플리케이션에 넣을 실제 artifact 이름은 컴포넌트 다운로드 페이지와 Central에서 다시 확인한다.

## 사용 문서

문서 입구는 [manual.html](https://commons.apache.org/proper/commons-bsf/manual.html)이다. 매뉴얼은 BSF의 두 중심 요소로 `BSFManager`를 설명한다. `BSFManager`는 스크립트 실행 엔진을 다룬다. Java 애플리케이션은 `BSFManager`로 스크립트 엔진에 접근한다.

애플리케이션은 `BSFManager`를 하나 만들 수 있다. 그 관리자에 등록한 객체는 관리자가 다루는 언어에서 볼 수 있다.

서블릿이나 애플리케이션에서 쓰는 순서는 매뉴얼이 다음과 같이 적는다.

1. BSF 클래스를 import하고 `BSFManager`를 만든다.
2. 스크립트 엔진에 보여 줄 Java 객체를 등록하거나 선언한다.
3. 평가 값이 필요하면 `eval()`, 실행만 하면 `exec()`를 호출한다. 또는 `loadScriptingEngine()`으로 해당 언어의 `BSFEngine`을 받은 뒤 그 엔진의 `exec()`나 `eval()`을 호출한다.

스크립트 실행 문맥에는 `bsf`라는 객체가 선언되며, 그 엔진에 연결된 `BSFManager`를 나타낸다. 스크립트에서 가장 많이 쓰는 메서드는 객체 저장소의 객체에 접근하는 `lookupBean()`이라고 한다.

짧은 완성 코드 예는 매뉴얼의 해당 절과 FAQ를 본다. 홈은 사용법 본문보다 뉴스, 다운로드, 매뉴얼, FAQ를 안내한다.
