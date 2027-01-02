# Commons Numbers

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-numbers/
- https://commons.apache.org/proper/commons-numbers/userguide/index.html
- https://commons.apache.org/proper/commons-numbers/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Numbers](https://commons.apache.org/proper/commons-numbers/)는 숫자 타입과 유틸리티를 제공한다. 홈이 드는 기능은 각도, 배열, 조합, 복소수, 핵심 산술, 체, 분수, 감마 함수, 소수, 사원수, 근 찾기다. Commons 홈의 한 줄 설명은 복소수, 사원수, 분수 같은 숫자 타입과 배열, 조합 유틸리티다.

사용자 가이드는 코드가 Commons Math에서 유지보수를 위해 분리되었고, 그 뒤 여러 개선이 있었다고 한다. 확인 시점 릴리스는 1.3이다.

라이브러리는 다음 모듈로 나뉜다.

- `commons-numbers-angle`
- `commons-numbers-arrays`
- `commons-numbers-combinatorics`
- `commons-numbers-complex`
- `commons-numbers-core`
- `commons-numbers-field`
- `commons-numbers-fraction`
- `commons-numbers-gamma`
- `commons-numbers-primes`
- `commons-numbers-quaternion`
- `commons-numbers-rootfinder`

`commons-numbers-bom`은 모듈 의존성 관리를 위한 Bill of Materials다. 예제 모듈은 소스 배포에 들어 있고, 공개 API가 아니며 하위 호환을 보장하지 않는다.

## Maven

모듈 버전을 맞출 때는 BOM을 쓴다. Commons 홈 Central 링크는 `org.apache.commons:commons-numbers-bom:1.3`이다. 실제 코드는 필요한 모듈 artifact를 추가로 넣는다. 예를 들어 각도 모듈은 `commons-numbers-angle`이다. dependency-info 페이지의 첫 좌표는 parent `commons-numbers-parent:1.3`이었다.

## 각도

각도 모듈의 `Angle`은 흔한 단위 사이로 각도를 바꾼다. 도, 라디안, 회전을 나타내는 하위 클래스가 있다.

```java
Angle.Deg a = Angle.Turn.of(0.5).toDeg();
Angle.Rad b = a.toRad();
Angle.Turn c = b.toTurn();
// c.getAsDouble() == 0.5
```

## 배열

`SortInPlace`는 한 배열의 순서로 여러 배열을 함께 정렬한다.

```java
double[] x = {3, 1, 2};
double[] y = {1, 2, 3};
double[] z = {0, 5, 7};
SortInPlace.ASCENDING.apply(x, y, z);
// x == [1, 2, 3]
// y == [2, 3, 1]
// z == [5, 7, 0]
```

`Selection`은 지정한 인덱스가 전체 정렬과 같은 값이 되도록 부분 정렬한다. 여러 인덱스는 한 번에 넘긴다.

```java
int[] data = {0, 1, 2, 1, 2, 5, 2, 3, 3, 6, 7, 7, 7, 7};
Selection.select(data, 4);
Selection.select(data, new int[] {4, 8});
```

## 조합

이항 계수와 팩토리얼은 `long`, `double`, 자연로그로 계산할 수 있다. `long`으로 표현하지 못하면 `ArithmeticException`이 나고, `double`이면 무한대가 될 수 있다.

```java
long bc1 = BinomialCoefficient.value(63, 33);
long f1 = Factorial.value(15);
Combinations.of(4, 2).iterator().forEachRemaining(c -> System.out.println(Arrays.toString(c)));
```

## 복소수와 분수

`Complex`는 데카르트 좌표로 만드는 불변 객체다.

```java
Complex c1 = Complex.ofCartesian(3, 4);
Complex c2 = Complex.ofCartesian(5, 6);
Complex c3 = c1.multiply(c2).sqrt();
double magnitude = c3.abs();
```

`Fraction`은 분자와 분모가 `int`인 유리수다.

```java
Fraction f = Fraction.of(3, 4);
Fraction a = Fraction.from(0.6152, 0.02, 100);
```

감마, 소수, 사원수, 근 찾기의 예는 [사용자 가이드](https://commons.apache.org/proper/commons-numbers/userguide/index.html)의 각 절에 있다.
