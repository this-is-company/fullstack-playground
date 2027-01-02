# Python 학습 노트

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/
- https://docs.python.org/3/
- https://docs.python.org/3/tutorial/index.html
- https://docs.python.org/3/using/index.html
- https://docs.python.org/3/library/index.html
- https://docs.python.org/3/installing/index.html
- https://packaging.python.org/en/latest/

이 폴더는 Python 공식 문서만 다룬다. Django 문서는 [../django/](../django/)에 따로 있다. 확인 시점 문서 표기는 Python 3.15.3 documentation이다. Python Software Foundation이 공개하는 공식 문서다.

이 폴더는 설치와 사용, 튜토리얼 수준의 언어 사용, 학습자가 쓰는 표준 라이브러리, 공식 문서가 가르치는 패키징 기초를 한국어 공부 노트로 정리한다. 공식 페이지를 통째로 옮기지 않았다.

주간 변경 확인 때 다시 읽을 공식 주소:

- https://docs.python.org/
- https://docs.python.org/3/
- https://docs.python.org/3/tutorial/index.html
- https://docs.python.org/3/using/index.html
- https://docs.python.org/3/using/cmdline.html
- https://docs.python.org/3/using/unix.html
- https://docs.python.org/3/using/windows.html
- https://docs.python.org/3/using/mac.html
- https://docs.python.org/3/library/index.html
- https://docs.python.org/3/installing/index.html
- https://docs.python.org/3/tutorial/venv.html
- https://packaging.python.org/en/latest/
- https://www.python.org/downloads/

## 파일

| 파일 | 공부하는 것 |
| --- | --- |
| [01-docs.md](01-docs.md) | 문서 홈의 구역, 튜토리얼의 독자, Python 3.15에서 학습자가 알아야 할 변경 |
| [02-install.md](02-install.md) | Unix·Windows·macOS 설치, 명령줄과 환경 변수, 편집기 |
| [03-interpreter.md](03-interpreter.md) | 인터프리터 호출, 대화형 모드, 인코딩, 대화형 셸 부록 |
| [04-language-basics.md](04-language-basics.md) | 계산기, 수, 문자열, 리스트, 피보나치 첫 프로그램 |
| [05-control-flow.md](05-control-flow.md) | `if`, `for`, `range`, `match`, 함수, PEP 8 |
| [06-data-structures.md](06-data-structures.md) | 리스트 메서드, 컴프리헨션, 튜플, 집합, 딕셔너리, 반복 |
| [07-modules.md](07-modules.md) | 모듈, 검색 경로, 패키지, 지연 가져오기 |
| [08-input-output.md](08-input-output.md) | f-string, 파일, JSON |
| [09-errors.md](09-errors.md) | 문법 오류, 예외 처리, `finally`, `with`, `ExceptionGroup` |
| [10-classes.md](10-classes.md) | 스코프, 클래스, 상속, 반복자, 제너레이터 |
| [11-stdlib-tour.md](11-stdlib-tour.md) | 튜토리얼 10·11장의 표준 라이브러리 둘러보기 |
| [12-stdlib-learner.md](12-stdlib-learner.md) | pathlib, json, csv, argparse, subprocess, collections, dataclasses, typing, sqlite3 등 |
| [13-packaging.md](13-packaging.md) | 가상 환경, pip, 모듈 설치, 패키지 배포 기초 |
| [14-tutorial-remaining.md](14-tutorial-remaining.md) | 다음에 읽을 문서, 대화형 편집, 부동소수점 |

이전의 짧은 파일 `02-language.md`는 위 학습 노트로 바꿨다.

## 펼치지 않은 범위

요청한 주제는 설치, 튜토리얼, 학습자용 표준 라이브러리, 패키징 기초를 중심으로 펼쳤다. 공식 페이지를 통째로 옮기지는 않았다. 아직도 본문을 노트에 옮기지 않은 공식 자료는 다음과 같다.

- 언어 레퍼런스 전문, C API, Extending and Embedding. 학습자가 모듈과 프로그램을 읽고 쓰는 범위 밖이다.
- 표준 라이브러리 레퍼런스의 모든 모듈. 튜토리얼이 소개한 모듈과 학습자가 자주 쓰는 모듈만 사용법 중심으로 적었다.
- What's New의 PEP별 전문, 제거·deprecated 목록 전체. 학습에 직접 닿는 변경만 [01-docs.md](01-docs.md)에 적었다.
- Unix 소스 빌드의 configure 옵션 전체, 사용자 지정 OpenSSL 빌드. 설치 학습에 필요한 명령만 적었다.
- Windows 설치 관리자의 태그 매칭, 프록시, 인덱스 서명, 임베더블 패키지, nuget 패키지 세부. 학습 설치에 필요한 기본 사용만 적었다.
- Android·iOS 임베딩 절차. 데스크톱 학습 설치와 다르다.
- 패키징 사용자 가이드의 명세, Pipenv 외의 의존성 도구, 신뢰할 수 있는 게시(Trusted Publishing) 설정.
- FAQ, Deprecations, Global module index, Glossary 전문.
- Topic guides의 개별 how-to 전체. argparse 튜토리얼만 명령줄 파싱 학습에 썼다.
