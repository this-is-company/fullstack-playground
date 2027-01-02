# 모델

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/db/models/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/ref/models/fields/
- https://docs.djangoproject.com/en/6.1/ref/models/options/
- https://docs.djangoproject.com/en/6.1/faq/models/

모델은 데이터에 대한 단일하고 확정적인 정보원이다. 저장하는 데이터의 필수 필드와 동작을 담고, 보통 모델 하나가 테이블 하나에 대응한다. 각 모델은 `django.db.models.Model`을 상속한 Python 클래스이고, 각 속성이 데이터베이스 필드다. 그로부터 데이터베이스 접근 API가 자동으로 생긴다.

## 모델 쓰기와 켜기

모델 파일의 앱을 `INSTALLED_APPS`에 넣어야 Django가 모델을 쓴다. `startapp`이 만드는 구조라면 `"myapp"` 또는 `"myapp.apps.MyappConfig"`를 넣는다. 앱을 추가한 뒤에는 필요하면 `makemigrations`를 하고 `migrate`를 실행한다.

```python
from django.db import models

class Person(models.Model):
    first_name = models.CharField(max_length=30)
    last_name = models.CharField(max_length=30)
```

테이블 이름은 기본적으로 앱 이름과 모델 이름의 소문자를 이어 `myapp_person`이 된다. `id` 필드는 자동으로 붙으며 바꿀 수 있다. SQL은 설정의 데이터베이스에 맞게 만들어진다. PostgreSQL 예는 identity 기본 키와 `varchar(30)`이다.

튜토리얼의 투표 모델은 다음과 같다.

```python
from django.db import models

class Question(models.Model):
    question_text = models.CharField(max_length=200)
    pub_date = models.DateTimeField("date published")

class Choice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    choice_text = models.CharField(max_length=200)
    votes = models.IntegerField(default=0)
```

`Field`의 선택적 첫 위치 인자는 사람이 읽는 이름이다. 없으면 기계 이름을 쓴다. `CharField`는 `max_length`가 필요하고, 스키마뿐 아니라 검증에도 쓰인다. `ForeignKey`는 각 `Choice`가 하나의 `Question`에 속함을 뜻한다. Django는 다대일, 다대다, 일대일을 지원한다. `on_delete=models.CASCADE`는 질문이 지워지면 선택지도 지운다. 6.1은 데이터베이스 수준의 `DB_CASCADE` 등도 지원한다.

## 필드

모델에서 유일하게 필수인 부분은 필드 목록이다. `clean`, `save`, `delete`처럼 모델 API와 겹치는 이름은 피한다. 필드 클래스는 열 타입, 폼의 기본 위젯, 관리자와 자동 폼의 최소 검증을 정한다. 내장 필드가 부족하면 사용자 정의 필드를 만들 수 있다.

자주 쓰는 공통 옵션:

- `null`: `True`면 빈 값을 데이터베이스 `NULL`로 저장. 기본 `False`
- `blank`: `True`면 폼에서 빈 값을 허용. 기본 `False`. `null`은 데이터베이스, `blank`는 검증이다
- `choices`: 튜플 목록, 매핑, 열거형, 인자 없는 콜러블. 주면 기본 위젯이 선택 상자가 된다. 저장되는 값은 첫 요소, 표시는 둘째 요소. `get_FOO_display()`로 표시 값을 읽는다. `choices` 순서가 바뀌면 마이그레이션이 생긴다. `TextChoices`로도 정의한다
- `default`: 값 또는 콜러블. 콜러블이면 새 객체를 만들 때마다 호출
- `db_default`: 데이터베이스가 계산하는 기본값. Python에서 인스턴스를 만들 때는 `default`가 우선한다
- `help_text`: 폼 위젯과 함께 보여 줄 도움말

필드 이름 제한, 여러 파일에 모델을 나누는 방법, 패키지로 모델을 정리하는 방법은 모델 문서가 다룬다.

## 관계

`ForeignKey`는 다대일, `ManyToManyField`는 다대다, `OneToOneField`는 일대일이다. 다른 앱의 모델은 문자열이나 가져온 클래스로 가리킬 수 있다. 같은 모델끼리의 관계, 자기 자신을 가리키는 관계도 문서가 예로 든다. 역방향 접근 이름은 기본적으로 `모델이름_set`이고, `related_name`으로 바꾼다.

## Meta와 모델 동작

안쪽 클래스 `Meta`에 모델 옵션을 둔다. 자주 쓰는 것은 `ordering`, `verbose_name`, `verbose_name_plural`, `db_table`, `indexes`, `constraints`, `unique_together`의 후속인 `UniqueConstraint` 등이다. 자세한 목록은 모델 옵션 레퍼런스에 있다.

`__str__()`는 객체의 문자열 표현이다. 셸과 관리자 화면에서 쓰이므로 모델마다 두는 것이 좋다. 튜토리얼은 `was_published_recently()`처럼 업무 메서드도 모델에 둔다. `save()`, `delete()` 같은 미리 정의된 메서드를 재정의할 수 있다. 필요하면 사용자 정의 SQL을 실행하는 방법도 문서가 안내한다.

6.1의 fetch mode는 아직 가져오지 않은 필드에 접근할 때 어떻게 데이터베이스를 칠지 정한다. [01-docs.md](01-docs.md)와 [06-queries.md](06-queries.md)를 본다.

## 상속

- 추상 기반 클래스: `Meta`에 `abstract = True`. 공통 필드를 물려주고 테이블은 만들지 않는다
- 다중 테이블 상속: 부모와 자식이 각각 테이블을 갖고, 자식에서 부모로 암시적 일대일이 생긴다
- 프록시 모델: `proxy = True`. 테이블은 같고 Python 동작만 바꾼다. 관리자나 기본 정렬을 다르게 할 때 쓴다
- 다중 상속: 가능하지만 필드 이름 가리기는 허용되지 않는다

## 이 노트에서 이어서 볼 노트

- 조회: [06-queries.md](06-queries.md)
- 마이그레이션: [07-migrations.md](07-migrations.md)

모델 필드 레퍼런스의 필드별 인자와 데이터베이스 타입 표, 사용자 정의 필드 작성 how-to, 인덱스 레퍼런스 전체는 찾아보기용이라 이 노트에서 펼치지 않았다.
