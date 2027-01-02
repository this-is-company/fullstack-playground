# 표준 라이브러리 둘러보기

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/stdlib.html
- https://docs.python.org/3/tutorial/stdlib2.html
- https://docs.python.org/3/library/index.html

라이브러리 레퍼런스는 Python과 함께 배포되는 표준 라이브러리와, 배포판에 흔히 포함되는 선택 구성 요소를 설명한다. 내장 함수는 Built-ins reference에, 언어의 정확한 문법과 의미는 Language reference에 있다. 표준 라이브러리에는 파일 I/O처럼 시스템 기능에 접근하는 내장 모듈과, 일상 프로그래밍 문제에 대한 표준 해법을 주는 Python 모듈이 있다. 일부 모듈은 플랫폼 차이를 가려 이식성을 높인다.

Windows 설치 프로그램은 보통 표준 라이브러리 전체를 포함한다. Unix 계열에서는 Python이 패키지 묶음으로 제공되어, 선택 구성 요소를 운영체제 패키지 도구로 받아야 할 수 있다. 표준 라이브러리 밖의 구성 요소는 Python Package Index에 있다.

튜토리얼 10장은 작은 스크립트에서도 쓰는 모듈을, 11장은 전문 프로그래밍에 쓰는 모듈을 소개한다.

## 운영체제, 와일드카드, 명령줄

`os`는 운영체제와 상호작용하는 함수를 많이 제공한다. `os.getcwd()`, `os.chdir()`, `os.system()`이 예다. `from os import *` 대신 `import os`를 써야 `os.open()`이 내장 `open()`을 가리지 않는다. `dir()`과 `help()`는 큰 모듈을 대화형으로 살펴볼 때 쓴다.

일상적인 파일·디렉터리 작업은 더 높은 수준의 `shutil`이 쉽다. `shutil.copyfile()`, `shutil.move()`가 예다.

`glob.glob('*.py')`는 디렉터리 와일드카드로 파일 목록을 만든다.

명령줄 인자는 `sys.argv`에 문자열 리스트로 들어간다. `python demo.py one two three`이면 `['demo.py', 'one', 'two', 'three']`다. 더 정교한 처리는 `argparse`다. `ArgumentParser`에 인자를 더하고 `parse_args()`로 읽는다.

`sys.stdin`, `sys.stdout`, `sys.stderr`가 있다. 경고와 오류는 stdout이 리다이렉트되어도 보이도록 `sys.stderr`에 쓴다. 스크립트를 끝내는 가장 직접적인 방법은 `sys.exit()`다.

## 정규식, 수학, 인터넷, 날짜

`re`는 복잡한 문자열 처리에 쓴다. `re.findall(r'\bf[a-z]*', ...)`, `re.sub(r'(\b[a-z]+) \1', r'\1', ...)`가 예다. 단순한 일이면 문자열 메서드가 읽고 디버그하기 쉽다. `'tea for too'.replace('too', 'two')`.

`math`는 C 라이브러리의 부동소수점 함수에 접근한다. `math.cos(math.pi / 4)`, `math.log(1024, 2)`. `random`은 무작위 선택을 한다. `choice`, `sample`, `random()`, `randrange`. `statistics`는 평균, 중앙값, 분산을 계산한다. 더 많은 수치 계산은 SciPy 프로젝트를 보라고 한다.

인터넷 접근의 단순한 예는 URL에서 데이터를 가져오는 `urllib.request`와 메일을 보내는 `smtplib`다. `urlopen` 응답은 바이트이므로 `decode()`한다. `smtplib` 예는 localhost에 메일 서버가 필요하다.

`datetime`은 날짜와 시간을 다룬다. 초점은 출력 형식과 구성 요소 추출이고, 시간대 인식 객체도 지원한다. `date.today()`, `strftime`, 날짜 차이 `age.days`.

## 압축, 성능, 품질, batteries included

`zlib`, `gzip`, `bz2`, `lzma`, `zipfile`, `tarfile`이 흔한 압축·보관 형식을 지원한다. `zlib.compress`, `decompress`, `crc32`가 예다.

`timeit`은 작은 코드의 상대 성능을 잰다. 튜플 패킹으로 값을 바꾸는 방식이 임시 변수를 쓰는 방식보다 조금 빠르다는 예를 든다. 더 큰 코드에서 시간이 많이 드는 부분을 찾으려면 `profile`과 `pstats`를 쓴다. What's New는 3.15에 전용 프로파일링 패키지가 생겼다고 적는다.

`doctest`는 docstring에 넣은 대화형 예제를 검증한다. 문서에 예를 주고, 코드가 문서와 맞는지 확인한다. `unittest`는 별도 파일에 더 포괄적인 테스트를 둔다. `TestCase`를 상속하고, `assertEqual`, `assertRaises`를 쓰며, `unittest.main()`으로 실행한다.

Python은 “batteries included” 철학을 따른다. 튜토리얼이 큰 패키지로 드는 예는 다음과 같다.

- `xmlrpc.client`와 `xmlrpc.server`: 원격 프로시저 호출. 이름과 달리 XML을 직접 다룰 필요는 없다.
- `email`: MIME를 포함한 메일 메시지. `smtplib`·`poplib`가 송수신을 한다면, `email`은 첨부 파일을 포함한 메시지 구조를 만들고 해독한다.
- `json`, `csv`, `xml.etree.ElementTree`, `xml.dom`, `xml.sax`: 다른 도구와의 데이터 교환.
- `sqlite3`: 서버 없이 쓰는 SQLite 데이터베이스.
- `gettext`, `locale`, `codecs`: 국제화.

## 출력 형식, 템플릿, 이진 레코드

`reprlib.repr()`는 크거나 깊게 중첩된 컨테이너를 줄여 보여 준다. `pprint`는 한 줄을 넘으면 줄바꿈과 들여쓰기로 구조를 보여 준다. `textwrap.fill()`은 문단을 지정한 너비에 맞춘다. `locale`은 문화권별 형식에 접근한다. `locale.format_string`의 `grouping=True`는 자릿수 구분 기호를 넣는다.

`string.Template`은 최종 사용자가 고칠 수 있는 단순한 문법을 제공한다. `$이름`이 자리표시자이고, `${village}folk`처럼 중괄호로 뒤를 이을 수 있다. `$$`는 `$` 하나다. `substitute()`는 빠진 자리표시자에 `KeyError`를 내고, `safe_substitute()`는 그대로 둔다. `delimiter`를 바꾼 하위 클래스로 `%` 자리표시자를 쓸 수도 있다. 템플릿은 프로그램 논리와 XML·텍스트·HTML 출력 형식을 분리하는 데도 쓴다.

`struct`의 `pack()`과 `unpack()`은 가변 길이 이진 레코드 형식을 다룬다. 튜토리얼은 `zipfile` 없이 ZIP 헤더를 읽는 예를 든다. `"H"`와 `"I"`는 2바이트·4바이트 부호 없는 수, `"<"`는 표준 크기와 리틀 엔디언이다.

## 스레드, 로깅, 약한 참조, 리스트 도구, Decimal

스레드는 순서가 정해지지 않은 작업을 분리한다. 사용자 입력을 받는 동안 백그라운드 작업을 돌리거나, I/O와 계산을 겹칠 때 쓴다. `threading.Thread`를 상속해 `run()`을 정의하고, `start()`로 시작하고 `join()`으로 끝날 때까지 기다린다. 공유 데이터 조정에는 락, 이벤트, 조건 변수, 세마포어가 있다. 선호하는 방식은 자원 접근을 한 스레드에 모으고, 다른 스레드는 `queue`로 요청을 보내는 것이다.

`logging`은 파일이나 `sys.stderr`로 로그를 보낸다. 수준은 `DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`이다. 기본으로 정보와 디버그 메시지는 숨기고, 출력은 표준 오류로 간다. 메일, 데이터그램, 소켓, HTTP 서버로도 보낼 수 있다. Python에서 직접 설정하거나, 애플리케이션을 바꾸지 않고 설정 파일에서 불러올 수 있다.

Python은 대부분 참조 횟수로 메모리를 관리하고, 순환은 가비지 컬렉션으로 없앤다. 다른 객체가 쓰는 동안에만 추적하고 싶을 때 `weakref`를 쓴다. `WeakValueDictionary`는 참조를 만들지 않고, 객체가 더 이상 필요 없으면 항목이 자동으로 빠진다. 만들기 비싼 객체의 캐시에 쓴다.

`array`는 같은 타입의 수만 담아 리스트보다 조밀하다. 타입 코드 `"H"`는 2바이트 부호 없는 수다. `collections.deque`는 왼쪽 추가·삭제가 빠르고 가운데 조회는 느리다. 큐와 너비 우선 탐색에 맞다. `bisect.insort`는 정렬된 리스트에 항목을 넣는다. `heapq`는 리스트를 힙으로 다루고, 가장 작은 값이 항상 0번에 있다.

`decimal.Decimal`은 십진 부동소수점이다. 금융처럼 정확한 십진 표현, 정밀도, 반올림, 유효 자릿수가 필요할 때 쓴다. 70센트에 5% 세금을 반올림하면 Decimal은 `0.74`, 이진 float는 `0.73`이 될 수 있다. `Decimal('1.00') % Decimal('.10')`은 `Decimal('0.00')`이지만, `1.00 % 0.10`은 그렇지 않다. `getcontext().prec`로 정밀도를 올릴 수 있다.

## 펼치지 않은 범위

표준 라이브러리 목차의 모든 모듈 페이지는 열지 않았다. 학습자가 이어서 쓰는 모듈의 사용법은 [12-stdlib-learner.md](12-stdlib-learner.md)에 있다. `xmlrpc`, `email`, XML 패키지의 API 전체, 로깅 설정 파일 문법, 스레드 동기화 객체의 세부 메서드는 각 레퍼런스 페이지에 있다.
