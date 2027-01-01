# Python 언어의 첫 예제

확인일: 2027-01-01

공식 출처:

- https://docs.python.org/3/tutorial/introduction.html
- https://docs.python.org/3/tutorial/controlflow.html
- https://docs.python.org/3/tutorial/datastructures.html

예제의 `>>>`와 `...`는 입력 프롬프트이고, 프롬프트가 없는 줄은 출력이다. 주석은 `#`로 시작해 줄 끝까지다.

## 계산과 변수

`/`는 항상 실수를 돌려주고, `//`는 소수 부분을 버리며, `%`는 나머지를 구한다. `**`는 거듭제곱이다. 정의되지 않은 이름을 쓰면 `NameError`가 난다.

```python
>>> 2 + 2
4
>>> 17 // 3
5
>>> 17 % 3
2
>>> width = 20
>>> height = 5 * 9
>>> width * height
900
```

## 문자열

문자열은 `str`이다. 인덱스는 0부터이고, 슬라이스의 시작은 포함하고 끝은 포함하지 않는다. 문자열은 바꿀 수 없다.

```python
>>> word = 'Python'
>>> word[0]
'P'
>>> word[0:2]
'Py'
>>> word[:2] + word[2:]
'Python'
```

## 리스트

리스트는 내용을 바꿀 수 있다. `append()`로 끝에 항목을 더한다. 다른 변수에 대입하면 같은 객체를 가리키고, `[:]`는 얕은 복사를 만든다.

```python
>>> squares = [1, 4, 9, 16, 25]
>>> squares[-1]
25
>>> cubes = [1, 8, 27, 65, 125]
>>> cubes[3] = 64
>>> cubes.append(216)
```

## 제어 흐름

`if`에는 `elif`를 여러 개 둘 수 있고 `else`는 선택이다. Python의 `for`는 시퀀스의 항목을 순서대로 돈다. 숫자 열이 필요하면 `range()`를 쓴다.

```python
>>> words = ['cat', 'window', 'defenestrate']
>>> for w in words:
...     print(w, len(w))
cat 3
window 6
defenestrate 12
```

```python
>>> for i in range(5):
...     print(i)
0
1
2
3
4
```

[Data Structures](https://docs.python.org/3/tutorial/datastructures.html)는 리스트 메서드, 스택과 큐, 리스트 컴프리헨션, 튜플, 집합, 딕셔너리를 이어서 다룬다. 그 장의 메서드 목록 전체는 공식 페이지에서 확인한다.
