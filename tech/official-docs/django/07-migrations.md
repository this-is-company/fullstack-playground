# 마이그레이션

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/migrations/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/ref/django-admin/

마이그레이션은 모델 변경(필드 추가, 모델 삭제 등)을 데이터베이스 스키마에 옮기는 Django의 방법이다. 대부분 자동이지만, 언제 만들고 언제 실행하는지와 흔한 문제는 알아야 한다.

## 명령

- `makemigrations`: 모델 변경으로 새 마이그레이션을 만든다
- `migrate`: 마이그레이션을 적용하거나 되돌린다
- `sqlmigrate`: 한 마이그레이션이 실행할 SQL을 보여 준다
- `showmigrations`: 프로젝트의 마이그레이션과 적용 여부를 나열한다

마이그레이션은 스키마의 버전 관리처럼 생각하면 된다. `makemigrations`는 커밋처럼 변경을 파일로 묶고, `migrate`는 그것을 데이터베이스에 적용한다. 앱의 `migrations` 디렉터리에 두고, 코드와 함께 버전 관리에 넣는다. 개발 기계에서 한 번 만들고, 동료 기계, 스테이징, 운영에서 같은 마이그레이션을 실행한다. 같은 데이터셋에서는 같은 결과가 나도록 설계되어 있다.

데이터베이스에 영향이 없는 옵션 변경도 마이그레이션이 생긴다. 필드 상태를 이력으로 다시 구성해야 하기 때문이다.

## 튜토리얼의 세 단계

기본 `INSTALLED_APPS`에는 admin, auth, contenttypes, sessions, messages, staticfiles가 있다. 이 중 일부는 테이블이 필요하므로 먼저 `migrate`한다. 적용된 마이그레이션은 `django_migrations` 테이블로 추적한다.

polls 모델을 켠 뒤:

```bash
python manage.py makemigrations polls
python manage.py migrate
```

모델 변경의 세 단계는 다음과 같다.

1. `models.py`에서 모델을 바꾼다
2. `makemigrations`로 마이그레이션을 만든다
3. `migrate`로 데이터베이스에 적용한다

만들고 적용하는 명령을 나눈 이유는, 마이그레이션을 버전 관리에 넣고 앱과 함께 배포하기 때문이다. `check`는 마이그레이션을 만들거나 데이터베이스를 건드리지 않고 문제를 검사한다.

`migrate`는 `INSTALLED_APPS`에 있는 앱의 마이그레이션만 실행한다. 기본 앱이 필요 없으면 `migrate` 전에 목록에서 빼도 된다.

## 작업 흐름과 되돌리기

보통은 모델을 고치고 `makemigrations` 후 `migrate`한다. 적용된 마이그레이션을 특정 번호까지 되돌리려면 앱 이름과 마이그레이션 이름을 `migrate`에 준다. `migrate polls zero`는 그 앱의 마이그레이션을 모두 되돌린다.

의존 관계는 마이그레이션 파일의 `dependencies`에 있다. 다른 앱의 모델을 가리키는 필드가 있으면 그 앱 마이그레이션에 의존한다. 교체 가능한 모델(`AUTH_USER_MODEL` 등)은 swappable dependency를 쓴다.

마이그레이션은 가능하면 트랜잭션 안에서 실행한다. 백엔드가 스키마 변경 트랜잭션을 지원하는지가 문서에 백엔드별로 적혀 있다. PostgreSQL은 지원하고, MySQL은 제한이 있으며, SQLite는 제한이 있다.

## 데이터 마이그레이션과 이력 모델

스키마만으로 부족한 데이터 이전은 `RunPython` 등으로 마이그레이션 안에 넣는다. 그때 쓰는 모델은 현재 `models.py`가 아니라, 그 시점의 이력 모델이다. `apps.get_model()`로 가져온다.

필드를 지울 때는 먼저 코드에서 그 필드를 쓰지 않게 한 뒤 마이그레이션으로 지우는 순서를 문서가 권하는 경우가 있다. 초기 마이그레이션, 이력 일관성, 앱에 마이그레이션을 나중에 추가하는 방법도 문서가 다룬다.

## 합치기와 직렬화

마이그레이션이 많아지면 `squashmigrations`로 합칠 수 있다. 합친 뒤에도 중간 마이그레이션을 아직 적용하지 않은 환경이 있으면 원래 파일을 남겨 둔다. `optimizemigration`은 한 마이그레이션의 연산을 최적화한다.

마이그레이션은 필드 값을 직렬화해 저장한다. 사용자 정의 필드는 `deconstruct()`가 있어야 직렬화된다. 여러 Django 버전을 지원하는 앱은 이 부분을 더 조심해야 한다.

`MIGRATION_MODULES`로 앱별 마이그레이션 패키지 이름을 바꿀 수 있다.

## 이 노트에서 이어서 볼 노트

- 모델: [05-models.md](05-models.md)
- 명령 목록: [15-settings-and-apps.md](15-settings-and-apps.md)

SchemaEditor API, 연산 레퍼런스의 연산별 인자, 사용자 정의 직렬화기, 여러 Django 버전 지원의 세부는 이 노트에서 펼치지 않았다.
