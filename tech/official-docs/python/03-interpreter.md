# 인터프리터 사용

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/interpreter.html
- https://docs.python.org/3/tutorial/appendix.html
- https://docs.python.org/3/tutorial/interactive.html
- https://docs.python.org/3/using/cmdline.html

## 호출

튜토리얼은 인터프리터가 보통 `/usr/local/bin/python3.15`에 설치된다고 적는다. Unix 셸의 검색 경로에 `/usr/local/bin`이 있으면 `python3.15`로 시작한다. 설치 위치에 따라 경로는 달라질 수 있다. Unix의 `python`이라는 이름은 기본으로 깔리지 않아, 함께 설치된 Python 2와 충돌하지 않게 한다.

Windows에서 Microsoft Store로 설치했다면 `python3.15`를 쓸 수 있다. `py.exe` 런처가 있으면 `py`도 쓸 수 있다. 다른 시작 방법은 Python install manager를 보라고 튜토리얼이 안내한다.

기본 프롬프트에서 파일 끝 문자(Unix는 Control-D, Windows는 Control-Z)를 넣으면 종료 상태 0으로 끝난다. 안 되면 `quit()`를 입력한다.

대부분의 시스템에서 줄 편집, 기록 치환, 코드 완성이 된다. 프롬프트에 단어를 입력한 뒤 왼쪽 화살표(또는 Control-B)를 눌렀을 때 커서가 움직이면 줄 편집이 되는 것이다. `^[[D`나 `^B`가 보이면 줄 편집이 없고, 현재 줄에서 백스페이스만 쓸 수 있다.

표준 입력이 tty이면 명령을 대화형으로 실행하고, 파일 이름이 있거나 표준 입력이 파일이면 그 스크립트를 실행한다.

- `python -c command [arg] ...`: command의 문을 실행한다. 셸이 특수 문자를 해석하므로 command 전체를 따옴표로 감싸는 편이 안전하다.
- `python -m module [arg] ...`: 모듈의 소스 파일을 전체 경로를 적은 것처럼 실행한다.
- 스크립트 앞에 `-i`를 두면 스크립트를 실행한 뒤 대화형 모드로 들어간다.

모든 명령줄 옵션은 Command line and environment에 있다.

## 인자 전달

스크립트 이름과 그 뒤의 인자는 문자열 리스트가 되어 `sys` 모듈의 `argv`에 들어간다. 리스트 길이는 최소 1이다. 스크립트와 인자가 없으면 `sys.argv[0]`은 빈 문자열이다. 스크립트 이름이 `'-'`이면 표준 입력을 뜻하고 `sys.argv[0]`은 `'-'`이다. `-c`이면 `'-c'`, `-m`이면 찾은 모듈의 전체 이름이다. `-c`나 `-m` 뒤의 옵션은 인터프리터가 소비하지 않고 `sys.argv`에 남긴다.

## 대화형 모드

tty에서 명령을 읽으면 대화형 모드다. 기본 프롬프트는 `>>>`, 이어지는 줄의 프롬프트는 `...`이다. 첫 프롬프트 전에 버전과 저작권 안내가 나온다.

여러 줄 구성이 필요할 때 보조 프롬프트가 쓰인다.

```python
>>> the_world_is_flat = True
>>> if the_world_is_flat:
...     print("Be careful not to fall off!")
...
Be careful not to fall off!
```

## 소스 인코딩

기본으로 Python 소스 파일은 UTF-8로 본다. 그 인코딩이면 문자열, 식별자, 주석에 여러 언어의 문자를 함께 쓸 수 있다. 표준 라이브러리는 식별자에 ASCII만 쓰며, 이식 가능한 코드도 그 관례를 따르라고 한다. 편집기는 파일이 UTF-8임을 알아야 하고, 해당 문자를 지원하는 글꼴을 써야 한다.

기본이 아닌 인코딩을 선언하려면 파일 첫 줄에 다음 형태의 주석을 둔다.

```python
# -*- coding: encoding -*-
```

`encoding`은 Python이 지원하는 `codecs` 이름이다. 예를 들어 Windows-1252이면 `# -*- coding: cp1252 -*-`이다.

소스 첫 줄이 Unix shebang이면 인코딩 선언은 둘째 줄에 둔다.

```python
#!/usr/bin/env python3
# -*- coding: cp1252 -*-
```

## 대화형 셸 부록

Python 3.13부터 기본 대화형 셸은 색, 여러 줄 편집, 기록 탐색, 붙여넣기 모드를 지원한다. 색을 끄려면 Controlling color를 본다. F1은 `pydoc` 도움말, F2는 출력과 `>>>`/`...` 없이 기록을 보는 화면, F3은 붙여넣기 모드다. 새 셸에서는 `exit` 또는 `quit`만 입력해도 되고, 괄호는 필요 없다. 원하지 않으면 `PYTHON_BASIC_REPL` 환경 변수로 끈다.

오류가 나면 인터프리터는 오류 메시지와 스택 추적을 출력한다. 대화형 모드에서는 기본 프롬프트로 돌아가고, 파일에서 읽은 입력에서는 0이 아닌 종료 상태로 끝난다. `try`의 `except`가 잡은 예외는 여기서 말하는 오류가 아니다. 오류 메시지는 표준 오류로, 일반 출력은 표준 출력으로 간다.

프롬프트에서 인터럽트 문자(보통 Control-C)를 누르면 입력을 취소하고 기본 프롬프트로 돌아간다. 명령 실행 중에 누르면 `KeyboardInterrupt`가 나고, `try`로 처리할 수 있다.

BSD 계열 Unix에서는 스크립트 첫 줄에 `#!/usr/bin/env python3`를 두고 `chmod +x`로 실행 가능하게 만들 수 있다. `#!`는 파일의 첫 두 글자여야 한다. 일부 플랫폼에서는 이 줄이 Unix 줄바꿈(`'\n'`)이어야 한다. Windows에는 실행 모드 개념이 없고, 설치 관리자가 `.py`를 Python과 연결한다. `.pyw`이면 콘솔 창을 띄우지 않는다.

`PYTHONSTARTUP`에 시작 파일 이름을 두면 대화형 세션이 시작될 때마다 그 파일을 실행한다. 스크립트 실행이나 `/dev/tty`를 명시한 입력에서는 읽지 않는다. 파일은 대화형 명령과 같은 이름공간에서 실행되므로, 정의하거나 가져온 이름을 바로 쓸 수 있다. `sys.ps1`과 `sys.ps2`도 여기서 바꿀 수 있다.

사용자 사이트 패키지 디렉터리에 `usercustomize.py`를 두면 `-s` 없이 실행할 때마다 영향을 준다. `sitecustomize`는 전역 site-packages에 두고, `usercustomize`보다 먼저 가져온다. 사용자 site-packages 위치는 `site.getusersitepackages()`로 확인한다.

## 대화형 편집

Tab 키는 문 이름, 현재 지역 변수, 모듈 이름을 완성한다. `string.a`처럼 점이 있으면 마지막 `.` 앞까지 평가한 객체의 속성을 제안한다. 표현식에 `__getattr__()`가 있으면 사용자 코드가 실행될 수 있다. 기본 설정은 기록을 사용자 디렉터리의 `.python_history`에 저장한다.

대화형 인터프리터의 대안으로 튜토리얼은 IPython과 bpython을 든다. IPython은 탭 완성, 객체 탐색, 고급 기록 관리를 제공한다.

## 펼치지 않은 범위

Readline 라이브러리 자체의 키 설명 전체는 공식 문서가 복제하지 않는다고 적는다. 명령줄 옵션의 나머지 항목은 [02-install.md](02-install.md)와 Command line and environment 페이지를 본다.
