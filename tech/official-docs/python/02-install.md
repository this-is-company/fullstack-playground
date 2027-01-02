# Python 설치와 사용

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/using/index.html
- https://docs.python.org/3/using/cmdline.html
- https://docs.python.org/3/using/unix.html
- https://docs.python.org/3/using/windows.html
- https://docs.python.org/3/using/mac.html
- https://docs.python.org/3/using/android.html
- https://docs.python.org/3/using/ios.html
- https://docs.python.org/3/using/editors.html
- https://www.python.org/downloads/

[Python Setup and Usage](https://docs.python.org/3/using/index.html)는 플랫폼별 환경 설정, 인터프리터 호출, Python을 다루기 쉽게 하는 정보를 모은다. 다운로드 입구는 [https://www.python.org/downloads/](https://www.python.org/downloads/)이다.

## 명령줄과 환경 변수

CPython은 명령줄과 환경을 읽어 설정을 정한다. 스크립트를 실행하는 가장 흔한 형태는 다음과 같다.

```text
python myscript.py
```

인터페이스 옵션의 요지는 다음과 같다.

- 표준 입력이 tty이면 대화형으로 명령을 읽고 실행한다.
- 파일 이름이나 표준 입력으로 스크립트를 실행한다.
- 디렉터리 이름이면 그 안의 `__main__.py`를 실행한다.
- `-c command`는 한 줄 또는 여러 줄 코드를 실행한다. 3.14부터 command는 실행 전에 자동으로 dedent된다.
- `-m module-name`은 표준 가져오기 규칙으로 모듈을 찾아 스크립트처럼 실행한다. 확장자는 붙이지 않는다.

인터페이스 옵션 뒤의 인자는 `sys.argv`에 남는다. `-c`이면 `sys.argv[0]`은 `"-c"`이고, 현재 디렉터리가 `sys.path` 앞에 붙는다.

학습자가 자주 쓰는 일반 옵션은 다음과 같다.

| 옵션 | 하는 일 |
| --- | --- |
| `-h`, `--help` | 명령줄 옵션과 환경 변수의 짧은 설명을 출력하고 끝낸다 |
| `-V`, `--version` | 버전을 출력한다. `-VV`는 빌드 정보까지 출력한다 |
| `-i` | 실행이 끝난 뒤 대화형 모드로 들어간다 |
| `-B` | 소스 모듈을 가져올 때 `.pyc`를 쓰지 않는다 |
| `-I` | 격리 모드. `PYTHON*` 환경 변수를 무시하고, 현재 디렉터리와 사용자 site-packages를 검색 경로에 넣지 않는다 |
| `-O` | `assert`와 `__debug__`에 묶인 코드를 제거한다 |
| `-OO` | `-O`에 더해 docstring을 버린다 |
| `-P` | 잠재적으로 안전하지 않은 경로를 `sys.path` 앞에 넣지 않는다 |
| `-E` | `PYTHONPATH`, `PYTHONHOME` 같은 `PYTHON*` 변수를 무시한다 |

`-b`와 `-bb`는 3.15에서 deprecated이며, 3.17에서 아무 일도 하지 않게 바뀔 예정이다. 타입 검사기로 같은 문제를 보라고 문서가 안내한다.

학습자가 알아 둘 환경 변수는 다음과 같다.

- `PYTHONPATH`: 모듈 검색 경로에 디렉터리를 더한다. Windows에서는 세미콜론으로 나눈다.
- `PYTHONHOME`: `prefix`와 `exec_prefix`를 바꾼다.
- `PYTHONSTARTUP`: 대화형 세션이 시작될 때 읽을 파일.
- `PYTHONUTF8`: UTF-8 모드를 켜거나 끈다.
- `PYTHON_BASIC_REPL`: 새 대화형 셸 대신 고전 셸을 쓰게 한다.
- `PYTHONSAFEPATH`: `-P`와 같은 검색 경로 제한.

## Unix

대부분의 Linux 배포판에는 Python이 미리 들어 있거나 패키지로 제공된다. 배포판 패키지에 없는 기능이 필요하면 소스에서 최신 버전을 컴파일할 수 있다.

IDLE이 없으면 배포판 패키지로 설치한다. Debian·Ubuntu는 `sudo apt install idle`, Fedora·RHEL·CentOS는 `sudo dnf install python3-idle`이다.

직접 빌드할 때의 기본 순서는 다음과 같다.

```text
./configure
make
make install
```

`make install`은 `python3`를 덮어쓸 수 있으므로, 문서는 `make altinstall`을 권한다. 그러면 `exec_prefix/bin/pythonversion`만 설치된다. 기여를 위해 CPython을 빌드하려면 개발자 가이드를 보라고 한다.

Unix에서 스크립트를 바로 실행하려면 실행 권한을 주고, 보통 다음 shebang을 첫 줄에 둔다.

```text
#!/usr/bin/env python3
```

셸 명령은 `subprocess` 모듈을 쓰라고 안내한다. FreeBSD는 `pkg install python3`로 설치한다. OpenBSD 문서의 `pkg_add` 예시는 오래된 버전 번호를 포함하므로, 현재 패키지 이름은 배포판 안내를 따른다.

## Windows

Windows에는 운영체제가 지원하는 시스템 Python이 없다. CPython 팀이 제공하는 설치 방법은 Python install manager다. [python.org/downloads](https://www.python.org/downloads/) 또는 Microsoft Store에서 받는다. 두 버전은 같다고 문서가 적는다.

설치 뒤에는 `python`, `py`, `pymanager`가 보여야 한다. 권장 시작 명령은 `python`이다. 여러 런타임을 다룰 때는 `py`를 쓴다. `pymanager`는 인자 없이 실행하면 도움말을 보여 주어, 기존 `py`와 이름이 겹칠 때 쓴다.

첫 런타임을 설치하면 PATH에 `%LocalAppData%\Python\bin`을 넣으라는 안내가 나올 수 있다. 문서는 프로젝트마다 가상 환경을 만들고 `<env>\Scripts\Activate`로 쓰라고 권한다. 가상 환경은 `python -m venv <env path>`로 만든다.

특정 런타임은 `py -V:3.15`처럼 고른다. `-V:`는 다른 옵션보다 앞에 둔다. 설치된 런타임은 `py list`, 새 런타임은 `py install`로 관리한다.

Python 3.15는 Windows 10 이상을 지원한다고 문서가 적는다. Windows 7이 필요하면 3.8, Windows 8.1이 필요하면 3.12를 쓰라고 한다.

Windows의 역사적 경로 길이 제한은 260자였다. 최신 Windows에서는 "Enable Win32 long paths" 정책 또는 레지스트리 `LongPathsEnabled`를 켜면 더 긴 경로를 쓸 수 있다.

Python 3.15부터 UTF-8 모드가 기본이다. 시스템 ANSI 코드 페이지를 기본 텍스트 인코딩으로 쓰려면 `-X utf8=0` 또는 `PYTHONUTF8=0`으로 끌 수 있다. UTF-8 모드를 꺼도 콘솔 입출력과 파일 시스템 인코딩은 UTF-8을 쓴다.

모듈을 찾을 때 `._pth` 파일이 없으면 현재 디렉터리, `PYTHONPATH`, 레지스트리의 application paths, Python Home 순으로 `sys.path`를 채운다고 Windows 문서가 설명한다.

전체 설치 관리자와 예전 `py.exe` 런처는 deprecated로 분류되어 있다. 학습 설치는 Python install manager를 따른다.

## macOS

python.org의 macOS 설치 파일은 `.pkg`이고, universal2 바이너리로 Apple Silicon과 Intel에서 동작한다. 기본 설치는 Applications 아래 `Python 3.15` 폴더, `/Library/Frameworks/Python.framework`, `/usr/local/bin`의 심볼릭 링크를 둔다.

설치가 끝나면 `/Applications/Python 3.15/`의 `Install Certificates.command`를 실행해 SSL 루트 인증서를 넣는다. 성공하면 `Successfully installed certifi`와 `update complete`가 보인다.

최근 macOS의 `/usr/bin/python3`는 Xcode 또는 Command Line Tools용이며 보통 더 오래되고 불완전하다. 이 설치는 수정하거나 지우지 말라고 문서가 적는다. python.org Python을 설치하면 두 설치가 공존하고, 기본 설치 옵션은 python.org의 `python3`를 먼저 쓰게 한다.

스크립트는 터미널에서 `python3.15 myscript.py` 또는 `python3 myscript.py`로 실행한다. Finder에서는 Python Launcher로 연다. Finder에서 실행하면 셸 프로필의 환경 변수가 없을 수 있다.

추가 패키지 설치는 Python Packaging User Guide를 보라고 한다. 기본 GUI 도구는 `tkinter`다. 대체 배포판으로 Homebrew, MacPorts, Anaconda 등이 있으나 핵심 Python 팀이 유지하지 않는다고 적는다.

3.15부터 free-threaded 빌드가 기본으로 함께 설치된다. 명령은 `python3.15t`다. 두 빌드는 검색 경로와 `site-packages`가 따로이므로, 필요하면 패키지를 각각 설치하거나 가상 환경을 쓴다.

## 편집기

[Editors and IDEs](https://docs.python.org/3/using/editors.html)는 IDLE가 통합 개발·학습 환경이며 보통 Python 설치에 포함된다고 적는다. Linux에 IDLE가 없으면 Unix 문서의 IDLE 설치를 본다. 다른 편집기 목록은 커뮤니티 위키로 안내한다.

## 모바일

Android와 iOS에서는 데스크톱처럼 시스템 자원으로 Python을 설치하지 않는다. 앱 안에 인터프리터를 넣는 임베디드 사용만 가능하고, 대화형 REPL 콘솔도 없다. 처음이라면 BeeWare의 Briefcase, Kivy, Flet 같은 도구를 먼저 보라고 문서가 안내한다. 학습 설치의 본 경로는 Unix, Windows, macOS다.

## 펼치지 않은 범위

- Configure Python의 빌드 요구 사항, configure 옵션, Makefile 대상 전체
- Unix의 사용자 지정 OpenSSL 빌드 절차 세부
- Windows install manager의 오프라인 설치, 설정 파일, shebang 세부, 태그 매칭, 프록시, 문제 해결 표
- Windows 임베더블 패키지, nuget 패키지, 추가 모듈(PyWin32, cx_Freeze), Windows에서 Python 컴파일
- 예전 full installer와 예전 Windows launcher의 세부. 현재 학습 설치는 install manager다
- macOS 명령줄 설치의 plist, 앱 배포 도구, App Store 준수 패치
- Android 앱에 Python을 넣는 Gradle·JNI 절차, iOS Xcode 프로젝트에 XCFramework를 넣는 단계
