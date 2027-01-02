# 가상 환경과 패키징 기초

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/3/tutorial/venv.html
- https://docs.python.org/3/installing/index.html
- https://docs.python.org/3/library/venv.html
- https://packaging.python.org/en/latest/
- https://packaging.python.org/en/latest/tutorials/installing-packages/
- https://packaging.python.org/en/latest/tutorials/packaging-projects/
- https://packaging.python.org/en/latest/tutorials/managing-dependencies/

Python 공식 문서 홈은 패키징 자료로 Python Packaging User Guide를 안내한다. Installing Python modules 페이지는 설치를 다루고, 자기 프로젝트를 만들고 공유하는 방법은 패키징 사용자 가이드를 보라고 적는다. 패키징 사용자 가이드 홈의 마지막 갱신 표시는 2026-12-24다.

패키징 가이드에서 “package”는 설치하는 소프트웨어 묶음, 곧 배포판을 가리킨다. 소스에서 import하는 패키지와는 다른 뜻이다.

## 왜 가상 환경인가

애플리케이션은 표준 라이브러리에 없는 패키지를 쓰고, 특정 버전이 필요할 수 있다. 한 Python 설치가 모든 애플리케이션의 요구를 맞추지 못할 수 있다. 애플리케이션 A가 모듈 1.0을, B가 2.0을 요구하면 충돌한다.

가상 환경은 특정 Python 버전과 추가 패키지를 담은 독립 디렉터리 트리다. A와 B가 서로 다른 가상 환경을 쓰면, B의 라이브러리를 올려도 A는 영향받지 않는다.

`venv` 모듈 문서는 가상 환경을 다음처럼 설명한다.

- 프로젝트에 필요한 인터프리터, 라이브러리, 바이너리를 담는다. 기본으로 다른 가상 환경과 운영체제에 설치된 패키지와 격리된다.
- 디렉터리에 들어 있다. 관례 이름은 프로젝트 안의 `.venv` 또는 `venv`, 또는 `~/.virtualenvs` 같은 모음 디렉터리다.
- Git 같은 소스 관리에 넣지 않는다.
- 지우고 다시 만들 수 있어야 한다. 프로젝트 코드를 환경 안에 두지 않는다.
- 옮기거나 복사하는 대상으로 보지 않는다. 대상 위치에서 다시 만든다.

`venv`는 Android, iOS, WASI에서 지원하지 않는다.

## 가상 환경 만들기

`python -m venv tutorial-env`는 디렉터리를 만들고, 그 안에 인터프리터 복사본과 지원 파일을 둔다. 명령에 쓴 Python 버전이 환경의 버전이 된다. `python3.12 -m venv`이면 3.12다.

튜토리얼은 디렉터리 이름으로 `.venv`를 흔히 쓴다고 적는다. 셸에서 보통 숨겨지고, 존재하는 이유가 이름에 드러나며, 일부 도구의 `.env` 환경 변수 파일과 이름이 겹치지 않는다.

`venv`는 대상 디렉터리에 `pyvenv.cfg`를 두고, `home` 키에 명령을 실행한 Python 설치를 가리킨다. `bin`(Windows는 `Scripts`)에 Python 실행 파일의 복사 또는 심볼릭 링크를 두고, `lib/pythonX.Y/site-packages`(Windows는 `Lib\site-packages`)를 만든다.

활성화:

```text
# Windows
tutorial-env\Scripts\activate

# Unix 또는 macOS
source tutorial-env/bin/activate
```

`activate`는 bash용이다. csh와 fish는 `activate.csh`, `activate.fish`를 쓴다. Unix에서 `source`를 쓰는 이유는 현재 셸에 환경 변수를 남기기 위해서다. Windows는 `source`를 쓰지 않고 활성화 스크립트를 직접 실행한다.

활성화하면 프롬프트가 환경 이름을 보여 주고, `python`이 그 환경의 설치를 가리킨다. 활성화된 가상 환경은 `PYTHONPATH`를 바꾸지 않는다. 경로에 환경의 Python 버전과 맞지 않는 코드가 있으면 예상 밖 결과가 날 수 있으므로, bash에서는 `PYTHONPATH`를 해제하는 것이 좋다. 비활성화는 `deactivate`다.

`venv`의 주요 옵션:

- `--system-site-packages`: 시스템 site-packages에 접근하게 한다
- `--symlinks` / `--copies`: 심볼릭 링크 또는 복사를 시도한다
- `--clear`: 이미 있는 디렉터리 내용을 지우고 만든다
- `--upgrade`: 기존 환경을 새 Python으로 올린다
- `--without-pip`: pip를 넣지 않는다
- `--prompt`: 활성화 프롬프트 문자열
- `--upgrade-deps`: 환경의 pip 등을 올린다

3.5부터 가상 환경 생성에는 `venv`를 권한다. `virtualenv`는 서드파티 대안이자 `venv`의 전신이다.

## pip로 패키지 관리

pip는 선호하는 설치 프로그램이고, 기본 Python 바이너리 설치에 포함된다. 기본으로 Python Package Index(PyPI)에서 패키지를 받는다. PyPI는 공개 저장소다. Python Packaging Authority(PyPA)는 표준 패키징 도구와 메타데이터·파일 형식 표준을 유지한다.

POSIX 예제는 가상 환경을 전제로 한다. 패키징 가이드는 명령줄에서 Python과 pip가 되는지 먼저 확인하라고 한다. Unix/macOS는 `python3 --version`과 `python3 -m pip --version`, Windows는 `py --version`과 `py -m pip --version`이다.

튜토리얼 12장의 pip 사용:

```text
python -m pip install novas
python -m pip install requests==2.6.0
python -m pip install --upgrade requests
python -m pip uninstall requests
python -m pip show requests
python -m pip list
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt
```

같은 버전을 다시 설치하면 pip는 이미 설치되어 있음을 보고 아무 일도 하지 않는다. 올리려면 `--upgrade`를 명시한다. `freeze` 출력은 `pip install`이 기대하는 형식이다. `requirements.txt`를 버전 관리에 넣고 애플리케이션과 함께 배포하는 것이 흔한 관례다.

설치 가이드의 버전 지정:

```text
python -m pip install SomePackage==1.0.4
python -m pip install "SomePackage>=1.0.4"
```

비교 연산자가 셸에 해석되므로 따옴표로 감싼다. 패키징 가이드는 범위 지정 `"SomeProject>=1,<2"`와 호환 릴리스 `"SomeProject~=1.4.2"`도 보여 준다. `~=1.4.2`는 `==1.4.*`이면서 `>=1.4.2`인 버전을 뜻한다.

pip가 없으면 `python -m ensurepip --default-pip`를 먼저 시도한다. 그래도 안 되면 패키징 가이드는 get-pip.py를 안내하지만, 운영체제 패키지 관리자가 관리하는 Python에는 쓰지 말라고 경고한다. pip는 최신으로 올려 두라고 한다: `python -m pip install --upgrade pip`.

## 설치 가이드의 자주 묻는 작업

- 현재 사용자만: `python -m pip install --user`
- 과학 계산 패키지: 이진 의존성이 복잡해 pip로 바로 설치하기 어려울 수 있고, 다른 설치 방법이 더 쉬울 때가 있다
- 여러 Python 버전: POSIX는 `python3.14 -m pip install SomePackage`, Windows는 `py -3.14 -m pip install SomePackage`

Linux의 시스템 Python에 pip로 설치하면 root가 필요하고, 시스템 패키지 관리자와 충돌할 수 있다. 가상 환경이나 사용자별 설치가 낫다.

예전에는 확장 모듈을 소스에서 컴파일하는 일이 많았다. wheel과 PyPI의 wheel 공개로, 미리 빌드된 확장을 설치하는 경우가 늘었다. pip는 호환 wheel이 있으면 sdist보다 wheel을 선호한다. wheel이 없으면 로컬에서 wheel을 빌드하고 캐시한다.

패키징 가이드의 추가 설치 경로:

- VCS: `python -m pip install -e "SomeProject @ git+https://git.repo/some_pkg.git"`
- 다른 인덱스: `--index-url`, `--extra-index-url`
- 로컬 소스: `pip install -e <path>`는 개발 모드, `pip install <path>`는 일반 설치
- 로컬 아카이브 또는 `--no-index --find-links`
- 사전 배포판: `--pre`
- extras: `SomePackage[PDF]`

## 애플리케이션 의존성

패키징 가이드의 의존성 튜토리얼은 협업 프로젝트에 Pipenv를 소개한다. pip만으로도 개인 사용에는 충분한 경우가 많다고 적는다. `pipenv install requests`는 패키지를 설치하고 `Pipfile`을 만든다. 스크립트는 `pipenv run python main.py`로 실행한다. 다른 의존성 도구 목록은 가이드의 Other Tools 절에 있다.

## 패키지 배포 기초

패키징 튜토리얼은 간단한 import 패키지를 만들고, 빌드하고, PyPI에 올리는 순서를 보여 준다. 예제 이름은 다른 사람과 겹치지 않게 사용자 이름을 붙인다. 명령줄 도구로 설치되게 하려면 별도 가이드를 보라고 한다.

권장 구조는 `src` 레이아웃이다.

```text
packaging_tutorial/
├── LICENSE
├── pyproject.toml
├── README.md
├── src/
│   └── example_package_YOUR_USERNAME_HERE/
│       ├── __init__.py
│       └── example.py
└── tests/
```

배포 이름에 하이픈이 있으면 가져오기 패키지 디렉터리에서는 밑줄로 바꾼다. `__init__.py`가 있으면 일반 패키지로 가져올 수 있다. 비어 있어도 된다. 이름공간 패키지는 고급 주제라 입문 튜토리얼은 다루지 않는다.

pip와 `build`는 소스를 배포판으로 바꾸지 않는다. 그 일은 빌드 백엔드가 한다. 튜토리얼 기본 백엔드는 Hatchling이고, Setuptools, Flit, PDM 등 `[project]` 테이블을 지원하는 백엔드도 같다고 한다. `pyproject.toml`의 `[build-system]`에 `requires`와 `build-backend`를 적는다.

`[project]`의 주요 필드:

- `name`: 배포 이름. 문자, 숫자, `.`, `_`, `-`만 쓰고 PyPI에서 아직 쓰이지 않아야 한다
- `version`
- `authors` / `maintainers`
- `description`: 한 문장 요약
- `readme`: 보통 `README.md`
- `requires-python`
- `classifiers`: 최소한 지원 Python 버전과 운영체제
- `license`: SPDX 라이선스 표현
- `license-files`
- `[project.urls]`: 홈페이지, 이슈 트래커 등

모든 배포 아카이브에는 라이선스가 있어야 한다. `python -m pip install --upgrade build` 뒤 `python -m build`를 `pyproject.toml`이 있는 디렉터리에서 실행하면 `dist/`에 `.whl`과 `.tar.gz`가 생긴다. `.tar.gz`는 소스 배포, `.whl`은 빌드된 배포다. 소스 배포는 항상 올리고, 호환 플랫폼의 빌드 배포도 제공하라고 한다.

튜토리얼은 실제 PyPI가 아니라 TestPyPI에 올린다. TestPyPI 계정과 API 토큰을 만든 뒤 `twine upload --repository testpypi dist/*`로 올린다. 설치 확인은 `--index-url https://test.pypi.org/simple/`와 `--no-deps`를 쓴다. TestPyPI는 시험용이며 패키지와 계정을 주기적으로 지운다. 실제 배포는 pypi.org 계정으로 `twine upload dist/*`를 쓴다. CI/CD로 게시할 때는 장기 API 토큰 대신 Trusted Publishing을 권한다. PyPI는 로컬 버전 식별자를 허용하지 않는다.

## 펼치지 않은 범위

- Packaging User Guide의 개요·흐름, 명세, 용어집, 토론 문서 전체
- pip 레퍼런스 가이드와 버전 지정 명세 전문
- Hatchling·setuptools·Flit·PDM의 백엔드별 고급 설정
- 명령줄 도구로 배포하는 가이드
- Trusted Publishing의 GitHub Actions 설정 절차
- Pipenv 외 의존성 도구의 사용법
- `venv` API로 환경을 코드에서 만드는 방법
