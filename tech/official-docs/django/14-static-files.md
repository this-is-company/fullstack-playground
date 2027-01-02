# 정적 파일

확인일: 2027-01-02

공식 출처:

- https://docs.djangoproject.com/en/6.1/howto/static-files/
- https://docs.djangoproject.com/en/6.1/ref/contrib/staticfiles/
- https://docs.djangoproject.com/en/6.1/intro/tutorial06/
- https://docs.djangoproject.com/en/6.1/howto/deployment/

웹사이트는 HTML 말고 이미지, JavaScript, CSS가 필요하다. Django는 이를 정적 파일이라고 부른다. `django.contrib.staticfiles`가 관리를 돕는다. 앱이 여러 개면 앱마다 있는 정적 파일을 운영에서 제공하기 쉬운 한곳으로 모으는 일이 이 앱의 역할이다.

## 개발 중 설정

`INSTALLED_APPS`에 `django.contrib.staticfiles`가 있어야 한다. `STATIC_URL`을 예를 들어 `"static/"`로 둔다. 템플릿에서는 다음처럼 쓴다.

```django
{% load static %}
<img src="{% static 'my_app/example.jpg' %}" alt="My image">
```

`{% static %}`는 설정된 staticfiles `STORAGES` 별칭으로 상대 경로의 URL을 만든다. 파일은 앱의 `static` 폴더에 둔다. 예: `my_app/static/my_app/example.jpg`.

`STATICFILES_FINDERS`의 기본 중 `AppDirectoriesFinder`가 각 앱의 `static` 하위 폴더를 본다. 관리자 사이트도 같은 구조를 쓴다. 튜토리얼은 `polls/static/polls/style.css`에 두고 템플릿에서 `polls/style.css`로 가리킨다. 앱 이름 폴더로 네임스페이스를 나누는 이유는 템플릿과 같다.

개발 중이고 `DEBUG`가 `True`이며 `staticfiles`가 있으면 `runserver`가 정적 파일을 제공한다. 이 방법은 비효율적이고 안전하지 않을 수 있어 운영에 맞지 않는다.

CSS 안에서 다른 정적 파일을 가리킬 때는 상대 경로를 쓴다. 그래야 `STATIC_URL`을 바꿔도 CSS의 경로를 고치지 않아도 된다.

## 프로젝트 전역 파일과 수집

앱에 속하지 않는 파일은 `STATICFILES_DIRS`에 디렉터리를 넣는다. 운영에서는 `STATIC_ROOT`를 정하고 `python manage.py collectstatic`으로 찾은 파일을 그곳으로 모은다. 웹 서버가 `STATIC_ROOT`를 `STATIC_URL`로 제공하게 한다.

저장 방식은 `STORAGES`의 `staticfiles` 항목으로 정한다. 매니페스트 저장은 파일 이름에 해시를 붙여 캐시를 무효화한다. 자세한 배포 방법은 How to deploy static files를 보라고 how-to가 안내한다.

업로드 파일은 정적 파일이 아니다. 업로드는 `MEDIA_ROOT`와 `MEDIA_URL`을 쓴다. [11-forms.md](11-forms.md)를 본다.

## 이 노트에서 이어서 볼 노트

- 배포: [22-deployment.md](22-deployment.md)

staticfiles 레퍼런스의 finder·storage 클래스 인자와, 운영 서버별 정적 파일 설정 예 전체는 이 노트에서 펼치지 않았다.
