# Commons Numbers

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-numbers/
- https://commons.apache.org/proper/commons-numbers/userguide/index.html
- https://commons.apache.org/proper/commons-numbers/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Numbers](https://commons.apache.org/proper/commons-numbers/)는 숫자 타입과 유틸리티를 제공한다. 홈이 드는 기능은 각도, 배열, 조합, 복소수, 핵심 산술, 체, 분수, 감마 함수, 소수, 사원수, 근 찾기다. Commons 홈의 한 줄 설명은 복소수, 사원수, 분수 같은 숫자 타입과 배열, 조합 유틸리티다.

사용자 가이드는 코드가 Commons Math에서 유지보수를 위해 분리되었고, 그 뒤 여러 개선이 있었다고 한다. 확인 시점 릴리스는 1.3이다.

## 모듈

| 모듈 | 설명 |
| --- | --- |
| `commons-numbers-angle` | 각도 |
| `commons-numbers-arrays` | 배열 유틸리티 |
| `commons-numbers-combinatorics` | 팩토리얼, 이항 계수 |
| `commons-numbers-complex` | 복소수 |
| `commons-numbers-core` | 기본 유틸리티 |
| `commons-numbers-field` | 체 |
| `commons-numbers-fraction` | 유리수와 연분수 |
| `commons-numbers-gamma` | 감마 함수 |
| `commons-numbers-primes` | 소수 |
| `commons-numbers-quaternion` | 사원수 |
| `commons-numbers-rootfinder` | 함수의 영점 |

`commons-numbers-bom`은 모듈 의존성 관리를 위한 Bill of Materials다. 예제 모듈은 소스 배포에 들어 있고, 공개 API가 아니며 하위 호환을 보장하지 않는다.

## Maven

모듈 버전을 맞출 때는 BOM을 쓴다. Commons 홈 Central 링크는 `org.apache.commons:commons-numbers-bom:1.3`이다. 실제 코드는 필요한 모듈 artifact를 추가로 넣는다. 예를 들어 각도 모듈은 `commons-numbers-angle`이다. dependency-info 페이지의 첫 좌표는 parent `commons-numbers-parent:1.3`이었다.

## 사용 예

각도 모듈의 `Angle`은 흔한 단위 사이로 각도를 바꾼다. 도, 라디안, 회전을 나타내는 하위 클래스가 있다.

```java
Angle.Deg a = Angle.Turn.of(0.5).toDeg();
Angle.Rad b = a.toRad();
Angle.Turn c = b.toTurn();
// c.getAsDouble() == 0.5
```

배열, 조합, 복소수, 분수, 감마, 소수, 사원수, 근 찾기의 예는 [사용자 가이드](https://commons.apache.org/proper/commons-numbers/userguide/index.html)의 각 절에 있다.
