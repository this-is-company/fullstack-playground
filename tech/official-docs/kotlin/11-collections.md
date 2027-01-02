# 컬렉션

확인일: 2027-01-02

공식 출처:

- https://kotlinlang.org/docs/collections-overview.html
- https://kotlinlang.org/docs/collection-types.html
- https://kotlinlang.org/docs/constructing-collections.html
- https://kotlinlang.org/docs/iterators.html
- https://kotlinlang.org/docs/collection-write.html
- https://kotlinlang.org/docs/collection-operations.html
- https://kotlinlang.org/docs/collection-filtering.html
- https://kotlinlang.org/docs/collection-ordering.html
- https://kotlinlang.org/docs/collection-transformations.html
- https://kotlinlang.org/docs/collection-grouping.html
- https://kotlinlang.org/docs/collection-aggregate.html
- https://kotlinlang.org/docs/collection-combine.html
- https://kotlinlang.org/docs/collection-elements.html
- https://kotlinlang.org/docs/collection-parts.html
- https://kotlinlang.org/docs/list-operations.html
- https://kotlinlang.org/docs/map-operations.html
- https://kotlinlang.org/docs/sequences.html
- https://kotlinlang.org/docs/ranges.html
- https://kotlinlang.org/docs/kotlin-tour-collections.html

## 개요

[Collections overview](https://kotlinlang.org/docs/collections-overview.html), 수정 표시 03 November 2026에서 컬렉션은 함께 다루는 항목의 묶음이다. API는 제네릭이라 기본 타입과 사용자 타입에 같은 함수를 쓴다. 인터페이스는 `kotlin.collections`에 있다.

세 가지 주요 타입은 다음과 같다.

- List: 순서가 있고, 인덱스로 접근하며, 중복을 허용한다.
- Set: 유일한 원소의 모음이다. 반복 순서를 보장하지 않는다. 구현에 따라 삽입 순서나 정렬을 지킬 수 있다.
- Map: 키-값 쌍이다. 키는 유일하고 값 하나에 대응한다. Map은 `Collection`을 상속하지 않는다.

`ArrayDeque`는 양쪽 끝에서 넣고 빼는 큐이며, 큐나 스택으로 쓸 수 있다. 배열은 컬렉션 타입이 아니다.

각 주요 타입에는 읽기 전용 인터페이스 `List`와 변경 가능 인터페이스 `MutableList`가 있다. 호출자가 바꿀 필요가 없으면 읽기 전용 인터페이스를 권한다. 읽기 전용은 그 인터페이스로는 바꾸지 못하게 할 뿐, 생성 뒤 원소를 바꿀 수 없는 불변 컬렉션과는 다르다. 불변·영속 구현은 `kotlinx-collections-immutable`을 본다.

`Collection<T>`는 `List`와 `Set`의 공통 상위이고, `Iterable`을 상속한다. 여러 컬렉션에 공통인 연산의 매개변수 타입으로 쓴다.

## 만들기, 반복, 변경

[Collection types](https://kotlinlang.org/docs/collection-types.html)와 [Create collections](https://kotlinlang.org/docs/constructing-collections.html), 둘 다 수정 표시 03 November 2026에서 `listOf()`, `setOf()`, `mapOf()`는 읽기 전용 컬렉션을, `mutableListOf()`, `mutableSetOf()`, `mutableMapOf()`는 변경 가능 컬렉션을 만든다. 빈 컬렉션은 `emptyList()` 등을 쓴다. `buildList { add(...) }`처럼 빌더로 만들 수도 있다. 다른 컬렉션에서 복사하려면 `toList()`, `toMutableList()`를 쓴다.

[Iterate collections](https://kotlinlang.org/docs/iterators.html), 수정 표시 03 November 2026에서 `for`는 `Iterator`를 쓴다. `iterator()`, `listIterator()`, `MutableIterator`로 직접 돌 수도 있다. List는 인덱스로도 돈다.

[Change collections](https://kotlinlang.org/docs/collection-write.html), 수정 표시 03 November 2026에서 변경 가능 컬렉션은 `add`, `remove`, `addAll`, `clear` 등을 제공한다. `plusAssign`/`+=`와 `minusAssign`/`-=`도 쓸 수 있다. 읽기 전용 변수에 담긴 변경 가능 컬렉션은 내용은 바꿀 수 있고, 변수 자체는 다른 컬렉션으로 바꿀 수 없다.

## 연산

[Collection operations overview](https://kotlinlang.org/docs/collection-operations.html), 수정 표시 03 November 2026은 연산을 확장 함수로 제공한다. 원본을 바꾸지 않고 결과를 돌려주는 연산과, 대상을 바꾸는 연산이 있다. 결과를 다른 컬렉션에 쓰려면 이름 끝이 `To`인 함수를 본다.

- 필터: [Filter collections](https://kotlinlang.org/docs/collection-filtering.html). `filter`, `filterNot`, `filterIndexed`, `filterIsInstance`, `filterNotNull`, `partition`
- 정렬: [Order collections](https://kotlinlang.org/docs/collection-ordering.html), 수정 표시 24 November 2026. `sorted`, `sortedDescending`, `sortedBy`, `sortedWith`, `reversed`, `shuffled`. 자연 순서는 `Comparable`을 따른다
- 변환: [Transform collections](https://kotlinlang.org/docs/collection-transformations.html). `map`, `mapIndexed`, `mapNotNull`, `flatMap`, `associate`, `associateBy`, `zip`, `unzip`
- 그룹: [Group collections](https://kotlinlang.org/docs/collection-grouping.html). `groupBy`, `groupingBy`와 `eachCount`
- 집계: [Aggregate collections](https://kotlinlang.org/docs/collection-aggregate.html). `minOrNull`, `maxOrNull`, `average`, `sum`, `count`, `reduce`, `fold`, `sumOf`
- 결합: [Combine collections](https://kotlinlang.org/docs/collection-combine.html), 수정 표시 03 November 2026. `zip`, `union`, `intersect`, `subtract`, `plus`/`minus`

원소 하나를 꺼내는 연산은 [Retrieve single elements](https://kotlinlang.org/docs/collection-elements.html)에 있다. `first`, `last`, `single`, `elementAt`, `random`, 그리고 없으면 null을 주는 `firstOrNull` 형태가 있다. 조건으로 찾을 때는 `find`, `first { }`, `last { }`를 쓴다.

일부만 꺼내는 연산은 [Retrieve collection parts](https://kotlinlang.org/docs/collection-parts.html)에 있다. `slice`, `take`, `drop`, `takeLast`, `chunked`, `windowed`가 있다.

List 전용 연산은 [List-specific operations](https://kotlinlang.org/docs/list-operations.html), 수정 표시 03 November 2026에 있다. 인덱스 검색 `indexOf`, `binarySearch`, 구간 보기, 변경 가능 리스트의 `sort`, `fill`, `shuffle`이 있다. Map 전용 연산은 [Map-specific operations](https://kotlinlang.org/docs/map-operations.html), 수정 표시 24 November 2026에 있다. 키와 값 읽기, `getOrElse`, `getOrDefault`, 필터, `plus`/`minus`, 변경 가능 맵의 `put`, `remove`가 있다.

투어의 List/Set/Map 사용은 [02-kotlin-tour.md](02-kotlin-tour.md)에 적었다.

## 시퀀스

[Sequences](https://kotlinlang.org/docs/sequences.html), 수정 표시 03 November 2026에서 `Sequence`는 컬렉션과 같은 연산을 쓰지만 지연 계산한다. 중간 연산은 결과를 바로 만들지 않고, `toList()`, `forEach` 같은 최종 연산에서 계산한다. 원소가 많고 중간 연산을 여러 번 이을 때 중간 컬렉션을 만들지 않으려는 경우에 쓴다. 작은 컬렉션에서는 컬렉션 연산이 더 단순한 경우가 많다.

시퀀스는 `sequenceOf()`, `asSequence()`, `generateSequence()`로 만든다. 중간 연산에는 `filter`, `map`이 있고, 최종 연산에는 `toList`, `sum`, `first`가 있다.

범위는 컬렉션 반복과 함께 [05-control-flow.md](05-control-flow.md)와 [Ranges](https://kotlinlang.org/docs/ranges.html)를 본다.

## 이 노트에서 펼치지 않은 공식 페이지

- 각 연산 페이지의 함수별 예제 전체. 위에는 공식 분류와 대표 함수만 적었다
- Set만의 별도 연산 페이지. 확인 시점에 List와 Map에는 전용 연산 페이지가 있고, Set의 합집합·교집합은 Combine collections가 다룬다
- `kotlinx-collections-immutable` API
- 표준 라이브러리 컬렉션 API 레퍼런스의 시그니처 전체
- 시퀀스와 컬렉션의 성능 비교 수치. 공식 페이지는 선택 기준을 설명한다
