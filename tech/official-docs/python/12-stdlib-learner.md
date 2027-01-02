# 학습자가 쓰는 표준 라이브러리

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/library/index.html
- https://docs.python.org/3/library/functions.html
- https://docs.python.org/3/library/stdtypes.html
- https://docs.python.org/3/library/pathlib.html
- https://docs.python.org/3/library/json.html
- https://docs.python.org/3/library/csv.html
- https://docs.python.org/3/library/argparse.html
- https://docs.python.org/3/howto/argparse.html
- https://docs.python.org/3/library/subprocess.html
- https://docs.python.org/3/library/collections.html
- https://docs.python.org/3/library/dataclasses.html
- https://docs.python.org/3/library/typing.html
- https://docs.python.org/3/library/sqlite3.html
- https://docs.python.org/3/library/itertools.html
- https://docs.python.org/3/library/functools.html
- https://docs.python.org/3/library/logging.html
- https://docs.python.org/3/library/unittest.html

튜토리얼이 소개한 모듈 위에, 학습자가 파일·데이터·명령줄·테스트를 다룰 때 공식 문서가 기본으로 가르치는 사용을 적는다. 각 모듈의 API 표 전체는 옮기지 않았다.

## 내장 함수와 문자열 메서드

내장 함수는 항상 쓸 수 있다. 학습 초기에 자주 쓰는 이름은 `len`, `range`, `enumerate`, `zip`, `sorted`, `reversed`, `sum`, `min`, `max`, `any`, `all`, `map`, `filter`, `open`, `print`, `input`, `isinstance`, `issubclass`, `super`, `help`, `dir`, `id`, `repr`, `str`, `int`, `float`, `bool`, `list`, `tuple`, `dict`, `set`, `frozenset`, `type`이다. 3.15 내장 함수 목록에는 `frozendict`와 `sentinel`도 있다.

문자열은 불변이다. 표준 타입 문서는 검색·치환에 `find`, `replace`, 시작·끝 검사에 `startswith`, `endswith`, 나누기와 잇기에 `split`, `splitlines`, `join`, 대소문자에 `lower`, `upper`, 공백 제거에 `strip`을 둔다. 문자열을 여러 조각에서 만들 때는 리스트에 모은 뒤 `str.join()`을 쓰거나 `io.StringIO`에 쓰라고 안내한다.

## pathlib

처음이면 `Path`가 실행 중인 플랫폼의 구체 경로다. 순수 경로는 I/O 없이 경로만 계산한다. Unix에서 Windows 경로를 다루거나, OS에 접근하지 않고 경로만 다룰 때 쓴다. 문자열 수준의 낮은 경로 조작은 `os.path`도 있다.

```python
from pathlib import Path

p = Path('.')
[x for x in p.iterdir() if x.is_dir()]
list(p.glob('**/*.py'))
q = Path('/etc') / 'init.d' / 'reboot'
q.exists()
q.is_dir()
with q.open() as f:
    f.readline()
```

`/`로 경로를 잇고, `resolve()`로 실제 경로를 구한다. 지원하지 않는 연산은 `UnsupportedOperation`을 낸다.

## json

`json.dumps`는 Python 객체를 JSON 문자열로, `json.loads`는 그 반대를 한다. `dump`와 `load`는 파일 객체를 쓴다. `indent`와 `sort_keys`로 보기 좋게 출력할 수 있고, `separators`로 공백을 줄일 수 있다. JSON의 object는 Python 딕셔너리에 가깝다.

신뢰할 수 없는 JSON은 CPU와 메모리를 많이 쓸 수 있으므로, 파싱할 데이터 크기를 제한하라고 경고한다. 기본으로 직렬화할 수 없는 객체는 `default` 함수로 바꿀 수 있고, 역직렬화는 `object_hook`, `parse_float`, `array_hook`으로 바꿀 수 있다.

## csv

CSV는 스프레드시트와 데이터베이스의 흔한 가져오기·내보내기 형식이다. RFC 4180이 있지만, 응용마다 구분자와 따옴표가 조금씩 다르다. `reader`와 `writer`는 시퀀스를, `DictReader`와 `DictWriter`는 딕셔너리를 다룬다.

파일을 열 때는 `newline=''`를 쓴다. 읽은 행은 문자열 리스트이고, `QUOTE_NONNUMERIC`이 아니면 타입을 자동 변환하지 않는다. `writer`는 `None`을 빈 문자열로 써서 DB API의 NULL을 덤프하기 쉽게 한다. 다른 비문자열 값은 `str()`로 바꾼다.

```python
import csv
with open('eggs.csv', newline='') as csvfile:
    spamreader = csv.reader(csvfile, delimiter=' ', quotechar='|')
    for row in spamreader:
        print(', '.join(row))
```

`DictReader`는 `fieldnames`를 생략하면 첫 행을 필드 이름으로 쓴다.

## argparse

표준 라이브러리가 기본으로 권하는 명령줄 파싱 모듈이다. 더 세밀한 동작이 필요하면 optparse나 다른 라이브러리를 보라고 레퍼런스가 안내한다. 부드러운 입문은 argparse 튜토리얼에 있다.

프로그램은 필요한 인자를 정의하고, `argparse`가 `sys.argv`에서 값을 꺼낸다. 도움말과 사용법도 자동으로 만들고, 잘못된 인자에는 오류를 낸다.

```python
import argparse

parser = argparse.ArgumentParser(
    prog='ProgramName',
    description='What the program does',
    epilog='Text at the bottom of help')
parser.add_argument('filename')
parser.add_argument('-c', '--count')
parser.add_argument('-v', '--verbose', action='store_true')
args = parser.parse_args()
print(args.filename, args.count, args.verbose)
```

위치 인자는 이름만, 옵션은 `-c`/`--count`처럼 플래그로 더한다. `action='store_true'`는 켜고 끄는 플래그다. `parse_args()`는 `Namespace`를 돌려준다. `--help`/`-h`는 기본으로 붙는다. 3.15에서 `suggest_on_error` 기본값이 `True`로 바뀌어, 잘못 친 선택지와 하위 명령 이름을 제안한다.

튜토리얼은 `ls`를 예로 위치 인자, 선택 인자, 도움말 텍스트를 설명한다. 인자 없이 실행해도 동작하고, 위치를 보고 뜻을 아는 값이 위치 인자이며, 동작을 바꾸는 값이 선택 인자다.

`add_argument`의 주요 매개변수는 `action`, `nargs`, `const`, `default`, `type`, `choices`, `required`, `help`, `metavar`, `dest`, `deprecated`다.

## subprocess

`subprocess`는 새 프로세스를 만들고, 입출력·오류 파이프를 연결하고, 반환 코드를 받는다. `os.system`과 여러 `os.spawn*`를 대체하려는 모듈이다. Android, iOS, WASI에서는 지원하지 않는다.

권장 호출은 `run()`이다. 더 세밀한 제어가 필요하면 `Popen`을 직접 쓴다. `run()`은 명령이 끝날 때까지 기다린 뒤 `CompletedProcess`를 돌려준다.

```python
>>> subprocess.run(["ls", "-l"])
>>> subprocess.run("exit 1", shell=True, check=True)
>>> subprocess.run(["ls", "-l", "/dev/null"], capture_output=True)
```

`capture_output=True`이면 stdout과 stderr를 잡는다. `check=True`이고 종료 코드가 0이 아니면 `CalledProcessError`다. `timeout`이 지나면 자식을 죽이고 `TimeoutExpired`를 낸다. `text=True`이면 텍스트 모드로 연다. 인자는 문자열보다 시퀀스가 권장된다. 모듈이 공백이 있는 파일 이름 등의 이스케이프를 맡는다.

## collections

`collections`는 `dict`, `list`, `set`, `tuple`을 대신하는 특수 컨테이너를 제공한다.

| 이름 | 하는 일 |
| --- | --- |
| `namedtuple()` | 이름 있는 필드가 있는 튜플 하위 클래스 |
| `deque` | 양쪽 끝의 추가·삭제가 빠른 리스트형 컨테이너 |
| `ChainMap` | 여러 매핑을 하나로 보는 뷰 |
| `Counter` | 해시 가능한 객체의 개수를 세는 dict 하위 클래스 |
| `OrderedDict` | 넣은 순서를 기억하는 dict 하위 클래스 |
| `defaultdict` | 없는 키에 팩토리 함수로 값을 채움 |

`Counter`는 반복 가능한 객체나 매핑으로 만들 수 있고, `most_common(n)`으로 많이 나온 항목을 꺼낸다. `ChainMap`의 조회는 앞 매핑부터 찾고, 쓰기·삭제는 첫 매핑에만 한다.

## dataclasses

`@dataclass`는 타입 애너테이션이 있는 필드를 보고 `__init__`, `__repr__`, `__eq__` 등을 만든다. 기본값 없는 필드가 기본값 있는 필드보다 앞에 와야 한다. `frozen=True`이면 인스턴스를 불변처럼 다룰 수 있고, `order=True`이면 비교 메서드를 만든다. 가변 기본값은 `field(default_factory=list)`처럼 팩토리를 쓴다.

## typing

런타임은 함수와 변수의 타입 애너테이션을 강제하지 않는다. 타입 검사기, IDE, 린터가 쓴다. `typing` 모듈은 더 복잡한 힌트의 어휘를 제공한다.

```python
def surface_area_of_cube(edge_length: float) -> str:
    return f"The surface area of the cube is {6 * edge_length ** 2}."
```

타입 별칭은 `type Vector = list[float]`처럼 `type` 문으로 만든다. 3.12의 문법이다. 이전 버전과의 호환을 위해 단순 대입이나 `TypeAlias`도 쓸 수 있다. 새 기능의 백포트는 `typing_extensions`에 있다. 타입 시스템의 기준 명세는 Specification for the Python type system이다.

## sqlite3

SQLite는 별도 서버 없이 쓰는 디스크 기반 데이터베이스다. `sqlite3`는 DB-API 2.0을 따른다. 선택 모듈이라 배포판에 없을 수 있다.

모듈 튜토리얼의 순서는 다음과 같다.

1. `sqlite3.connect("tutorial.db")`로 연결한다. 파일이 없으면 만든다.
2. `con.cursor()`로 커서를 만든다.
3. `cur.execute("CREATE TABLE movie(title, year, score)")`로 테이블을 만든다. SQLite는 열 타입을 생략할 수 있다.
4. `INSERT` 뒤 `con.commit()`으로 트랜잭션을 저장한다.
5. `SELECT` 뒤 `fetchone()` 또는 `fetchall()`로 행을 읽는다.
6. 여러 행은 `executemany`와 `?` 자리표시자로 넣는다. SQL 주입을 피하려고 문자열 형식 대신 자리표시자를 쓰라고 문서가 강조한다.
7. 쿼리 결과를 `for`로 돌 수도 있다.
8. `con.close()`로 연결을 닫는다.

## itertools와 functools

`itertools`는 효율적인 반복을 위한 이터레이터를 만든다. 학습자가 먼저 볼 함수는 다음과 같다.

- `chain`: 여러 이터러블을 이어 돈다
- `islice`: 슬라이스처럼 일부만 꺼낸다
- `count`, `cycle`, `repeat`: 무한 또는 반복 이터레이터
- `groupby`: 키가 같은 연속 구간을 묶는다. 미리 같은 키끼리 모아 두어야 한다
- `product`, `permutations`, `combinations`: 곱집합, 순열, 조합

`functools.lru_cache`는 함수 호출 결과를 캐시한다. 기본 `maxsize`는 128이고, `maxsize=None`이면 크기 제한이 없는 `cache`와 비슷하다. `partial`은 일부 인자를 고정한 호출 가능 객체를 만든다. `partial(int, base=2)`는 2진 변환이다. 데코레이터를 만들 때는 감싼 함수의 메타데이터를 지키려고 `wraps`를 쓴다. `reduce`는 이터러블을 왼쪽부터 접는다.

## logging과 unittest

라이브러리와 애플리케이션이 같은 로깅 API를 쓰므로, 앱 로그에 서드파티 모듈 메시지를 함께 넣을 수 있다. 모듈에서는 `logger = logging.getLogger(__name__)`를 두고, 진입점에서 `logging.basicConfig(filename='myapp.log', level=logging.INFO)`처럼 설정하는 예가 레퍼런스에 있다. 튜토리얼 성격의 설명은 Basic Tutorial, Advanced Tutorial, Logging Cookbook에 있다.

`unittest`는 테스트 픽스처, 테스트 케이스, 스위트, 러너를 지원한다. `TestCase`를 상속하고, 이름이 `test`로 시작하는 메서드가 테스트다. `assertEqual`, `assertTrue`, `assertFalse`, `assertRaises`로 검사한다. `setUp`과 `tearDown`은 각 테스트 전후에 실행된다. `unittest.main()`으로 실행한다. 생산 환경에서는 CI에서 테스트를 돌리라고 권한다.

## 펼치지 않은 범위

- 내장 함수와 표준 타입 메서드의 시그니처 전체
- `pathlib`의 순수 경로·구체 경로 메서드 전체
- `json`의 `JSONEncoder`/`JSONDecoder` 하위 클래스화
- `csv` 방언과 형식 매개변수 전체
- `argparse` 레퍼런스의 하위 명령, FileType, 약어 매칭 세부
- `subprocess`의 `Popen` 생성자 인자 전체와 보안 고려 사항 절
- `collections.abc`, `UserDict` 계열, `Counter`의 산술 연산
- `dataclasses.field` 옵션 전체, `typing`의 제네릭·Protocol·TypedDict 전문
- `sqlite3` 레퍼런스, how-to, 트랜잭션 설명 전문
- `itertools`·`functools`의 나머지 함수, 로깅 핸들러와 설정, `unittest.mock`
- `asyncio`, `multiprocessing`, `tkinter`, 네트워킹 모듈의 본문. 학습 첫 단계에서 공식 튜토리얼이 본문으로 다루지 않는 주제다
