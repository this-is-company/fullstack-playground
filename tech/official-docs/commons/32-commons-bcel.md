# Commons BCEL

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-bcel/
- https://commons.apache.org/proper/commons-bcel/manual/manual.html
- https://commons.apache.org/proper/commons-bcel/manual/introduction.html
- https://commons.apache.org/proper/commons-bcel/manual/bcel-api.html
- https://commons.apache.org/proper/commons-bcel/manual/appendix.html
- https://commons.apache.org/proper/commons-bcel/dependency-info.html

## 무엇을 위한 라이브러리인가

[BCEL](https://commons.apache.org/proper/commons-bcel/)은 Byte Code Engineering Library다. `.class`로 끝나는 이진 Java 클래스 파일을 분석하고, 만들고, 다루는 방법을 준다. 클래스는 메서드, 필드, 바이트코드 명령처럼 그 클래스의 기호 정보를 모두 담은 객체로 표현된다.

그 객체는 기존 파일에서 읽고, 프로그램이 바꾼 뒤, 다시 파일에 쓸 수 있다. 실행 중에 클래스를 처음부터 만들 수도 있다. Java Virtual Machine과 `.class` 파일 형식을 배울 때도 쓸모가 있다. BCEL에는 JustIce라는 바이트코드 검증기가 들어 있다.

확인 시점 릴리스는 6.14.1이다.

## Maven

```xml
<dependency>
  <groupId>org.apache.bcel</groupId>
  <artifactId>bcel</artifactId>
  <version>6.14.1</version>
</dependency>
```

## 매뉴얼

매뉴얼은 JVM과 클래스 파일 형식, BCEL API, 적용 분야, 부록의 긴 예제로 나뉜다. 소개는 클래스 로더가 실행 전에 클래스를 가로채 바꿀 수 있고, 원래 클래스 파일은 그대로 둔 채 로더 동작을 실행마다 다시 설정할 수 있다고 설명한다. BCEL은 예전에 JavaClass라고 불렸고, 클래스 파일 형식의 내부 세부를 매번 다시 다루지 않고 높은 수준에서 그런 기능을 구현하게 한다.

API는 크게 세 부분이다.

- 클래스 파일의 정적 구조를 기술하는 패키지. 파일을 읽고 쓰는 데 쓰며, 바이트코드 수정용이 아니다. 중심 자료 구조는 메서드와 필드를 담는 `JavaClass`다.
- `JavaClass`나 `Method` 객체를 동적으로 만들거나 고치는 패키지. 분석 코드를 넣거나, 필요 없는 정보를 빼거나, Java 컴파일러의 코드 생성 뒷단을 구현할 때 쓴다.
- 클래스 파일 뷰어, 클래스 파일을 HTML로 바꾸는 도구, Jasmin 어셈블리로 바꾸는 변환기 같은 예제와 유틸리티.

## 클래스 읽기

정적 부분은 `org.apache.bcel.classfile`에 있다. `JavaClass`는 보통 이진 클래스 파일을 파싱하는 `ClassParser`가 만든다. `Repository`로 읽는 매뉴얼 예:

```java
JavaClass clazz = Repository.lookupClass("java.lang.String");
if (Repository.instanceOf(clazz, super_class)) {
    // ...
}
```

클래스 파일 정보는 Java Bean처럼 getter와 setter로 접근한다. `toString()`이 있어 간단한 뷰어를 만들 수 있다고 매뉴얼이 적는다.

```java
System.out.println(clazz);
for (Method method : clazz.getMethods()) {
    System.out.println(method);
    Code code = method.getCode();
    if (code != null) {
        System.out.println(code);
    }
}
```

Visitor로 클래스 파일을 순회할 수도 있다. 배포본의 `JasminVisitor`는 클래스 파일을 Jasmin 어셈블리로 바꾼다.

## 클래스 만들기와 고치기

동적 부분은 `org.apache.bcel.generic`이다. `ClassGen`은 메서드, 필드, 속성을 더하고, `ConstantPoolGen`은 상수를 더한다. 부록의 `HelloWorldBuilder`는 빈 클래스와 명령 목록을 만든 뒤 `main`을 조립하고 `dump`로 `HelloWorld.class`를 쓴다. 그 예제 전체는 [appendix.html](https://commons.apache.org/proper/commons-bcel/manual/appendix.html)에 있다.

같은 부록의 `Peephole`은 클래스패스에서 클래스를 읽고, 추상·네이티브가 아닌 메서드에서 `NOP` 명령을 지운 뒤 `클래스이름_.class`로 쓴다.

```java
JavaClass clazz = Repository.lookupClass(argv[0]);
Method[] methods = clazz.getMethods();
ConstantPoolGen cp = new ConstantPoolGen(clazz.getConstantPool());
```

이미 컴파일한 Java 클래스를 BCEL 생성 코드로 바꾸려면 `BCELifier`를 쓴다고 부록이 적는다. JustIce 검증기는 콘솔에서 다음처럼 실행한다.

```text
java org.apache.bcel.verifier.Verifier fully.qualified.class.Name
```
