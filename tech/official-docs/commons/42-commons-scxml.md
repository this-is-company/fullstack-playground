# Commons SCXML

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-scxml/
- https://commons.apache.org/proper/commons-scxml/guide.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons SCXML](https://commons.apache.org/proper/commons-scxml/)은 State Chart XML 명세의 구현이며, Java SCXML 엔진을 만들고 유지하는 것이 목표다. SCXML 문서로 정의한 상태 기계를 실행할 수 있고, 환경 인터페이스를 추상화한다.

컴포넌트 홈은 SCXML을 W3C가 공개한 Working Draft 명세라고 소개한다. SCXML은 Harel State Tables에 바탕을 둔 범용 상태 기계 실행 환경이다. UML 상태도로 나타낼 수 있는 업무 흐름, 화면 이동, 대화 관리 같은 것이 SCXML 엔진을 쓸 수 있다. Commons 홈의 설명도 같다.

확인 시점 Commons 홈 릴리스는 0.9이고, 릴리스 날짜는 2008-12-01이다. 컴포넌트 홈은 최신 릴리스가 v0.9라고 적고, 현재 개발은 명세에 맞춘 2.0을 향한다고 한다. 사이트에는 확인일에 `dependency-info.html`이 없었다.

## Maven

Commons 홈 Central 링크는 `commons-scxml:commons-scxml:0.9`다.

```xml
<dependency>
  <groupId>commons-scxml</groupId>
  <artifactId>commons-scxml</artifactId>
  <version>0.9</version>
</dependency>
```

2.0 개발 문서와 0.9 릴리스 문서가 사이트에 함께 있을 수 있다. 사용할 API는 대상 버전의 Javadoc을 본다.

## 가이드

사용자 가이드는 자주 필요한 Commons SCXML 사용을 적어 둔 노트 모음이다. SCXML 문서를 이벤트 기반 상태 기계 언어로 소개하고, 다음 입구를 둔다.

- SCXML 문서의 짧은 소개
- Commons SCXML 엔진 사용
- 독립 실행으로 엔진과 문서를 시험하는 방법
- SCXML을 Java 객체 모델로 읽는 Reader
- 데이터 모델과 임시 변수
- 문서의 표현 언어를 끼우는 Context와 Evaluator

가장 흔한 사용 흐름은 가이드의 core API 절이 처음부터 끝까지 안내한다. 엔진 호출 코드는 [guide.html](https://commons.apache.org/proper/commons-scxml/guide.html)이 연결하는 각 노트에 있다. 가이드 첫 페이지 자체는 그 노트들의 목차다.
