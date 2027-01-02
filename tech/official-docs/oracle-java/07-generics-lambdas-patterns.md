# 제네릭, 람다, 패턴 매칭, 애너테이션, 예외

확인일: 2027-01-02

공식 출처:

- https://dev.java/learn/language/fp/
- https://dev.java/learn/language/fp/generics/
- https://dev.java/learn/language/fp/lambdas/
- https://dev.java/learn/language/fp/pattern-matching/
- https://dev.java/learn/language/annotations-exceptions/
- https://dev.java/learn/language/annotations-exceptions/annotations/
- https://dev.java/learn/language/annotations-exceptions/exceptions/
- https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html

## 제네릭

[제네릭](https://dev.java/learn/language/fp/generics/)의 하위 항목은 소개, 제약, 타입 소거, 타입 추론, 와일드카드다. 제네릭은 클래스, 인터페이스, 메서드가 다룰 타입을 매개변수로 받게 한다. `List<String>`처럼 원소 타입을 적으면 컴파일러가 잘못된 타입을 넣는 코드를 잡는다.

학습자가 먼저 볼 것은 다음과 같다.

- 타입 매개변수와 타입 인자
- 제네릭 메서드
- 원시 타입을 쓰지 않는 이유
- 소거 때문에 실행 시점에는 타입 인자가 남지 않는다는 점
- `?`, `? extends`, `? super` 와일드카드
- 다이아몬드와 타입 추론

컬렉션을 쓸 때 제네릭이 바로 필요하다. `List`를 날것으로 쓰면 꺼낸 값을 다시 형변환해야 하고, 잘못된 타입이 들어가도 컴파일 때 잡히지 않는다.

## 람다

[람다](https://dev.java/learn/language/fp/lambdas/)는 동작을 값처럼 넘기는 식을 다룬다. 함수형 인터페이스, 즉 추상 메서드가 하나인 인터페이스를 구현하는 짧은 문법이다. 컬렉션을 스트림으로 거르고 바꾸는 코드, 이벤트 처리, 정렬 기준이 람다를 쓴다. 메서드 참조는 이미 있는 메서드를 람다 대신 넘기는 표기다. 함수형으로 고치는 연습은 [같은 구역](https://dev.java/learn/language/fp/refactoring-to-functional-style/)에 있다.

## 패턴 매칭

[패턴 매칭](https://dev.java/learn/language/fp/pattern-matching/)은 이 기능이 아직 다듬어지는 중이라고 적는다. 일부는 확정되었고, 일부는 미리보기이며, 일부는 논의 중이다. 피드백과 자세한 현황은 Amber 프로젝트 페이지를 보라고 한다. 튜토리얼은 정규식의 패턴 매칭을 출발점으로 삼아, 문자열에서 단어를 찾는 예와 `instanceof` 패턴을 비교한다.

학습자가 확정 기능으로 먼저 익힐 것은 다음과 같다.

- `instanceof`가 타입을 확인하면서 변수를 묶는 패턴
- `switch`의 타입 패턴과 `case null`
- 레코드 패턴으로 구성 값을 꺼내는 일

JDK 27 언어 업데이트는 기본 타입을 패턴, `instanceof`, `switch`에 쓰는 기능을 다섯 번째 미리보기로 다시 올린다. 미리보기 기능은 기본으로 꺼져 있고, 쓰려면 컴파일과 실행에 미리보기 옵션이 필요하다. 확정 기능과 미리보기 기능의 목록은 [10-release-jvm-security.md](10-release-jvm-security.md)에 있다.

## 애너테이션

[애너테이션](https://dev.java/learn/language/annotations-exceptions/annotations/)은 코드에 붙이는 메타데이터를 다룬다. `@Override`는 재정의가 맞는지 컴파일러가 확인하게 한다. `@Deprecated`는 앞으로 쓰지 말라는 표시다. `@SuppressWarnings`는 특정 경고를 끈다. 직접 애너테이션 타입을 만들고, 유지 정책과 대상, 실행 중 읽는 방법은 같은 튜토리얼을 연다. 라이브러리와 프레임워크는 애너테이션을 설정으로 쓰는 경우가 많다. API의 `java.lang.annotation`은 그 언어 기능을 받치는 라이브러리다.

## 예외

[예외](https://dev.java/learn/language/annotations-exceptions/exceptions/)는 오류와 특별한 사건을 다루는 방법을 설명한다. 하위 항목은 예외가 무엇인지, `try`/`catch`/`finally`로 잡고 처리하는 법, 예외를 던지는 법, 검사 예외와 비검사 예외를 언제 쓰는지다.

학습자가 지킬 순서는 다음과 같다.

- 복구할 수 있는 실패는 호출한 쪽이 처리하게 알린다.
- `try` 안에서 실패한 작업을 하고, `catch`에서 그 실패를 처리한다.
- `finally` 또는 try-with-resources로 파일 같은 자원을 닫는다.
- 검사 예외는 메서드 선언의 `throws` 또는 호출한 곳의 `catch`가 필요하다.
- `RuntimeException` 계열은 선언하지 않아도 되며, 잘못된 인자나 상태처럼 프로그램 오류에 쓴다.

자원은 사용한 뒤 닫아야 한다. 현대 입출력 코드는 `Files`와 try-with-resources를 함께 쓴다. 그 사용은 [08-api-collections-io.md](08-api-collections-io.md)에 있다.
