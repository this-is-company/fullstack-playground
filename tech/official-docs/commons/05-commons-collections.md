# Commons Collections

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-collections/
- https://commons.apache.org/proper/commons-collections/userguide.html
- https://commons.apache.org/proper/commons-collections/dependency-info.html
- https://commons.apache.org/proper/commons-collections/apidocs/org/apache/commons/collections4/package-summary.html

## 무엇을 위한 라이브러리인가

[Commons Collections](https://commons.apache.org/proper/commons-collections/)는 Java 1.2의 Collections Framework 위에 새 인터페이스, 구현, 유틸리티를 더한다. 홈이 적는 기능은 다음과 같다.

- 같은 객체를 여러 개 담는 `Bag`
- 키로 값을, 값으로 키를 찾는 `BidiMap`
- Bloom filter. 4.5.0부터
- 맵을 간단히 순회하는 `MapIterator`
- 컬렉션에 넣을 때 각 객체를 바꾸는 transforming decorator
- 여러 컬렉션을 하나처럼 보이게 하는 composite collection
- 넣은 순서를 유지하는 ordered map과 set, LRU 기반 맵
- 키나 값을 GC가 거둘 수 있게 제어하는 reference map
- 여러 comparator와 iterator
- 배열과 enumeration을 컬렉션으로 바꾸는 adapter
- 합집합, 교집합, closure 같은 집합 연산 유틸리티

확인 시점 릴리스는 4.6.0이다. 현재 Javadoc과 함께 3.2.2, 2.1.1 문서도 사이트에 남아 있다. 패키지는 `org.apache.commons.collections4`다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-collections4</artifactId>
  <version>4.6.0</version>
</dependency>
```

## 패키지

최상위 `org.apache.commons.collections4`는 모든 패키지가 함께 쓰는 인터페이스와 유틸리티를 담는다. 관련 패키지에는 `bag`, `bidimap`, `bloomfilter`를 포함해 구현별 패키지가 있다. `ArrayStack`은 `java.util.Stack`과 같은 API를 따르는 동기화되지 않은 Stack이다.

## 사용자 가이드

가이드는 시작에 필요한 기능만 짚는다. 동기화는 표준 Java 컬렉션과 비슷하다. 대부분의 구현은 추가 동기화 없이 스레드에 안전하지 않다. 클래스 Javadoc이 스레드 안전하다고 밝히지 않으면 동기화가 필요하다고 본다. `Collections`의 `synchronizeXXX`로 감쌀 수 있다.

### 유틸리티

주요 컬렉션 인터페이스마다 유틸리티 클래스가 있다. Set과 SortedSet은 `SetUtils`가 맡는다. 가장 많은 메서드는 `CollectionUtils`와 `MapUtils`에 있다. 교집합, 세기, 순회, functor, 타입 변환이 있고, JDK의 `Collections`처럼 decorator에 접근하는 방법도 제공한다.

### 맵 순회

JDK `Map`은 EntrySet이나 KeySet으로 순회해야 했다. Commons Collections는 `MapIterator`를 제공한다.

```java
IterableMap map = new HashedMap();
MapIterator it = map.mapIterator();
while (it.hasNext()) {
    Object key = it.next();
    Object value = it.getValue();
    it.setValue(newValue);
}
```

### 순서가 있는 맵

정렬되지 않았지만 순서가 있는 맵을 위해 `OrderedMap`이 있다. 구현은 `LinkedMap`과 decorator인 `ListOrderedMap`이다. 맵 반복자를 지원하고, 앞뒤 양방향으로 순회할 수 있다.

```java
OrderedMap map = new LinkedMap();
map.put("FIVE", "5");
map.put("SIX", "6");
map.put("SEVEN", "7");
map.firstKey(); // "FIVE"
map.nextKey("FIVE"); // "SIX"
map.nextKey("SIX"); // "SEVEN"
```

### 양방향 맵

`BidiMap`은 키로 값을, 값으로 키를 찾는다.

```java
BidiMap bidi = new TreeBidiMap();
bidi.put("SIX", "6");
bidi.get("SIX"); // "6"
bidi.getKey("6"); // "SIX"
bidi.removeValue("6");
BidiMap inverse = bidi.inverseBidiMap();
```

순서가 있거나 정렬된 양방향 맵 인터페이스와 구현도 있다.

### Bag

`Bag`은 각 원소의 복사본 개수를 유지한다.

```java
Bag bag = new HashBag();
bag.add("ONE", 6); // "ONE"을 6개 넣음
bag.remove("ONE", 2); // 2개 제거
bag.getCount("ONE"); // 4
```

정렬되지 않은 Bag과 정렬된 Bag 구현이 있다.
