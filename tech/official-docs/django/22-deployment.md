# 배포

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/howto/deployment/
- https://docs.djangoproject.com/en/6.1/howto/deployment/wsgi/
- https://docs.djangoproject.com/en/6.1/howto/deployment/asgi/
- https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/
- https://docs.djangoproject.com/en/6.1/howto/static-files/
- https://docs.djangoproject.com/en/6.1/howto/error-reporting/
- https://docs.djangoproject.com/en/6.1/intro/tutorial01/

Django의 지름길은 사이트를 쉽게 배포할 수 있을 때 쓸모가 있다. 배포 방법은 구조와 요구에 따라 많고, 그 선택 자체는 Django 안내의 범위 밖이라고 배포 문서가 적는다. Django는 웹 서버가 필요하고, 대부분의 웹 서버는 Python을 직접 말하지 않으므로 WSGI 또는 ASGI 인터페이스가 필요하다. `runserver`는 운영용이 아니다.

WSGI는 웹 서버와 애플리케이션 사이의 주요 Python 표준이지만 동기 코드만 지원한다. ASGI는 비동기 기능을 쓸 수 있는 표준이다. 정적 파일 제공과 오류 보고도 배포 때 정한다. 운영 전에 배포 점검표를 본다.

## WSGI와 ASGI

`startproject`는 `<project>/wsgi.py`와 `<project>/asgi.py`에 `application` 호출 가능 객체를 만든다. WSGI·ASGI 서버는 설정에서 이 객체의 경로를 읽는다. 개발 서버는 `WSGI_APPLICATION` 또는 `ASGI_APPLICATION`을 본다.

배포 문서가 시작 안내를 제공하는 WSGI 서버는 Granian, Gunicorn, uWSGI, Apache와 `mod_wsgi`다. ASGI 서버는 Daphne, Granian, Hypercorn, Uvicorn이다. 설정 모듈은 서버 쪽에서 `DJANGO_SETTINGS_MODULE`로 맞춘다. WSGI·ASGI 미들웨어로 서버와 Django 사이에 처리를 넣을 수 있다.

## 배포 점검표

인터넷은 적대적인 환경이다. 배포 전에 보안, 성능, 운영 관점에서 설정을 본다. 어떤 보안 기능은 항상 켜져 있고, 어떤 것은 개발에 불편하거나 항상 맞지 않아 선택이다. HTTPS 강제와 캐시가 그런 예다. 소스 코드를 공개하면 개발용 설정만 공개하고, 운영 설정은 비공개 모듈에 두는 방식이 흔하다.

먼저 운영 설정으로 `python manage.py check --deploy`를 실행한다. `runserver` 대신 운영 WSGI 또는 ASGI 서버로 바꾼다.

반드시 맞출 설정:

- `SECRET_KEY`: 크고 무작위이며 비밀. 운영 키를 다른 곳에 쓰지 않고, 소스 관리에 넣지 않는다. 환경 변수나 파일에서 읽는다. 교체 중에는 `SECRET_KEY_FALLBACKS`를 쓰고, 옛 키는 제때 뺀다
- `DEBUG`: 운영에서 절대 켜지 않는다. 소스 일부, 지역 변수, 설정, 라이브러리 정보가 샌다

환경마다 달라지는 설정:

- `ALLOWED_HOSTS`: `DEBUG = False`이면 필수
- `CACHES`, `DATABASES`: 운영 값
- `MAILERS`와 관련 메일 설정. 6.1은 `MAILERS`를 새로 두었고, 옛 `EMAIL_*`는 폐기 예정이다
- `STATIC_ROOT`와 `STATIC_URL`: `collectstatic` 후 웹 서버가 제공
- `MEDIA_ROOT`와 `MEDIA_URL`: 업로드 파일

HTTPS: `CSRF_COOKIE_SECURE`, `SESSION_COOKIE_SECURE`, SSL 리다이렉트, HSTS.

성능: 세션 엔진, `CONN_MAX_AGE`, 캐시된 템플릿 로더 등.

오류 보고: `LOGGING`, `ADMINS`와 `MANAGERS`. `DEBUG`가 `False`이면 500 오류를 메일로 보낼 수 있다. 기본 오류 뷰의 템플릿 `404.html`, `500.html` 등을 프로젝트에 둘 수 있다.

## 정적 파일과 업로드

개발 중 `runserver`의 정적 파일 제공은 운영에 쓰지 않는다. `collectstatic`으로 `STATIC_ROOT`에 모으고 웹 서버나 저장소가 제공한다. 업로드는 정적 파일과 분리한다. [14-static-files.md](14-static-files.md)를 본다.

## 이 노트에서 이어서 볼 노트

- 보안: [19-security.md](19-security.md)
- 설정: [15-settings-and-apps.md](15-settings-and-apps.md)

Granian, Gunicorn, uWSGI, mod_wsgi, Daphne, Hypercorn, Uvicorn 각각의 설치·설정 예, Apache에서 Django 사용자 DB로 인증하는 방법, 오류 메일 보고의 필터 세부는 이 노트에서 펼치지 않았다.
