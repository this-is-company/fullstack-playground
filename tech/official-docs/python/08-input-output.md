# 입출력

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/inputoutput.html

프로그램 출력은 사람이 읽기 쉬운 형태로 보여 주거나, 나중에 쓰도록 파일에 쓸 수 있다.

## 출력 형식

값을 쓰는 방법으로 식 문, `print()`, 파일 객체의 `write()`가 있다. 표준 출력 파일은 `sys.stdout`이다.

형식을 더 제어하는 방법은 세 가지다.

- 포맷 문자열 리터럴: 따옴표 앞에 `f` 또는 `F`를 붙이고 `{` `}` 안에 식을 넣는다.
- `str.format()`: `{` `}`로 자리를 표시하고, 포맷할 값을 메서드에 넘긴다.
- 슬라이싱과 연결, 그리고 열 너비에 맞추는 문자열 메서드로 직접 만든다.

디버그용으로 값을 빨리 볼 때는 `repr()` 또는 `str()`로 문자열로 바꾼다. `str()`은 사람이 읽기 쉬운 표현, `repr()`은 인터프리터가 읽을 수 있는 표현을 목표로 한다. 문자열은 두 표현이 다르다. `string.Template`은 `$x` 자리표시자를 딕셔너리 값으로 바꾸는 간단한 템플릿이다. 쓰기는 쉽지만 형식 제어는 적다.

### f-string

식 뒤에 형식 지정자를 붙일 수 있다. `{math.pi:.3f}`는 소수점 셋째 자리까지 반올림한다. `:` 뒤의 정수는 최소 너비다. `'!a'`는 `ascii()`, `'!s'`는 `str()`, `'!r'`는 `repr()`를 적용한다. `=` 지정자는 식 텍스트, 등호, 평가 결과를 함께 보여 준다. 형식 지정자의 전체 문법은 Format specification mini-language에 있다.

```python
>>> import math
>>> print(f'The value of pi is approximately {math.pi:.3f}.')
The value of pi is approximately 3.142.
>>> bugs = 'roaches'
>>> print(f'Debugging {bugs=}')
Debugging bugs='roaches'
```

### str.format()

`{}` 안의 번호는 위치 인자를, 이름은 키워드 인자를 가리킨다. 위치와 키워드를 섞을 수 있다. 딕셔너리를 넘기고 `[키]`로 접근하거나, `**table`로 펼칠 수 있다. `vars()`와 함께 쓰면 지역 변수를 이름으로 넣을 수 있다.

```python
>>> print('We are the {} who say "{}!"'.format('knights', 'Ni'))
We are the knights who say "Ni!"
>>> print('{0} and {1}'.format('spam', 'eggs'))
spam and eggs
```

정수와 제곱, 세제곱을 열로 맞추는 예는 `'{0:2d} {1:3d} {2:4d}'.format(x, x*x, x*x*x)`를 쓴다. 전체 문법은 Format string syntax에 있다.

### 수동 형식과 옛 % 형식

`str.rjust()`, `str.ljust()`, `str.center()`는 새 문자열을 돌려주고, 입력보다 짧으면 자르지 않는다. 정말 자르려면 `x.ljust(n)[:n]`처럼 슬라이스를 쓴다. `str.zfill()`은 숫자 문자열 왼쪽을 0으로 채우고, 부호를 이해한다.

`%` 연산자는 `format % values` 형태로 문자열을 보간한다. 더 자세한 내용은 printf 스타일 형식 절에 있다.

## 파일 읽고 쓰기

`open()`은 파일 객체를 돌려준다. 가장 흔한 호출은 `open(filename, mode)`다. 모드는 `'r'` 읽기, `'w'` 쓰기(같은 이름의 기존 파일은 지움), `'a'` 이어 쓰기, `'r+'` 읽기와 쓰기다. 모드를 생략하면 `'r'`이다.

보통 텍스트 모드로 열고, 문자열을 읽고 쓴다. 인코딩을 생략하면 기본은 UTF-8이다. 모드에 `'b'`를 붙이면 이진 모드이고, `bytes`로 읽고 쓴다. 이진 모드에서는 인코딩을 지정할 수 없다.

텍스트 모드에서 읽을 때는 플랫폼 줄바꿈을 `\n`으로 바꾸고, 쓸 때는 `\n`을 플랫폼 줄바꿈으로 바꾼다. JPEG나 EXE 같은 이진 데이터는 이 변환이 손상시키므로 반드시 이진 모드를 쓴다.

파일은 `with`로 다루는 것이 좋다. 블록이 끝나면, 예외가 나도 파일이 닫힌다. `with`가 없으면 `f.close()`를 호출해야 한다. `with` 없이 `f.write()`만 하고 닫지 않으면, 프로그램이 성공해도 내용이 디스크에 다 쓰이지 않을 수 있다. 닫힌 파일을 쓰면 `ValueError`다.

```python
>>> with open('workfile') as f:
...     read_data = f.read()
>>> f.closed
True
```

### 파일 객체 메서드

- `read(size)`: 텍스트면 문자열, 이진이면 `bytes`. size를 생략하거나 음수이면 전체를 읽는다. 파일 끝에서는 `''` 또는 `b''`.
- `readline()`: 한 줄. 줄 끝의 `\n`은 남고, 파일 끝이 아니면 빈 줄은 `'\n'`이다. 빈 문자열이면 파일 끝이다.
- 파일 객체를 `for`로 돌면 메모리 효율이 좋고 코드가 단순하다. `list(f)` 또는 `readlines()`로 모든 줄을 리스트에 담을 수도 있다.
- `write(string)`: 쓴 문자 수(이진이면 바이트 수)를 돌려준다. 다른 타입은 문자열이나 `bytes`로 바꿔야 한다.
- `tell()`: 현재 위치. 이진 모드에서는 파일 시작부터의 바이트 수, 텍스트 모드에서는 불투명한 수.
- `seek(offset, whence)`: `whence` 0은 시작, 1은 현재, 2는 끝. 기본은 0.

텍스트 파일에서는 파일 시작을 기준으로 한 seek와, `seek(0, 2)`로 파일 끝으로 가는 경우만 허용된다. 유효한 offset은 `tell()`이 돌려준 값이거나 0이다. `isatty()`, `truncate()` 같은 나머지 메서드는 Library Reference에 있다.

## json으로 구조화 데이터 저장

문자열은 파일에 쉽게 쓰고 읽을 수 있다. 중첩 리스트와 딕셔너리는 직접 파싱하기 어렵다. 표준 모듈 `json`은 Python 데이터 계층을 문자열로 직렬화하고, 다시 역직렬화한다.

```python
>>> import json
>>> x = [1, 'simple', 'list']
>>> json.dumps(x)
'[1, "simple", "list"]'
```

`dump()`는 텍스트 파일에 직렬화하고, `load()`는 파일에서 읽는다. JSON 파일은 UTF-8이어야 하며, 텍스트 파일의 기본 인코딩이 UTF-8이다. 임의 클래스 인스턴스를 JSON으로 만들려면 추가 작업이 필요하고, `json` 모듈 레퍼런스가 설명한다.

`pickle`은 임의로 복잡한 Python 객체를 직렬화하는 Python 전용 프로토콜이다. 다른 언어와 통신할 수 없고, 기본이 안전하지 않다. 신뢰할 수 없는 출처의 pickle을 역직렬화하면, 공격자가 만든 데이터가 임의 코드를 실행할 수 있다.

## 펼치지 않은 범위

Format specification mini-language 전문, Format string syntax 전문, 파일 객체의 나머지 메서드, `json`의 사용자 정의 인코더·디코더는 [12-stdlib-learner.md](12-stdlib-learner.md)와 공식 레퍼런스를 본다.
