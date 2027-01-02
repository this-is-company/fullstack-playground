# Django 설치

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/intro/install/
- https://docs.djangoproject.com/en/6.1/topics/install/
- https://docs.djangoproject.com/en/6.1/faq/install/
- https://www.djangoproject.com/download/
- https://docs.djangoproject.com/en/6.1/intro/tutorial01/

빠른 설치 안내는 소개를 따라갈 최소 설치를 다루고, 전체 설치 안내는 모든 경우를 다룬다. 쓰는 Django 버전에 맞는 문서를 보라고 한다.

## Python

Django는 Python 웹 프레임워크라서 Python이 필요하다. Python에는 SQLite가 들어 있으므로 처음에는 데이터베이스를 따로 준비하지 않아도 된다. Python은 [https://www.python.org/downloads/](https://www.python.org/downloads/) 또는 운영체제 패키지 관리자로 받는다. 셸에서 `python`을 실행해 설치를 확인한다. Windows 설치는 How to install Django on Windows를 보라고 전체 안내가 적는다.

확인 시점 Django 6.1이 지원하는 Python은 3.12, 3.13, 3.14, 3.15(6.1.3부터)다. FAQ는 최신 Python 3를 권한다. 튜토리얼 1편은 `python -m django --version`으로 설치와 버전을 확인하라고 한다. 설치되어 있지 않으면 `No module named django`가 나온다.

## 데이터베이스

PostgreSQL, MariaDB, MySQL, Oracle처럼 서버가 있는 엔진을 쓸 때만 이 단계가 필요하다. 개발용으로는 별도 웹 서버나 데이터베이스 서버가 없어도 된다. Django는 가벼운 개발 서버 `runserver`를 포함하고, 기본 데이터베이스는 SQLite다. 운영에서는 PostgreSQL을 권하며, MariaDB, MySQL, SQLite, Oracle을 공식 지원한다.

작은 프로젝트나 배포하지 않을 것이면 SQLite가 편하다. 다만 SQLite는 다른 데이터베이스와 차이가 많으므로, 규모가 있는 작업은 운영과 같은 데이터베이스로 개발하라고 한다. SQLite가 아니면 해당 Python 바인딩이 필요하다.

- PostgreSQL: `psycopg` 또는 `psycopg2`
- MySQL·MariaDB: `mysqlclient` 같은 DB API 드라이버
- Oracle: `oracledb`. 지원 버전은 Oracle 백엔드 노트를 본다.

`DATABASES`의 `default`에서 `ENGINE`은 `django.db.backends.sqlite3`, `postgresql`, `mysql`, `oracle` 등이다. SQLite의 `NAME`은 파일의 절대 경로이며, 기본값 `BASE_DIR / 'db.sqlite3'`는 프로젝트 폴더에 파일을 둔다. SQLite가 아니면 `USER`, `PASSWORD`, `HOST` 등이 필요하다. `migrate`로 테이블을 만들 것이면 Django 사용자에게 테이블 생성·변경 권한이 있어야 하고, 테스트를 돌리려면 테스트 데이터베이스를 만들 권한도 필요하다.

## Django 설치

빠른 안내는 세 가지를 적는다. 공식 릴리스, 운영체제 배포판 패키지, 개발 버전이다. 대부분에게는 공식 릴리스가 맞다. 개발 버전은 최신 기능을 쓰려는 사람이 쓰고, 서드파티 패키지는 안정 릴리스보다 개발 버전과 덜 맞을 수 있다. 공식 릴리스나 배포판을 쓰면 문서에 `new in development version`으로 표시된 기능은 동작하지 않을 수 있다.

권장 방법은 pip다. 배포판의 pip가 오래되었으면 설치가 실패할 수 있다. 가상 환경(`venv`)은 시스템 전역 설치보다 실용적이고, 관리자 권한 없이 패키지를 넣을 수 있다. 가상 환경을 만들고 활성화한 뒤 다음을 실행한다.

```bash
python -m pip install Django
```

Windows에서는 `py -m pip install Django`다. 다운로드 페이지가 확인 시점에 안내하는 고정 버전 설치는 `Django==6.1.4`다.

배포판 패키지는 의존성 설치와 업그레이드 경로를 주는 경우가 많지만, 최신 Django인 경우는 드물다.

개발 버전은 Git이 필요하고 `git clone https://github.com/django/django.git` 후 가상 환경에서 `python -m pip install -e django/`로 설치한다. 갱신은 `django` 디렉터리에서 `git pull`이다. 개발 타임라인과 다가오는 릴리스 노트를 보라고 한다.

## 설치 확인

Python 프롬프트에서 다음을 실행한다.

```python
import django
print(django.get_version())
```

확인 시점 출력 예는 `6.1`이다. 다른 버전이 설치되어 있을 수 있다.

## Apache와 운영 서버

실험만 할 때는 Apache를 건너뛰어도 된다. 운영에서는 Apache와 `mod_wsgi`를 쓸 수 있고, `mod_wsgi`는 임베디드 모드와 데몬 모드가 있다. uWSGI와 nginx 조합도 되고, Django는 WSGI(PEP 3333)를 따르므로 여러 서버에서 돈다. 운영 배포의 본문은 [22-deployment.md](22-deployment.md)에 있다.

## 이 노트에서 이어서 볼 노트

- 첫 프로젝트: [04-project-and-app.md](04-project-and-app.md)
- Windows 전용 설치 안내, 배포판별 노트, 데이터베이스 백엔드별 세부 노트는 설치 페이지가 주소를 안내하지만 이 노트에서 본문을 펼치지 않았다.
