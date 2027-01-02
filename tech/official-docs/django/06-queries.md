# QuerySet과 조회

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/db/queries/
- https://docs.djangoproject.com/en/6.1/intro/tutorial02/
- https://docs.djangoproject.com/en/6.1/topics/db/aggregation/
- https://docs.djangoproject.com/en/6.1/topics/db/managers/
- https://docs.djangoproject.com/en/6.1/topics/db/optimization/
- https://docs.djangoproject.com/en/6.1/topics/db/sql/
- https://docs.djangoproject.com/en/6.1/releases/6.1/

모델을 만들면 Django가 생성, 조회, 수정, 삭제 API를 준다. 조회 문서는 Blog, Author, Entry 예를 쓴다. 클래스 하나가 테이블, 인스턴스 하나가 행이다.

## 만들기와 저장

키워드 인자로 인스턴스를 만들고 `save()`를 호출해야 INSERT가 난다. `save()`는 반환값이 없다. 한 번에 만들고 저장하려면 `create()`를 쓴다. 이미 있는 객체의 속성을 바꾸고 `save()`하면 UPDATE다.

`ForeignKey`는 맞는 타입의 객체를 대입하고 `save()`한다. `ManyToManyField`는 `add()`로 관계를 더한다. 다대다는 양쪽이 저장된 뒤에야 연결할 수 있다.

튜토리얼은 `python manage.py shell`을 쓴다. `manage.py`가 `DJANGO_SETTINGS_MODULE`을 맞추고, 기본적으로 `INSTALLED_APPS`의 모델을 가져온다. 시간대 지원이 켜져 있으면 `pub_date`에 `timezone.now()`처럼 tzinfo가 있는 값을 쓴다.

```python
from django.utils import timezone
q = Question(question_text="What's new?", pub_date=timezone.now())
q.save()
Question.objects.all()
Question.objects.filter(question_text__startswith="What")
Question.objects.get(pk=1)
```

`get()`은 없거나 둘 이상이면 예외다. 기본 키 조회는 `pk`로 줄일 수 있다. `ForeignKey`의 반대쪽은 기본적으로 `choice_set`이다. `q.choice_set.create(...)`로 관련 객체를 만들 수 있다. 관계는 밑줄 두 개로 이어 가며, 깊이 제한은 없다. `Choice.objects.filter(question__pub_date__year=current_year)`가 그 예다. 삭제는 `delete()`다.

## QuerySet

`all()`은 모든 객체, `filter()`는 조건에 맞는 객체, `exclude()`는 조건에 맞지 않는 객체다. QuerySet은 게으르다. 만들기만 해서는 데이터베이스를 치지 않고, 반복하거나 평가할 때 친다. QuerySet은 다시 필터할 수 있다.

슬라이스로 개수를 제한한다. `[:5]`는 LIMIT이다. 음수 인덱스는 쓸 수 없다. 필드 룩업은 `필드__룩업=값`이다. `exact`, `iexact`, `contains`, `in`, `gt`, `gte`, `lt`, `lte`, `startswith`, `year` 등이 있다. 기본은 `exact`다. 관계를 넘는 룩업은 `blog__name="Beatles Blog"`처럼 쓴다. `F()` 표현으로 같은 모델의 다른 필드를 가리킬 수 있다. `LIKE`에서 `%`와 `_`는 이스케이프된다.

한 번 평가한 QuerySet은 결과를 캐시한다. 같은 QuerySet을 다시 쓰면 데이터베이스를 다시 치지 않는다. 다만 `len()`으로 이미 평가된 결과를 세는 것과, 평가 전에 `count()`를 쓰는 것은 비용이 다르다. 성능 문서는 데이터베이스가 잘하는 일은 QuerySet으로 데이터베이스에서 하라고 한다.

비동기 조회는 `aget()`, `acreate()` 같은 `a` 접두 메서드와 `async for`를 쓴다. 자세한 내용은 [09-views.md](09-views.md)의 비동기 절을 본다.

## Q, 갱신, 삭제, 복사

복잡한 조건은 `Q` 객체와 `|`, `&`, `~`로 묶는다. 키워드 인자만으로는 OR를 표현하기 어렵다.

여러 행을 한 번에 바꾸려면 `update()`를 쓴다. `F("votes") + 1`은 데이터베이스에서 값을 올리며, 투표 뷰의 경쟁을 줄이는 데 튜토리얼이 쓴다. `update()`는 모델의 `save()`를 호출하지 않는다.

삭제는 인스턴스나 QuerySet의 `delete()`다. `ForeignKey`의 `on_delete`에 따라 관련 행이 함께 지워지거나 막힌다.

인스턴스를 복사하려면 `pk`를 `None`으로 두고 `save()`하는 방법이 문서에 있다. 다대다는 따로 복사해야 한다.

## 관련 객체

일대다에서 정방향은 필드 이름, 역방향은 매니저다. `related_name`을 주면 그 이름을 쓴다. 다대다는 양쪽 모두 매니저이고, 중간 테이블이 생긴다. 중간 모델이 필요하면 `through`를 지정한다. 일대일은 양쪽에서 단일 객체로 접근한다.

관련 객체를 미리 가져오려면 `select_related()`(외래 키·일대일 JOIN)와 `prefetch_related()`(다대다·역방향, 별도 조회)를 쓴다. 최적화 문서가 N+1 조회를 줄이는 방법으로 다룬다. 6.1의 `fetch_mode(models.FETCH_PEERS)`는 같은 QuerySet 인스턴스의 빠진 필드를 필요할 때 한꺼번에 가져온다.

## 매니저

기본 매니저 이름은 `objects`다. 모델에 다른 매니저를 두거나, `QuerySet`을 상속해 공통 필터를 메서드로 둘 수 있다. `objects`를 다른 이름으로 바꾸면 관리자와 관계가 쓰는 기본 매니저를 `Meta.default_manager_name` 등으로 맞춰야 할 수 있다.

## 집계

`aggregate()`는 QuerySet 전체에 대해 사전을 돌려준다. `annotate()`는 각 객체에 집계 값을 붙인다. `Count`, `Avg`, `Max`, `Min`, `Sum`을 쓴다.

```python
from django.db.models import Count
Book.objects.aggregate(Count("id"))
Publisher.objects.annotate(num_books=Count("book"))
```

역방향 관계로도 집계한다. `filter()`와 `annotate()`를 섞을 때는 순서가 결과를 바꾼다. `values()`로 묶은 뒤 집계할 수 있다.

## 원시 SQL

ORM으로 표현하기 어려우면 `raw()`, `connection.cursor()`로 SQL을 실행할 수 있다. 사용자 입력을 넣을 때는 항상 파라미터로 넘긴다. 보안 노트는 [19-security.md](19-security.md)에 있다.

## 이 노트에서 이어서 볼 노트

- 트랜잭션과 최적화: 아래 펼치지 않은 범위와 [21-cache.md](21-cache.md)

QuerySet 메서드 레퍼런스 전체, 룩업 표현 전체, JSONField 조회 세부, 사용자 정의 룩업, 여러 데이터베이스 라우팅, 원시 SQL의 모델 매핑 세부는 이 노트에서 펼치지 않았다. 트랜잭션 문서는 `atomic()`, 요청 단위 트랜잭션, `on_commit()`, 저장점을 다루며, 사용의 뼈대만 여기 적고 옵션 표는 공식 페이지를 본다.
