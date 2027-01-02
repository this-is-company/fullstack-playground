# 타입

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/types-overview.html
- https://kotlinlang.org/docs/kotlin-tour-basic-types.html
- https://kotlinlang.org/docs/numbers.html
- https://kotlinlang.org/docs/unsigned-integer-types.html
- https://kotlinlang.org/docs/booleans.html
- https://kotlinlang.org/docs/characters.html
- https://kotlinlang.org/docs/strings.html
- https://kotlinlang.org/docs/arrays.html
- https://kotlinlang.org/docs/typecasts.html
- https://kotlinlang.org/docs/type-aliases.html

[Types overview](https://kotlinlang.org/docs/types-overview.html), 수정 표시 01 October 2026은 Kotlin 타입이 기본 타입과 사용자 정의 타입으로 나뉜다고 안내하고, 각 타입 문서로 연결한다.

## 숫자

[Numbers](https://kotlinlang.org/docs/numbers.html), 수정 표시 17 November 2026은 정수 `Byte`, `Short`, `Int`, `Long`과 부동소수점 `Float`, `Double`을 다룬다. 고르는 기준은 다음과 같다.

- 정수는 보통 `Int`
- `Int` 범위를 넘는 정수는 `Long`
- 소수는 `Double`
- 낮은 정밀도가 괜찮거나 필요하면 `Float`
- API나 데이터 형식이 요구하면 `Byte`, `Short`

정수 범위는 문서의 표를 따른다. `Byte`는 8비트 `-128`..`127`, `Short`는 16비트, `Int`는 32비트, `Long`은 64비트다. 긴 숫자 리터럴에는 밑줄을 넣을 수 있다. `Long`은 `L`, `Float`는 `f` 접미사를 쓴다. 16진수는 `0x`, 2진수는 `0b`로 적는다.

나눗셈에서 두 피연산자가 정수이면 결과도 정수다. 실수 결과를 얻으려면 한쪽을 부동소수점으로 만든다. 비트 연산은 `shl`, `shr`, `ushr`, `and`, `or`, `xor`, `inv` 중위 함수로 한다.

[Unsigned integer types](https://kotlinlang.org/docs/unsigned-integer-types.html), 수정 표시 12 August 2026은 `UByte`, `UShort`, `UInt`, `ULong`과 배열 `UByteArray` 등을 다룬다. 리터럴은 `100u`, `100uL`처럼 적는다. 부호 없는 정수 타입과 `UIntRange` 같은 범위는 안정이다. 부호 없는 배열과 그 연산은 Beta이며, 쓰려면 `@ExperimentalUnsignedTypes`로 opt-in한다. Numbers 페이지의 팁은 확인 시점에도 부호 없는 정수를 Beta로 적고 있어, 두 페이지의 안정성 표기가 다르다. 배열을 쓸 때는 Unsigned 페이지의 Beta 경고를 따른다.

## Boolean과 Char

[Booleans](https://kotlinlang.org/docs/booleans.html), 수정 표시 24 November 2026의 값은 `true`와 `false`다. `||`, `&&`, `!`는 단락 평가를 한다. `||`는 왼쪽이 참이면 오른쪽을 계산하지 않고, `&&`는 왼쪽이 거짓이면 오른쪽을 계산하지 않는다.

[Characters](https://kotlinlang.org/docs/characters.html), 수정 표시 17 November 2026의 `Char`는 작은따옴표로 적는다. `'1'`, `'\n'`, `'\uFF00'`처럼 이스케이프와 유니코드를 쓸 수 있다. 문자를 숫자로 바꾸려면 명시적 변환을 쓴다. `Char`는 숫자처럼 바로 산술하지 않는다.

## 문자열

[Strings](https://kotlinlang.org/docs/strings.html), 수정 표시 17 November 2026에서 `String`은 불변이다. 인덱스로 문자를 읽고, `for`로 문자를 돌 수 있다. 문자열을 이어 붙이면 새 문자열이 생긴다.

문자열 템플릿은 `$`로 시작한다. 단순 이름은 `$name`, 식은 `${name.length}`다. 원시 문자열은 삼중 따옴표 `"""`로 적고, 줄바꿈을 그대로 담는다. `trimMargin()`으로 공통 들여쓰기를 걷어낼 수 있다.

자주 쓰는 연산에는 `length`, `plus`/`+`, 비교, `substring`, `replace`, `split`, `lowercase`, `uppercase`가 있다. 문자열과 숫자를 이을 때는 템플릿이 읽기 쉽다.

## 배열

[Arrays](https://kotlinlang.org/docs/arrays.html), 수정 표시 17 November 2026에서 배열은 고정 크기이고, 인덱스로 접근한다. `arrayOf()`, `arrayOfNulls()`, 생성자 `Array(size) { index -> ... }`로 만든다. 원시 타입 배열은 `intArrayOf()`, `IntArray`처럼 따로 있다. 박싱을 피하려고 원시 배열을 쓴다.

배열은 컬렉션 타입이 아니다. 크기가 고정이고 원시 타입을 담을 때 배열을 고르고, 그 밖의 일반적인 묶음에는 컬렉션을 고르라고 문서가 안내한다. 배열과 컬렉션 사이 변환은 `toList()`, `toTypedArray()` 등을 쓴다.

## 타입 검사와 캐스트

[Type checks and casts](https://kotlinlang.org/docs/typecasts.html), 수정 표시 29 September 2026에서 `is`와 `!is`는 런타임 타입을 검사한다. 검사 뒤 스마트 캐스트가 되는 경우는 지역 `val`, 읽기 전용이며 커스텀 getter가 없는 프로퍼티처럼, 검사와 사용 사이에 값이 바뀌지 않는다고 컴파일러가 확신할 때다. `var` 지역 변수는 검사와 사용 사이에 값이 바뀔 수 있으면 스마트 캐스트되지 않는다.

`as`는 명시적 캐스트다. 실패하면 예외가 난다. `as?`는 안전 캐스트이고, 실패하면 `null`을 돌려준다.

## 타입 별칭

[Type aliases](https://kotlinlang.org/docs/type-aliases.html), 수정 표시 28 July 2026은 기존 타입에 다른 이름을 붙인다. 새 타입을 만들지는 않는다.

```kotlin
typealias NodeSet = Set<Network.Node>
typealias FileTable<K> = MutableMap<K, MutableList<File>>
```

함수 타입에도 별칭을 줄 수 있다. 긴 제네릭 이름을 줄일 때 쓴다.

## 이 노트에서 펼치지 않은 공식 페이지

- Numbers의 부동소수점 비교와 비트 연산 예 전체
- Strings의 모든 표준 라이브러리 함수 목록
- Arrays의 가변 인자와 다차원 배열 세부 예 전체
- 부호 없는 정수 배열 API 전체
