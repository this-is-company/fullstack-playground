# Commons RNG

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-rng/
- https://commons.apache.org/proper/commons-rng/userguide/rng.html
- https://commons.apache.org/proper/commons-rng/commons-rng-simple/
- https://commons.apache.org/proper/commons-rng/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons RNG](https://commons.apache.org/proper/commons-rng/)는 의사 난수 생성기 구현을 제공한다. `java.util.Random`과 `java.util.SplittableRandom`보다 빠르거나, 품질이 높거나, 주기가 긴 생성기를 목표로 한다.

Commons RNG는 결정적 수열을 만드는 순수 Java 난수 생성기의 저장소다. 현재 설계는 암호학적으로 안전한 난수에 보통 필요한 기능을 두지 않았다고 홈이 밝힌다. 보안용 난수가 필요하면 이 라이브러리의 범위를 먼저 확인한다.

확인 시점 릴리스는 1.7이다. 라이브러리는 모듈로 나뉘고, Commons 홈 Central 링크는 `commons-rng-bom` 1.7이다. JDK 1.8 이상이 필요하고, 런타임 의존은 없다고 사용자 가이드가 적는다.

## Maven

BOM으로 모듈 버전을 맞춘 뒤, 사용할 모듈을 넣는다. 홈의 짧은 예는 `org.apache.commons.rng.simple.RandomSource`와 `org.apache.commons.rng.UniformRandomProvider`를 쓴다. dependency-info의 첫 좌표는 parent `commons-rng-parent:1.7`이었다. simple 모듈의 dependency-info는 artifact `commons-rng-simple`을 보여 준다.

## 생성기 만들기

사용자 가이드는 `RandomSource` enum의 팩토리로 생성기를 만든다고 한다. 시드를 넘기지 않으면 무작위 시드가 쓰인다.

```java
import org.apache.commons.rng.UniformRandomProvider;
import org.apache.commons.rng.simple.RandomSource;

UniformRandomProvider rng = RandomSource.XO_RO_SHI_RO_128_PP.create();
```

재현 가능한 수열이 필요하면 시드를 넘긴다.

```java
UniformRandomProvider rng = RandomSource.SPLIT_MIX_64.create(5776);
```

생성기마다 native seed 타입이 있다. 릴리스가 바뀌어도 같은 수열이 필요하면 native seed를 쓰라고 가이드가 적는다. `create`가 돌려주는 객체는 `Serializable`이 아니다. 상태를 저장하려면 `RestorableUniformRandomProvider`의 `saveState`와 `restoreState`를 쓴다.

## 값 꺼내기

```java
boolean isOn = rng.nextBoolean();
int n = rng.nextInt();
int m = rng.nextInt(max);
int l = rng.nextInt(min, max);
double x = rng.nextDouble();
```

바이트 배열과 스트림도 있다.

```java
byte[] a = new byte[47];
rng.nextBytes(a);
int[] rolls = rng.ints(1000, 1, 7).toArray();
```

인터페이스 기본 스트림은 `next` 메서드를 반복 호출하므로 비용이 있을 수 있다고 가이드가 적는다. 효율적인 스트림은 sampling 모듈의 sampler를 본다.

상태를 저장하고 되돌리는 예:

```java
RestorableUniformRandomProvider rng = RandomSource.XO_RO_SHI_RO_128_PP.create();
RandomProviderState state = rng.saveState();
double x = rng.nextDouble();
rng.restoreState(state);
double y = rng.nextDouble(); // x == y
```

## simple 모듈의 주사위 예

[simple 모듈 페이지](https://commons.apache.org/proper/commons-rng/commons-rng-simple/)의 예:

```java
public class Dice {
    private final UniformRandomProvider rng = RandomSource.XO_RO_SHI_RO_128_PP.create();

    public int roll() {
        return 1 + rng.nextInt(6);
    }
}
```

성능과 품질 표, 예제 모듈 빌드는 [사용자 가이드](https://commons.apache.org/proper/commons-rng/userguide/rng.html)의 나머지 절을 본다.
