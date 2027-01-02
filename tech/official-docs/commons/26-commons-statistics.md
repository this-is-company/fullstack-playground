# Commons Statistics

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-statistics/
- https://commons.apache.org/proper/commons-statistics/userguide/index.html
- https://commons.apache.org/proper/commons-statistics/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Statistics](https://commons.apache.org/proper/commons-statistics/)는 통계 애플리케이션용 유틸리티를 제공한다. Commons 홈의 components 페이지는 설명을 "Statistics"로만 적고, 컴포넌트 홈이 기술 통계, 분포, 추론, 순위를 다룬다. 확인 시점 릴리스는 1.3이다. 사용자 가이드는 overview, 모듈 예, descriptive, distributions, inference, ranking으로 나뉜다.

## Maven

Commons 홈 Central 링크는 `org.apache.commons:commons-statistics-bom:1.3`이다. 코드는 필요한 모듈을 넣는다. dependency-info의 첫 좌표는 parent `commons-statistics-parent:1.3`이었다.

## 홈의 사용 예

기술 통계는 배열이나 Java Stream으로 계산한다.

```java
int[] values = {1, 1, 2, 3, 5, 8, 13, 21};
double v = IntVariance.of(values).getAsDouble(); // 49.929

IntStatistics.Builder builder = IntStatistics.builder(
    Statistic.MIN, Statistic.MAX, Statistic.MEAN);
IntStatistics stats =
    Stream.of("one", "two", "three", "four")
        .parallel()
        .mapToInt(String::length)
        .collect(builder::build, IntConsumer::accept, IntStatistics::combine);

stats.getAsInt(Statistic.MIN); // 3
stats.getAsInt(Statistic.MAX); // 5
stats.getAsDouble(Statistic.MEAN); // 15.0 / 4
```

연속 분포와 이산 분포 예:

```java
TDistribution t = TDistribution.of(29);
double lowerTail = t.cumulativeProbability(-2.656); // P(T(29) <= -2.656)
double upperTail = t.survivalProbability(2.75); // P(T(29) > 2.75)

PoissonDistribution p = PoissonDistribution.of(4.56);
int x = p.inverseCumulativeProbability(0.99);
```

가설 검정 예:

```java
double[] math = {53, 69, 65, 65, 67, 79, 86, 65, 62, 69}; // 평균 68.0
double[] science = {75, 65, 68, 63, 55, 65, 73, 45, 51, 52}; // 평균 61.2

SignificanceResult result = TTest.withDefaults()
    .with(AlternativeHypothesis.GREATER_THAN)
    .pairedTest(math, science);
result.getPValue(); // 0.05764
result.reject(0.05); // false
```

더 많은 예는 [사용자 가이드](https://commons.apache.org/proper/commons-statistics/userguide/index.html)를 본다.
