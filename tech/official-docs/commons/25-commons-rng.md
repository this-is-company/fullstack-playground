# Commons RNG

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-rng/
- https://commons.apache.org/proper/commons-rng/userguide/rng.html
- https://commons.apache.org/proper/commons-rng/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons RNG](https://commons.apache.org/proper/commons-rng/)는 의사 난수 생성기 구현을 제공한다. `java.util.Random`과 `java.util.SplittableRandom`보다 빠르거나, 품질이 높거나, 주기가 긴 생성기를 목표로 한다.

Commons RNG는 결정적 수열을 만드는 순수 Java 난수 생성기의 저장소다. 현재 설계는 암호학적으로 안전한 난수에 보통 필요한 기능을 두지 않았다고 홈이 밝힌다. 보안용 난수가 필요하면 이 라이브러리의 범위를 먼저 확인한다.

확인 시점 릴리스는 1.7이다. 라이브러리는 모듈로 나뉘고, Commons 홈 Central 링크는 `commons-rng-bom` 1.7이다.

## Maven

BOM으로 모듈 버전을 맞춘 뒤, 사용할 모듈을 넣는다. 홈의 짧은 예는 `org.apache.commons.rng.simple.RandomSource`와 `org.apache.commons.rng.UniformRandomProvider`를 쓴다. dependency-info의 첫 좌표는 parent `commons-rng-parent:1.7`이었다.

## 사용 예

홈이 보여 주는 간단한 사용:

```java
import org.apache.commons.rng.UniformRandomProvider;
import org.apache.commons.rng.simple.RandomSource;

// 팩토리 메서드로 생성기를 만든다.
UniformRandomProvider rng = RandomSource.XO_RO_SHI_RO_128_PP.create();

// 0과 1 사이의 부동소수점 값을 만든다.
double random = rng.nextDouble();
```

더 많은 예와 고급 사용은 [사용자 가이드](https://commons.apache.org/proper/commons-rng/userguide/rng.html)에 있다. 가이드는 사용 개요, 성능, 품질을 다룬다.
