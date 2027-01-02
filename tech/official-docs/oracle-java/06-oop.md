# 객체 지향: 클래스, 상속, 인터페이스, 레코드

확인일: 2027-01-02

공식 출처:

- https://dev.java/learn/language/oop/
- https://dev.java/learn/language/oop/classes/
- https://dev.java/learn/language/oop/classes-objects/
- https://dev.java/learn/language/oop/inheritance/
- https://dev.java/learn/language/oop/interfaces/
- https://dev.java/learn/language/oop/packages/
- https://dev.java/learn/language/oop/records/

[객체 지향](https://dev.java/learn/language/oop/)의 학습 항목은 클래스와 객체, 상속, 인터페이스, 패키지, 레코드다. 이 노트는 그 입구와 각 페이지가 다루는 범위를 정리한다. 예제 전체는 각 튜토리얼을 연다.

## 클래스와 객체

[클래스 입구](https://dev.java/learn/language/oop/classes/)와 [클래스와 객체](https://dev.java/learn/language/oop/classes-objects/)는 상태를 필드에 두고 동작을 메서드로 두는 타입을 다룬다. 목차에 있는 항목은 다음과 같다.

- 기본 타입 변수 만들기와 초기화
- 메서드 정의
- 생성자로 초기 상태를 받기
- 메서드와 생성자 호출, 값 전달
- 객체 만들기와 사용
- 점 연산자, `this`, 접근 제어
- 중첩 클래스
- 열거형
- 중첩 클래스, 지역 클래스, 익명 클래스, 람다를 언제 쓰는지

클래스는 객체를 만드는 설계이고, 객체는 그 설계로 만든 실제 값이다. 필드는 상태를, 메서드는 그 상태를 다루는 동작을 담는다. 생성자는 `new`로 객체를 만들 때 초기값을 받는다. 접근 제어는 다른 코드가 필드와 메서드를 볼 수 있는 범위를 정한다.

## 상속

[상속](https://dev.java/learn/language/oop/inheritance/)은 기존 클래스의 필드와 메서드를 이어받아 새 클래스를 만드는 방법을 다룬다. 학습자가 확인할 것은 상위 타입으로 하위 객체를 다루는 일, 메서드 재정의, 상위 생성자 호출, `final`로 상속이나 재정의를 막는 일이다. 재정의 규칙은 애너테이션 튜토리얼에서도 `@Override`와 함께 다시 나온다.

JDK 25에서 확정된 유연한 생성자 본문은 `super(...)` 앞에 문장을 둘 수 있게 한다. 현재 언어 변경 목록은 [언어 업데이트](https://docs.oracle.com/en/java/javase/27/language/java-language-changes-release.html)에서 본다.

## 인터페이스

[인터페이스](https://dev.java/learn/language/oop/interfaces/)는 구현이 지켜야 할 연산을 타입으로 선언하는 방법을 다룬다. 클래스는 여러 인터페이스를 구현할 수 있다. 디폴트 메서드와 정적 메서드, 인터페이스를 타입으로 쓰는 방법은 해당 튜토리얼을 연다. 컬렉션 API의 `List`, `Set`, `Map`도 인터페이스이고, 실제 저장 방식은 `ArrayList`, `HashSet`, `HashMap` 같은 구현이 맡는다.

## 패키지

[패키지](https://dev.java/learn/language/oop/packages/)는 관련 타입을 이름 공간으로 묶는 방법을 다룬다. 소스의 `package` 선언, `import`, 디렉터리와 패키지 이름의 대응이 여기에 있다. 이름이 있는 패키지의 타입은 보통 패키지 경로와 같은 디렉터리의 파일에 둔다. 여러 파일 소스 실행도 이 디렉터리 규칙을 전제로 한다고 [소스 실행 안내](https://dev.java/learn/first-steps/first-java-code/launch-simple-source-code-programs/)가 적는다.

JDK API의 가장 바깥 묶음은 패키지 위의 모듈이다. 모듈은 [09-concurrency-modules.md](09-concurrency-modules.md)에 있다.

## 레코드

[레코드](https://dev.java/learn/language/oop/records/)는 불변 데이터를 짧게 모델링하는 방법을 다룬다. 튜토리얼은 먼저 `final` 클래스, `final` 필드, 생성자로 불변 클래스를 만드는 예를 보여 준다. 그다음 접근자, `toString`, `equals`, `hashCode`를 손으로 쓰거나 IDE가 만들게 되고, 직렬화까지 고려하면 점 두 개를 담는 타입이 길어진다고 설명한다.

레코드는 상태만 선언하면 나머지를 컴파일러가 만든다. Java SE 14부터 쓸 수 있다고 하며, 한 줄 선언이 두 `int` 필드를 가진 불변 타입과 접근자, 동등성, 문자열 표현을 만든다고 설명한다. 레코드에 검증을 넣거나 추가 메서드를 두는 방법은 같은 튜토리얼의 나머지를 연다.

```java
record Point(int x, int y) {}
```

레코드 패턴은 패턴 매칭 튜토리얼에서 이어서 본다.

## 이어서 읽을 것

제네릭, 람다, 패턴 매칭, 예외는 [07-generics-lambdas-patterns.md](07-generics-lambdas-patterns.md)에 있다. 클래스 파일을 실행하는 규칙은 [JVM 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/jvms/index.html)가 다룬다.
