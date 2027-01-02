# 오류와 예외

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/errors.html

오류는 적어도 문법 오류와 예외로 나뉜다.

## 문법 오류

파서는 문제가 있는 줄을 다시 보여 주고, 오류를 감지한 위치를 화살표로 가리킨다. 고쳐야 할 자리가 화살표 위치와 다를 수 있다. 예를 들어 `while True print(...)`에서 화살표는 `print`를 가리키지만, 빠진 것은 그 앞의 콜론이다. 파일에서 입력이 왔으면 파일 이름과 줄 번호도 출력된다.

## 예외

문이 문법적으로 맞아도 실행 중에 오류가 날 수 있다. 실행 중에 감지된 오류가 예외이고, 무조건 치명적이지는 않다. 대부분의 예외는 처리되지 않고 오류 메시지로 끝난다.

```python
>>> 10 * (1/0)
ZeroDivisionError: division by zero
>>> 4 + spam*3
NameError: name 'spam' is not defined
>>> '2' + 2
TypeError: can only concatenate str (not "int") to str
```

메시지 마지막 줄이 무슨 일이 있었는지 알린다. 내장 예외의 이름은 예약어가 아닌 내장 식별자다. 앞부분은 스택 추적이다. 표준 입력에서 읽은 줄은 추적에 나오지 않는다. 내장 예외 목록은 Built-in Exceptions에 있다.

## 예외 처리

`try`는 먼저 `try` 절을 실행한다. 예외가 없으면 `except`를 건너뛴다. 예외가 나고 타입이 맞으면 그 `except`를 실행한 뒤 try 문 다음으로 간다. 맞지 않으면 바깥 `try`로 넘기고, 처리기가 없으면 처리되지 않은 예외로 실행이 멈춘다.

`except`는 여러 개 둘 수 있고, 최대 하나만 실행된다. 한 `except`에 여러 예외를 적을 수 있다. `except`의 클래스는 그 클래스와 파생 클래스의 인스턴스와 맞는다. 파생 클래스를 적은 `except`는 기반 클래스 인스턴스와 맞지 않는다. 첫 번째로 맞는 `except`가 실행되므로, 더 구체적인 클래스를 앞에 둔다.

`except Exception as inst`처럼 변수를 두면 예외 인스턴스가 묶인다. 인스턴스는 보통 `args`에 인자를 담고, 내장 예외는 `__str__()`로 인자를 출력한다.

모든 예외의 공통 기반은 `BaseException`이다. `Exception`은 치명적이지 않은 예외의 기반이다. `SystemExit`(`sys.exit()`가 냄)와 `KeyboardInterrupt`는 `Exception`의 하위가 아니어서 보통 처리하지 않는다. `Exception`은 거의 모든 것을 잡는 와일드카드로 쓸 수 있지만, 처리할 타입은 가능한 한 구체적으로 두고 예상 밖 예외는 전파되게 하는 것이 좋다. 흔한 패턴은 예외를 출력하거나 기록한 뒤 다시 raise하는 것이다.

```python
try:
    f = open('myfile.txt')
    s = f.readline()
    i = int(s.strip())
except OSError as err:
    print("OS error:", err)
except ValueError:
    print("Could not convert data to an integer.")
except Exception as err:
    print(f"Unexpected {err=}, {type(err)=}")
    raise
```

`try` … `except`에는 선택적 `else`가 있다. 모든 `except` 뒤에 오고, `try` 절이 예외를 내지 않았을 때 실행된다. `else`를 쓰면, 보호하려던 코드가 아닌 곳에서 난 예외를 실수로 잡지 않게 된다. 처리기는 `try` 절에서 직접 난 예외뿐 아니라, 그 안에서 호출한 함수가 낸 예외도 처리한다.

## 예외 일으키기와 연쇄

`raise`는 예외 인스턴스나 `BaseException`을 상속한 클래스를 받는다. 클래스를 주면 인자 없이 인스턴스를 만든다. `raise`만 쓰면 현재 예외를 다시 일으킨다.

`except` 안에서 처리되지 않은 예외가 나면, 처리 중이던 예외가 오류 메시지에 붙는다. `raise RuntimeError from exc`는 한 예외가 다른 예외의 직접 원인임을 표시한다. `raise RuntimeError from None`은 자동 연쇄를 끈다.

## 사용자 정의 예외

프로그램은 새 예외 클래스를 만들 수 있다. 보통 `Exception`을 직접 또는 간접으로 상속한다. 예외 클래스는 다른 클래스처럼 동작할 수 있지만, 보통 처리기가 오류 정보를 꺼낼 속성만 둔다. 이름은 표준 예외처럼 `Error`로 끝나는 경우가 많다.

## 정리 동작

`finally`는 `try` 문이 끝나기 전 마지막에, 예외 여부와 관계없이 실행된다.

- `try`에서 난 예외가 `except`로 처리되지 않으면, `finally` 뒤에 다시 일어난다.
- `except`나 `else`에서 난 예외도 `finally` 뒤에 다시 일어난다.
- `finally`가 `break`, `continue`, `return`을 실행하면 예외는 다시 일어나지 않는다. 헷갈리므로 권하지 않는다. 3.14부터 컴파일러가 `SyntaxWarning`을 낸다.
- `try`가 `break`, `continue`, `return`에 도달하면, 그 실행 직전에 `finally`가 실행된다.
- `finally`에 `return`이 있으면 그 값이 반환된다. 역시 권하지 않고, 3.14부터 `SyntaxWarning`이 난다.

실제 프로그램에서 `finally`는 파일이나 네트워크 연결처럼 외부 자원을, 사용이 성공했는지와 관계없이 해제할 때 쓴다.

## 미리 정해진 정리와 with

파일처럼 어떤 객체는 더 이상 필요 없을 때 표준 정리 동작을 정의한다. `with`는 그런 객체를 써서 정리가 항상 바로, 올바르게 되게 한다.

```python
with open("myfile.txt") as f:
    for line in f:
        print(line, end="")
```

문이 끝나면 `f`는 항상 닫힌다. 미리 정해진 정리 동작이 있는 객체는 문서에 그렇게 적혀 있다.

## 여러 예외와 노트

동시에 여러 실패를 보고해야 할 때 `ExceptionGroup`이 예외 인스턴스 목록을 감싼다. 그 자체도 예외라서 잡을 수 있다. `except*`는 그룹 안에서 특정 타입만 골라 처리하고, 나머지는 다음 절로 넘기거나 다시 일으킨다. 그룹에 넣는 예외는 타입이 아니라 인스턴스여야 한다. 이미 일어나 잡힌 예외를 모으는 패턴이 흔하다.

예외에는 `add_note(note)`가 있다. 문자열을 노트 목록에 더하고, 표준 추적 출력은 추가한 순서대로 노트를 보여 준다. 그룹에 모을 때 각 오류가 언제 났는지 붙이는 데 쓸 수 있다.

## 펼치지 않은 범위

Built-in Exceptions의 예외 계층 전체, 연쇄 메커니즘의 레퍼런스 세부는 이 노트에서 펼치지 않았다.
