# Commons SCXML

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-scxml/
- https://commons.apache.org/proper/commons-scxml/guide.html
- https://commons.apache.org/proper/commons-scxml/guide/using-commons-scxml.html
- https://commons.apache.org/proper/commons-scxml/guide/core-reader.html
- https://commons.apache.org/proper/commons-scxml/guide/core-engine.html
- https://commons.apache.org/proper/commons-scxml/guide/core-events.html
- https://commons.apache.org/proper/commons-scxml/0.9/
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons SCXML](https://commons.apache.org/proper/commons-scxml/)은 State Chart XML 명세의 구현이며, Java SCXML 엔진을 만들고 유지하는 것이 목표다. SCXML 문서로 정의한 상태 기계를 실행할 수 있고, 환경 인터페이스를 추상화한다.

컴포넌트 홈은 SCXML을 W3C가 공개한 Working Draft 명세라고 소개한다. SCXML은 Harel State Tables에 바탕을 둔 범용 상태 기계 실행 환경이다. UML 상태도로 나타낼 수 있는 업무 흐름, 화면 이동, 대화 관리 같은 것이 SCXML 엔진을 쓸 수 있다. Commons 홈의 설명도 같다.

확인 시점 Commons 홈 릴리스는 0.9이고, 릴리스 날짜는 2008-12-01이다. 컴포넌트 홈은 최신 릴리스가 v0.9라고 적고, 현재 개발은 명세에 맞춘 2.0을 향한다고 한다. 사이트에는 확인일에 `dependency-info.html`이 없었다.

0.9 릴리스 문서 입구 [0.9/](https://commons.apache.org/proper/commons-scxml/0.9/)는 0.9 Javadoc, 릴리스 노트, 소스 트리를 가리킨다. 확인일에 `0.9/guide.html`과 `0.9/apidocs/index.html`은 열리지 않았다. 사이트에 지금 게시된 사용자 가이드의 코드는 `org.apache.commons.scxml2` 패키지를 쓴다. 0.9를 쓸 때는 0.9 Javadoc의 클래스 이름을 확인하고, 아래 가이드 예는 현재 게시 가이드의 패키지라는 점을 기억한다.

## Maven

Commons 홈 Central 링크는 `commons-scxml:commons-scxml:0.9`다.

```xml
<dependency>
  <groupId>commons-scxml</groupId>
  <artifactId>commons-scxml</artifactId>
  <version>0.9</version>
</dependency>
```

## 가이드

사용자 가이드는 자주 필요한 Commons SCXML 사용을 적어 둔 노트 모음이다. SCXML 문서를 이벤트 기반 상태 기계 언어로 소개하고, 다음 입구를 둔다.

- SCXML 문서의 짧은 소개
- Commons SCXML 엔진 사용
- 독립 실행으로 엔진과 문서를 시험하는 방법
- SCXML을 Java 객체 모델로 읽는 Reader
- 데이터 모델과 임시 변수
- 문서의 표현 언어를 끼우는 Context와 Evaluator

가장 흔한 사용 흐름은 가이드의 core API 절이 처음부터 끝까지 안내한다.

[엔진 사용 개요](https://commons.apache.org/proper/commons-scxml/guide/using-commons-scxml.html)는 엔진, 도메인, 둘을 잇는 bridge를 구분한다. 흔한 연결 방식은 상태에 할 일을 대응시키는 표, `SCXMLListener`, `<send>`와 `EventDispatcher`, 커스텀 액션, `<invoke>`다. StopWatch 유스케이스는 문서 루트에 `SCXMLListener`를 등록해 UI를 갱신한다.

## 문서 읽기

[Reader 노트](https://commons.apache.org/proper/commons-scxml/guide/core-reader.html)는 `SCXMLReader.read`가 SCXML 문서를 Java 객체 모델로 읽는다고 한다.

```java
SCXML scxml = SCXMLReader.read(url, configuration);
```

`Configuration`으로 `XMLReporter`, `PathResolver`, 커스텀 액션 목록을 넘길 수 있다. 초기 문서의 URL로 상대 참조를 푼다. 로컬 실제 경로로 읽을 때는 `PathResolver`가 필요하고, `InputSource`로 읽을 때는 경로 해석이 없으므로 문서가 단독이어야 한다.

## 엔진 시작

[Executor 노트](https://commons.apache.org/proper/commons-scxml/guide/core-engine.html)의 초기화:

```java
SCXMLExecutor exec = new SCXMLExecutor(evaluator, eventDispatcher, errorReporter);
exec.setStateMachine(scxml);
exec.addListener(scxml, listener);
exec.setRootContext(rootContext);
exec.go();
```

`Context`와 `Evaluator`는 문서의 표현 언어에 대한 어댑터다. 가이드는 JEXL, Javascript, Groovy, XPath를 지원한다고 한다. `go()`가 실행을 시작한다. `SCXMLExecutor`는 스레드에 안전하지 않다. 문서에 모순이 있으면 `ModelException`이 난다.

## 이벤트

[이벤트 노트](https://commons.apache.org/proper/commons-scxml/guide/core-events.html)는 엔진이 초기화된 뒤 이벤트로 진행한다고 한다.

```java
TriggerEvent te = new TriggerEvent("foo.bar", TriggerEvent.SIGNAL_EVENT);
exec.triggerEvent(te);

Status status = exec.getCurrentStatus();
if (status.isFinal()) {
    // 끝까지 실행됨
}
```

페이로드가 있는 이벤트는 `new TriggerEvent("event.with.payload", TriggerEvent.SIGNAL_EVENT, foo)`로 보낸다. JEXL 문서에서는 그 값을 `_eventdata`로 참조한다. 여러 이벤트는 `triggerEvents`로 한꺼번에 보낼 수 있다.

데이터 모델, 표현 언어, 커스텀 액션은 [guide.html](https://commons.apache.org/proper/commons-scxml/guide.html)이 연결하는 나머지 노트를 본다.
