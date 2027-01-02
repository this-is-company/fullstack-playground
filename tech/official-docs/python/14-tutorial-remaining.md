# 튜토리얼을 읽은 다음, 부동소수점

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/whatnow.html
- https://docs.python.org/3/tutorial/interactive.html
- https://docs.python.org/3/tutorial/floatingpoint.html
- https://docs.python.org/3/tutorial/appendix.html

대화형 편집, 실행 가능한 스크립트, 시작 파일, 사용자 정의 모듈은 [03-interpreter.md](03-interpreter.md)에 정리했다. 이 노트는 튜토리얼 13장과 15장을 다룬다.

## 다음에 읽을 공식 문서

튜토리얼을 읽은 뒤 같은 문서 묶음에서 볼 자료는 다음과 같다.

- Python built-ins reference: 내장 타입과 함수의 세부
- The Python standard library: 표준 라이브러리의 완전하지만 간결한 레퍼런스. 목차를 훑으면 무엇이 있는지 알 수 있다
- Installing Python modules: 다른 사용자가 만든 모듈을 설치하는 방법
- The Python Language Reference: 문법과 의미의 상세 설명. 읽기 무겁지만 언어 자체의 완전한 안내다

더 많은 자료로 튜토리얼이 드는 주소:

- https://www.python.org
- https://docs.python.org
- https://pypi.org — 사용자 모듈 색인. 예전 별칭은 Cheese Shop
- https://code.activestate.com/recipes/langs/python/ — Python Cookbook
- https://pyvideo.org
- https://scipy.org — 과학 계산

질문은 뉴스그룹 comp.lang.python 또는 python-list@python.org로 보내고, 두 곳은 서로 전달된다고 한다. 보내기 전에 FAQ를 먼저 보라고 한다. 메일링 리스트 아카이브는 https://mail.python.org/pipermail/ 이다.

## 부동소수점의 한계

부동소수점은 하드웨어에서 2진 분수로 표현된다. 대부분의 십진 분수는 2진 분수로 정확히 나타낼 수 없어서, 입력한 십진 부동소수점은 기계에 저장된 2진 근사일 뿐이다.

1/3을 십진으로 0.3, 0.33, 0.333으로 적어도 정확히 1/3이 되지 않는 것과 같다. 0.1도 2진에서는 무한히 반복된다. 오늘날 대부분의 기계는 유효 숫자 53비트의 2진 분수로 float를 근사한다. 1/10의 경우 그 분수는 `3602879701896397 / 2 ** 55`이고, 참값 1/10과 가깝지만 같지는 않다.

Python은 저장된 2진 근사의 십진 값을 짧게 보여 준다. `0.1`의 정확한 저장 값을 다 쓰면 `0.1000000000000000055511151231257827021181583404541015625`가 된다. 여러 십진 수가 같은 2진 근사를 공유할 수 있고, Python 3.1부터는 그중 가장 짧은 표현을 고른다. 이것은 Python의 버그가 아니고, 하드웨어 부동소수점을 쓰는 다른 언어에서도 같다.

표시를 보기 좋게 하려면 형식으로 유효 자릿수를 제한한다. 그것은 표시를 반올림한 것이고, 저장된 값 자체는 그대로다.

```python
>>> 0.1 + 0.1 + 0.1 == 0.3
False
>>> round(0.1, 1) + round(0.1, 1) + round(0.1, 1) == round(0.3, 1)
False
>>> import math
>>> math.isclose(0.1 + 0.1 + 0.1, 0.3)
True
```

대부분의 연산에서 오차는 연산당 `2**53`분의 1 수준이다. 일상적인 사용에서는 최종 결과를 기대한 자릿수로 반올림하면 기대한 값이 보이는 경우가 많다. 정확한 십진이 필요하면 `decimal`, 유리수 연산이 필요하면 `fractions`를 쓴다. 부동소수점을 많이 쓰면 NumPy와 SciPy를 보라고 한다.

정확한 저장 값을 알고 싶을 때:

- `float.as_integer_ratio()`: 분수로 표현. 원래 값을 손실 없이 되돌릴 수 있다
- `float.hex()`와 `float.fromhex()`: 16진 표현. 다른 Python 버전이나 C99·Java와 값을 주고받을 때 쓴다
- `sum()`: 중간 합에 확장 정밀도를 써서 누적 오차를 줄인다. `sum([0.1] * 10) == 1.0`은 참이지만 `0.1`을 열 번 더한 비교는 거짓이다
- `math.fsum()`: 잃은 자릿수를 추적해 마지막에 한 번만 반올림한다. `sum()`보다 느리지만, 큰 값들이 서로 상쇄되어 합이 0에 가까울 때 더 정확할 수 있다

## 표현 오차

표현 오차는 대부분의 십진 분수를 2진 분수로 정확히 나타낼 수 없다는 뜻이다. 2000년 이후 거의 모든 기계는 IEEE 754 2진 부동소수점을 쓰고, Python float는 거의 모든 플랫폼에서 IEEE 754 binary64에 대응한다. binary64는 정밀도 53비트다.

1/10에 가장 가까운 `J / 2**N`에서 J가 정확히 53비트가 되는 N은 56이다. `divmod(2**56, 10)`의 나머지가 10의 절반보다 커서 올림하면, 최선의 근사는 `7205759403792794 / 2 ** 56`이고, 약분하면 `3602879701896397 / 2 ** 55`다. 올림했으므로 1/10보다 조금 크다. 내림해도 1/10보다 조금 작을 뿐, 정확히 1/10은 될 수 없다.

```python
>>> 0.1 * 2 ** 55
3602879701896397.0
>>> from fractions import Fraction
>>> from decimal import Decimal
>>> Fraction.from_float(0.1)
Fraction(3602879701896397, 36028797018963968)
>>> (0.1).as_integer_ratio()
(3602879701896397, 36028797018963968)
>>> Decimal.from_float(0.1)
Decimal('0.1000000000000000055511151231257827021181583404541015625')
```

## 펼치지 않은 범위

튜토리얼이 연결하는 “Examples of Floating Point Problems”와 “The Perils of Floating Point”는 외부 설명 자료라서 이 노트에서 본문을 옮기지 않았다. FAQ 전문도 펼치지 않았다.
