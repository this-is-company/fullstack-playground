# Python 공식 문서의 구성

확인일: 2027-01-02

공식 출처:

- https://docs.python.org/
- https://docs.python.org/3/
- https://docs.python.org/3/tutorial/index.html
- https://docs.python.org/3/tutorial/appetite.html
- https://docs.python.org/3/whatsnew/3.15.html
- https://www.python.org/downloads/

문서 홈 [https://docs.python.org/](https://docs.python.org/)는 현재 문서로 [https://docs.python.org/3/](https://docs.python.org/3/)에 연결된다. 확인 시점 표기는 Python 3.15.3 documentation이다. Python Software Foundation이 공개하는 공식 문서다.

[https://www.python.org/downloads/](https://www.python.org/downloads/)의 활성 릴리스 표에서 Python 3.15는 bugfix 상태이고, 첫 공개일은 2026-10-09, 지원 종료는 2031-10이다. 확인 시점에 목록에 오른 최신 3.15 릴리스는 2026-12-08의 Python 3.15.3이다.

## 문서 홈의 구역

- What's New: Python 3.15의 변경과 Python 2.0 이후의 What's New
- Tutorial: 문법과 기능의 둘러보기. 여기서 시작한다
- Built-ins reference: 내장 함수와 클래스
- Library reference: 표준 라이브러리 모듈
- Language reference: 문법과 언어 요소
- Python setup and usage: 설치, 설정, 사용
- Topic guides, Installing Python modules, Extending and embedding, Python's C API
- FAQs, Deprecations
- Global module index, General index, Glossary, 전체 목차

문서 홈은 그 밖에 개발자 가이드, Python Packaging User Guide, 오디오·영상 강연, PEP 목록, 정적 타이핑 안내를 다른 자료로 둔다.

튜토리얼은 표준 객체와 모듈은 Built-ins와 Library reference에서, 언어의 형식 정의는 Language reference에서, C/C++ 확장은 Extending and embedding과 C API에서 찾으라고 안내한다.

## 튜토리얼의 독자와 범위

[The Python Tutorial](https://docs.python.org/3/tutorial/index.html)은 프로그래밍은 알지만 Python은 처음인 사람을 대상으로 한다. 모든 기능을 다루지 않고, 언어의 스타일을 익히게 하는 기능을 소개한다. 읽고 나면 모듈과 프로그램을 읽고 쓸 수 있고, 표준 라이브러리를 더 배울 준비가 된다고 적는다.

목차는 인터프리터 사용, 비공식 소개, 제어 흐름, 자료구조, 모듈, 입출력, 오류와 예외, 클래스, 표준 라이브러리 둘러보기, 가상 환경과 패키지, 대화형 편집, 부동소수점, 부록으로 이어진다.

[Whetting Your Appetite](https://docs.python.org/3/tutorial/appetite.html)은 자동화할 일이 생겼을 때 Python이 맞는 언어라고 설명한다. 셸 스크립트보다 구조가 있고, C보다 오류 검사가 많으며, 리스트와 딕셔너리를 기본 자료형으로 제공한다. 인터프리터 방식이라 컴파일과 링크가 없고 대화형으로 시험할 수 있다. 이름은 Monty Python's Flying Circus에서 왔고 파충류와는 관계가 없다.

## Python 3.15에서 학습자가 먼저 볼 변경

[What's new in Python 3.15](https://docs.python.org/3/whatsnew/3.15.html)는 3.15가 2026-10-09에 공개되었다고 적는다. 같은 글이 꼽는 큰 변경 가운데 학습 노트와 이어지는 것은 다음과 같다.

- PEP 810의 명시적 지연 가져오기. 튜토리얼 모듈 장에 `lazy import`가 나온다
- PEP 814의 내장 `frozendict`
- PEP 661의 `sentinel`
- PEP 686. 텍스트 기본 인코딩이 UTF-8이다
- PEP 798. 컴프리헨션 안의 언패킹
- 표준 라이브러리의 프로파일링 패키지와 Tachyon
- 실험적 JIT의 개선, 오류 메시지 개선

이 노트는 위 목록을 What's New 전문으로 펼치지 않았다. 각 기능의 사용은 해당 튜토리얼·라이브러리 노트에서 다룬다.

## 이 폴더가 따라가는 학습 순서

1. 설치와 인터프리터 사용
2. 튜토리얼 3장부터 9장까지의 언어 사용
3. 튜토리얼 10·11장과 학습자가 쓰는 표준 라이브러리
4. 가상 환경, pip, 패키징 기초

## 펼치지 않은 범위

언어 레퍼런스, C API, Extending and Embedding, FAQ, Deprecations, Glossary 전문은 이 노트에서 본문을 열지 않았다. What's New의 PEP별 절과 제거 목록 전체도 펼치지 않았다.
