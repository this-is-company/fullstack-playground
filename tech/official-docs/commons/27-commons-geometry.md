# Commons Geometry

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-geometry/
- https://commons.apache.org/proper/commons-geometry/userguide/index.html
- https://commons.apache.org/proper/commons-geometry/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Geometry](https://commons.apache.org/proper/commons-geometry/)는 기하 처리를 위한 범용 Java 라이브러리다. 목표는 수학적으로 맞고, 수치적으로 정확하고, 쓰기 쉽고, 성능이 나는 기하 타입과 유틸리티다. Commons 홈의 한 줄 설명은 공간과 좌표다.

홈이 드는 기능은 다음과 같다.

- 1, 2, 3차원 유클리드 공간
- 1, 2차원 구면 공간
- 크기가 무한한 기하 요소
- 영역의 불리언 연산. 합집합, 교집합, 차집합, xor
- STL과 OBJ 같은 흔한 기하 데이터 형식 읽기와 쓰기
- 외부 의존은 Commons Numbers 하나

확인 시점 릴리스는 1.0이다. dependency-info의 첫 좌표는 parent `commons-geometry-parent:1.0`이었다. 코드는 필요한 모듈을 넣는다. 유클리드 예는 `commons-geometry-euclidean` 쪽 클래스를 쓴다.

## 사용 예

홈은 정육면체에서 구의 근사를 빼고, 결과를 OBJ로 쓰는 짧은 API 예를 보여 준다.

```java
Precision.DoubleEquivalence precision = Precision.doubleEquivalenceOfEpsilon(1e-6);

RegionBSPTree3D tree = Parallelepiped.unitCube(precision).toTree();

Sphere sphere = Sphere.from(Vector3D.ZERO, 0.65, precision);

tree.difference(sphere.toTree(3));
```

부동소수점 비교는 `Precision`이 맡는다. `Parallelepiped.unitCube`는 단위 정육면체의 BSP 트리를 만들고, `Sphere.from`은 원점 중심의 구를 만든다. `sphere.toTree(3)`은 면 512개로 구를 근사한 트리다. `difference`는 정육면체 트리를 제자리에서 수정한다.

개념, 인터페이스, 유클리드, 구면, BSP 트리 튜토리얼은 [사용자 가이드](https://commons.apache.org/proper/commons-geometry/userguide/index.html)를 본다.
