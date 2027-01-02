# 언어 기본: 타입, 변수, 제어 흐름

확인일: 2027-01-02

공식 출처:

- https://dev.java/learn/language/
- https://dev.java/learn/language/constructs/
- https://dev.java/learn/language/constructs/basics/
- https://dev.java/learn/language/constructs/basics/primitive-types/
- https://dev.java/learn/language/constructs/basics/variables/
- https://dev.java/learn/language/constructs/basics/controlling-flow/
- https://dev.java/learn/language/constructs/basics/switch-expression/
- https://dev.java/learn/language/constructs/basics/arrays/
- https://dev.java/learn/language/constructs/basics/using-var/
- https://dev.java/learn/language/constructs/numbers-strings/
- https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/lang/package-summary.html

언어 학습의 공식 입구는 JDK 문서가 안내하는 [Getting to Know the Language](https://dev.java/learn/language/)다. 그 아래 [Language Basics](https://dev.java/learn/language/constructs/)는 기본 구성과 숫자·문자열로 나뉜다. 이 노트는 학습자가 먼저 익힐 항목을 공식 페이지의 설명으로 정리한다. 연산자 전체 표와 각 하위 튜토리얼의 예제 전체는 해당 페이지를 연다.

## 정적 타입과 기본 타입

[기본 타입](https://dev.java/learn/language/constructs/basics/primitive-types/)은 Java가 정적 타입 언어라고 한다. 변수는 쓰기 전에 타입과 이름을 선언한다. 타입은 담을 수 있는 값과 할 수 있는 연산을 정한다. `int` 말고도 기본 타입이 더 있다. 학습 페이지가 다루는 기본 타입은 정수, 부동소수, 문자, 참/거짓이다. API의 `java.lang`은 언어 설계의 기초 클래스를 제공하고, 기본 타입의 객체 표현과 `String`도 여기서 본다.

[숫자와 문자열](https://dev.java/learn/language/constructs/numbers-strings/)은 숫자 연산과 문자열을 이어서 다룬다. 문자열은 기본 타입이 아니라 객체다.

## 변수 이름

[변수](https://dev.java/learn/language/constructs/basics/variables/)는 변수를 만들고 이름 붙이는 규칙을 다룬다. 필드와 지역 변수, 매개변수, 이름 규칙과 관례가 여기에 있다. 선언만 하고 값을 넣지 않은 지역 변수를 쓰면 컴파일러가 초기화되지 않았다고 알린다. 그 오류 예는 시작 튜토리얼에도 있다.

## var

[var](https://dev.java/learn/language/constructs/basics/using-var/)는 지역 변수의 타입을 컴파일러가 초기값에서 추론하게 한다. 시작 튜토리얼의 입력 예도 `var name = IO.readln(...)`을 쓴다. `var`는 타입이 없다는 뜻이 아니라, 선언에 타입 이름을 반복하지 않는 표기다. 쓸 수 있는 위치의 제한은 해당 튜토리얼을 연다.

## 식, 문장, 블록과 연산자

기본 구성 목차는 연산자 사용, 연산자 요약, 식·문장·블록을 따로 둔다. 학습 순서는 값을 계산하는 식, 실행 단위인 문장, 중괄호로 묶은 블록이다. 연산자 우선순위 표는 [연산자 요약](https://dev.java/learn/language/constructs/basics/all-operators/)에 있다.

## 제어 흐름

[제어 흐름](https://dev.java/learn/language/constructs/basics/controlling-flow/)은 조건과 반복으로 실행 순서를 바꾸는 문장을 다룬다. `if`/`else`, 반복, 분기, `break`와 `continue`가 여기에 속한다.

`switch`는 문장과 식이 나뉜다. [switch 식](https://dev.java/learn/language/constructs/basics/switch-expression/)은 값을 돌려주는 분기를 다룬다. 전통적인 switch 문과 화살표 형태, `yield`의 세부는 해당 튜토리얼을 연다. JDK 27에서는 기본 타입을 패턴, `instanceof`, `switch`에 쓰는 기능이 다섯 번째 미리보기다. 그 항목은 [07-generics-lambdas-patterns.md](07-generics-lambdas-patterns.md)와 [10-release-jvm-security.md](10-release-jvm-security.md)에 있다.

## 배열

[배열](https://dev.java/learn/language/constructs/basics/arrays/)은 같은 타입 값을 순서대로 담는 고정 길이 묶음을 다룬다. 만들기, 길이, 인덱스로 읽고 쓰기, 배열 초기화가 여기에 있다. 길이가 바뀌는 목록이 필요하면 배열 대신 컬렉션을 쓴다. 그 이유는 [컬렉션](https://dev.java/learn/api/collections-and-streams/collections-framework/) 튜토리얼이 “배열 대신 컬렉션을 고르는 이유”로 다룬다.

## 다음에 읽을 것

객체를 만드는 법은 [06-oop.md](06-oop.md), 제네릭과 람다는 [07-generics-lambdas-patterns.md](07-generics-lambdas-patterns.md)에 있다. 언어 규칙의 최종 근거는 튜토리얼이 아니라 [언어 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/jls/index.html)다.
