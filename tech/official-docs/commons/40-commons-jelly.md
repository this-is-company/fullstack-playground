# Commons Jelly

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-jelly/
- https://commons.apache.org/proper/commons-jelly/gettingstarted.html
- https://commons.apache.org/proper/commons-jelly/tutorial.html
- https://commons.apache.org/

## 무엇을 위한 라이브러리인가

[Commons Jelly](https://commons.apache.org/proper/commons-jelly/)는 XML 기반 스크립트와 처리 엔진이다. Jelly는 XML을 실행 가능한 코드로 바꾸는 도구이며, Java와 XML 기반의 스크립트·처리 엔진이다. Ant의 더 유연한 앞단, Maven, JellyUnit 같은 테스트 프레임워크, werkflow 같은 통합·워크플로, Cocoon 안의 페이지 템플릿으로 쓸 수 있다.

Jelly는 JSP 커스텀 태그, Velocity, Cocoon, Ant에서 아이디어를 가져왔다. 명령줄, Ant, Maven, 서블릿, 웹 서비스, JMS `MessageListener`에서 쓰거나 소프트웨어에 직접 넣을 수 있다.

Jelly는 JSP, JSTL, JSF 표현 언어의 상위 집합인 Jexl을 Velocity와 비슷한 표현 언어로 기본 지원한다. Jaxen을 통한 XPath, JavaScript, beanshell, Jython처럼 끼워 넣을 수 있는 다른 표현 언어에도 연결되어 있다.

확인 시점 Commons 홈 릴리스는 1.0.1이고, 릴리스 날짜는 2017-09-25다. 컴포넌트 홈은 개발 활동이 적은 시기라고 경고한다. 튜토리얼 페이지는 1.1-SNAPSHOT 문서로 표시되어 있다. 사이트에는 확인일에 `dependency-info.html`이 없었다.

## Maven

Commons 홈 Central 링크는 `commons-jelly:commons-jelly:1.0.1`이다.

```xml
<dependency>
  <groupId>commons-jelly</groupId>
  <artifactId>commons-jelly</artifactId>
  <version>1.0.1</version>
</dependency>
```

## 시작과 튜토리얼

시작 문서는 Jelly를 가장 쉽게 시작하려면 튜토리얼을 시험해 보라고 한다. 튜토리얼은 Maven으로 명령줄 데모를 실행하는 방법을 안내하고, JellySwing, Jelly 넣기, JSL로 XML 변환, HTML 파싱을 다룬다.

JellySwing 데모는 JellySwing 라이브러리로 Swing 프로그램의 UI를 만든다. 화면은 XML로 정의하고, 모델과 제어는 Java에 두거나 `<action>` 태그로 Jelly 안에 둘 수 있다.

Java 프로그램 안에서 Jelly를 실행하는 튜토리얼 예:

```java
OutputStream output = new FileOutputStream("demopage.html");
JellyContext context = new JellyContext();

context.setVariable("name", nameField.getText());
context.setVariable("background", colorField.getText());
context.setVariable("url", urlField.getText());
context.setVariable("hobbies", v);

XMLOutput xmlOutput = XMLOutput.createXMLOutput(output);
context.runScript("src/test/org/apache/commons/jelly/demos/" + template, xmlOutput);
xmlOutput.flush();
```

`JellyContext`에 변수를 넣고, `runScript`로 템플릿을 실행하며, 출력은 `XMLOutput`으로 받는다. 태그 라이브러리와 나머지 데모는 [tutorial.html](https://commons.apache.org/proper/commons-jelly/tutorial.html)을 본다.
