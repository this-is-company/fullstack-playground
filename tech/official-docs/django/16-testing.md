# 테스트

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/topics/testing/overview/
- https://docs.djangoproject.com/en/6.1/topics/testing/tools/
- https://docs.djangoproject.com/en/6.1/intro/tutorial05/

Django 단위 테스트는 표준 라이브러리 `unittest`를 쓴다. 클래스 기반이다. `django.test.TestCase`는 `unittest.TestCase`의 하위 클래스이며, 각 테스트를 트랜잭션 안에서 실행해 격리한다.

## 테스트 작성

```python
from django.test import TestCase
from myapp.models import Animal

class AnimalTestCase(TestCase):
    def setUp(self):
        Animal.objects.create(name="cat", sound="meow")

    def test_animals_can_speak(self):
        cat = Animal.objects.get(name="cat")
        self.assertEqual(cat.speak(), 'The cat says "meow"')
```

테스트 유틸리티는 이름이 `test`로 시작하는 파일에서 `unittest.TestCase` 하위 클래스를 찾아 실행한다. 관례적인 위치는 앱의 `tests.py`다. 테스트가 많아지면 `tests` 패키지로 나눈다.

튜토리얼의 첫 테스트는 미래 날짜 질문에서 `was_published_recently()`가 `False`여야 함을 `assertIs`로 확인한다. 실패한 테스트 이름과 줄이 출력된다.

데이터베이스가 필요 없으면 `SimpleTestCase`를 쓴다. 실제 트랜잭션 동작이 필요하면 `TransactionTestCase`를 쓴다. `TestCase`는 테스트마다 데이터베이스를 되돌리므로 빠르다.

## 테스트 클라이언트

`django.test.Client`는 브라우저 대신 뷰를 호출한다. `self.client.get("/polls/")`, `self.client.post(...)`로 상태 코드, 내용, 컨텍스트, 템플릿, 리다이렉트를 검사한다. 로그인한 사용자로 요청하려면 `force_login()` 또는 `login()`을 쓴다.

```python
response = self.client.get(reverse("polls:index"))
self.assertEqual(response.status_code, 200)
self.assertContains(response, "No polls are available.")
self.assertQuerySetEqual(response.context["latest_question_list"], [])
```

튜토리얼은 미래 질문이 목록과 상세에 나오지 않는지 클라이언트로 확인한다. `RequestFactory`는 미들웨어를 거치지 않고 요청 객체만 만들어 뷰를 직접 부를 때 쓴다.

이메일 백엔드를 테스트용으로 바꾸면 `mail.outbox`에 보낸 메일이 쌓인다. 설정은 `override_settings`, `modify_settings` 데코레이터나 컨텍스트 매니저로 테스트 안에서만 바꾼다.

## 실행

```bash
python manage.py test
python manage.py test polls
python manage.py test polls.tests.QuestionModelTests
```

테스트용 데이터베이스를 만들고, 끝나면 지운다. `--keepdb`는 테스트 DB를 남긴다. 실패만 다시 보려면 출력의 경로를 인자로 준다. `DiscoverRunner`가 기본 실행기다.

픽스처는 `loaddata` 형식의 초기 데이터를 테스트에 넣을 때 쓴다. 라이브 서버 테스트는 Selenium 등을 위해 `LiveServerTestCase`가 개발 서버를 띄운다.

## 이 노트에서 이어서 볼 노트

- 튜토리얼의 버그 수정 흐름: [13-tutorial.md](13-tutorial.md)

테스트 도구 레퍼런스의 assertion 전체, 고급 테스트 주제(다중 데이터베이스 테스트, 테스트 순서, 커버리지 도구 연동)는 이 노트에서 펼치지 않았다.
