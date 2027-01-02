# 설정, 앱 구성, 관리 명령

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/settings/
- https://docs.djangoproject.com/en/6.1/ref/settings/
- https://docs.djangoproject.com/en/6.1/ref/applications/
- https://docs.djangoproject.com/en/6.1/ref/django-admin/
- https://docs.djangoproject.com/en/6.1/howto/custom-management-commands/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/

설정 파일은 Django 설치의 모든 구성을 담는다.

## 설정 파일

설정 파일은 모듈 수준 변수가 있는 Python 모듈이다.

```python
ALLOWED_HOSTS = ["www.example.com"]
DEBUG = False
DEFAULT_FROM_EMAIL = "webmaster@example.com"
```

`DEBUG`를 `False`로 두면 `ALLOWED_HOSTS`도 제대로 넣어야 한다. Python 모듈이므로 문법 오류가 있으면 안 되고, 값을 동적으로 만들 수 있으며, 다른 설정 파일에서 가져올 수 있다.

Django에게 어떤 설정을 쓰는지 알려면 환경 변수 `DJANGO_SETTINGS_MODULE`을 Python 경로 문법으로 둔다. 예: `mysite.settings`. `django-admin`은 환경 변수를 한 번 두거나, 실행할 때마다 설정 모듈을 넘길 수 있다. `manage.py`는 프로젝트의 설정을 기본으로 쓴다. 운영 WSGI에서는 서버 설정이 이 변수를 정한다.

기본 설정이 있다. 바꾼 설정만 보려면 `diffsettings`를 쓴다. 코드에서는 `from django.conf import settings`로 읽는다. 실행 중에 설정을 바꾸는 것은 권장 사용이 아니며, 문서가 제한을 적는다. `SECRET_KEY`는 비밀로 둔다.

자기 설정을 모듈 수준 이름으로 추가할 수 있다. Django 접두와 겹치지 않게 대문자 이름을 쓴다. 독립 스크립트에서 Django를 쓰려면 `DJANGO_SETTINGS_MODULE` 또는 `settings.configure()`가 필요하고, `django.setup()`을 호출한다.

자주 만지는 설정: `INSTALLED_APPS`, `MIDDLEWARE`, `DATABASES`, `TEMPLATES`, `STATIC_URL`, `STATIC_ROOT`, `MEDIA_URL`, `MEDIA_ROOT`, `ROOT_URLCONF`, `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, `TIME_ZONE`, `LANGUAGE_CODE`, `USE_I18N`, `USE_TZ`, `DEFAULT_AUTO_FIELD`, `CACHES`, `MAILERS`. 전체 목록은 설정 레퍼런스에 있다.

## 앱 구성

프로젝트는 설정 모듈로 정의되는 한 사이트이고, 앱은 재사용할 수 있는 기능 패키지다. `INSTALLED_APPS`에 앱 모듈 또는 `AppConfig`의 점 경로를 넣는다. 작성자는 `apps.py`의 `AppConfig`에 `name`, `label`, `verbose_name`, `default_auto_field`를 둔다. 사용자는 같은 앱을 두 설정의 서브클래스로 다른 `label`로 두 번 올리는 식의 구성을 할 수 있다. 레지스트리는 `django.apps.apps`이며, 모델 조회와 앱 이름 확인에 쓴다.

튜토리얼 기본 `INSTALLED_APPS`는 admin, auth, contenttypes, sessions, messages, staticfiles다. 필요 없으면 `migrate` 전에 빼도 된다.

## django-admin과 manage.py

`django-admin`은 프로젝트 밖에서도 쓰는 도구이고, `manage.py`는 그 프로젝트에 묶인 같은 도구다. `manage.py`는 `DJANGO_SETTINGS_MODULE`을 프로젝트 설정으로 맞춘다. `python manage.py help`로 명령 목록을 본다. 버전은 `python -m django --version`이다.

자주 쓰는 명령:

- 프로젝트·앱: `startproject`, `startapp`
- 개발 서버: `runserver`
- 검사: `check`, 배포 검사는 `check --deploy`
- 마이그레이션: `makemigrations`, `migrate`, `showmigrations`, `sqlmigrate`, `squashmigrations`, `optimizemigration`
- 셸: `shell`, 데이터베이스 셸: `dbshell`
- 데이터: `dumpdata`, `loaddata`, `flush`
- 정적 파일: `collectstatic`, `findstatic` (staticfiles)
- 테스트: `test`, `testserver`
- 번역: `makemessages`, `compilemessages`
- 사용자: `createsuperuser`, `changepassword` (auth)
- 캐시 테이블: `createcachetable`
- 설정 비교: `diffsettings`
- 기존 DB에서 모델: `inspectdb`
- 메일 시험: `sendtestemail`

앱이 명령을 더할 수 있다. 사용자 정의 명령은 앱의 `management/commands`에 모듈을 두고 `BaseCommand`를 상속해 `handle()`을 구현한다. 코드에서 명령을 실행하려면 `call_command()`를 쓴다.

## 이 노트에서 이어서 볼 노트

- 프로젝트 구조: [04-project-and-app.md](04-project-and-app.md)
- 배포 설정: [22-deployment.md](22-deployment.md)

설정 레퍼런스의 항목별 기본값과 설명 전체, `manage.py` 명령의 옵션 표 전체, 앱 레지스트리 초기화의 내부 단계는 이 노트에서 펼치지 않았다.
