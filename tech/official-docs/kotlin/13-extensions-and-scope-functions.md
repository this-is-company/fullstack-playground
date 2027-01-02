# 확장과 스코프 함수

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/extensions.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-extension-functions.html
- https://kotlinlang.org/docs/scope-functions.html
- https://kotlinlang.org/docs/kotlin-tour-intermediate-scope-functions.html
- https://kotlinlang.org/docs/this-expressions.html

## 확장

[Extensions](https://kotlinlang.org/docs/extensions.html), 수정 표시 29 September 2026에서 확장은 상속이나 Decorator 없이 클래스나 인터페이스에 기능을 더한다. 고칠 수 없는 서드파티 라이브러리에 특히 쓴다. 호출은 원래 멤버와 같이 `.`으로 한다. 확장은 클래스를 수정하지 않고, 새 멤버를 넣지도 않는다. 같은 문법으로 새 함수나 프로퍼티를 부르게 할 뿐이다.

확장은 항상 수신자 위에서 호출된다. 수신자 타입은 확장하는 타입과 같아야 한다. 표준 라이브러리의 `StringBuilder.appendLine()`이 그 예다.

직접 만들기 전에 표준 라이브러리에 이미 있는지 본다. 컬렉션의 `map`, `filter`, `reduce`, `fold`, `groupBy`, 문자열 변환 `joinToString`, null 처리 `filterNotNull`이 예다.

```kotlin
fun String.truncate(maxLength: Int): String {
    return if (this.length <= maxLength) this else take(maxLength - 3) + "..."
}
```

확장 함수 안에서 `this`는 수신자다. 확장 프로퍼티도 선언할 수 있다. 백킹 필드가 없으므로 기존 상태에 기대어 getter/setter를 적는다.

확장은 정적으로 해석된다. 수신자의 런타임 타입이 아니라 호출 식의 정적 타입으로 고른다. 멤버 함수와 확장 함수의 이름과 시그니처가 같으면 멤버가 이긴다. nullable 수신자에 대한 확장을 선언할 수 있다. `null`에서도 호출할 수 있다.

companion object에도 확장을 붙일 수 있다. 확장은 파일 최상위에 두고 import해서 쓴다. 다른 패키지의 확장은 명시적으로 가져와야 한다.

중급 투어는 수신자를 “함수가 호출되는 대상”으로 설명하고, 확장 지향 설계를 소개한다. 수정 표시는 22 December 2026이다.

## 스코프 함수

[Scope functions](https://kotlinlang.org/docs/scope-functions.html), 수정 표시 29 September 2026에서 스코프 함수는 객체에 람다를 붙여 임시 범위를 만든다. 다섯 가지는 `let`, `run`, `with`, `apply`, `also`다. 하는 일은 객체 위에서 코드 블록을 실행하는 것으로 같고, 블록 안에서 객체를 어떻게 받는지와 식 전체의 결과가 다르다.

| 함수 | 객체 참조 | 반환값 | 확장 여부 |
| --- | --- | --- | --- |
| `let` | `it` | 람다 결과 | 확장 함수 |
| `run` | `this` | 람다 결과 | 확장 함수. 수신자 없는 `run { }`도 있다 |
| `with` | `this` | 람다 결과 | 확장 함수가 아니다. `with(obj) { }` |
| `apply` | `this` | 객체 자체 | 확장 함수 |
| `also` | `it` | 객체 자체 | 확장 함수 |

문서는 선택 기준으로 다음을 든다.

- `let`: null 검사 뒤 변환. `?.let { }`
- `apply`: 객체 설정. 수신자를 반환하므로 생성 직후 초기화에 쓴다
- `also`: 객체를 바꾸지 않고 로그 같은 부가 동작
- `run`/`with`: 객체의 여러 멤버를 호출하고 결과를 계산
- `with`: 수신자를 인수로 넘기는 형태

스코프 함수를 겹쳐 쓰면 `this`와 `it`이 가리키는 대상이 헷갈리기 쉽다. 문서는 중첩을 신중히 하라고 한다. `let`과 `run`은 람다 결과를 반환하므로, 반환값을 쓰지 않으면 `also`나 `apply`가 의도에 맞을 수 있다.

중급 투어의 스코프 함수 장 수정 표시는 22 December 2026이다.

## this

[This expressions](https://kotlinlang.org/docs/this-expressions.html), 수정 표시 12 August 2026에서 `this`는 현재 수신자를 가리킨다. 클래스 멤버에서는 현재 인스턴스, 확장에서는 수신 객체, 수신자가 있는 람다에서는 그 람다의 수신자다. 바깥 수신자가 필요하면 `this@Outer`처럼 레이블을 붙인다. 보조 생성자가 같은 클래스의 다른 생성자를 부를 때도 `this(...)`를 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- 확장 페이지의 제네릭 확장, 수신자가 있는 함수 리터럴 예 전체
- 스코프 함수 페이지의 함수별 예제 전체
- 중급 투어 확장·스코프 장의 연습 문제
