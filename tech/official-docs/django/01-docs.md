# Django 공식 문서의 구성

확인일: 2027-01-01

공식 출처:

- https://docs.djangoproject.com/
- https://docs.djangoproject.com/en/6.1/

문서 홈 [https://docs.djangoproject.com/](https://docs.djangoproject.com/)는 확인 시점에 [https://docs.djangoproject.com/en/6.1/](https://docs.djangoproject.com/en/6.1/)로 이동한다. Django Software Foundation의 공식 문서다.

## 문서가 나뉘는 방식

- Tutorials: 웹 애플리케이션을 만드는 단계를 손으로 이끈다. Django나 웹 개발이 처음이면 여기부터 본다.
- Topic guides: 핵심 주제와 개념의 배경을 설명한다.
- Reference guides: API와 동작 방식의 기술 레퍼런스다. 핵심 개념을 안다는 전제로 적는다.
- How-to guides: 구체적인 문제의 절차다. 튜토리얼보다 앞선 내용을 다룬다.

## 첫 튜토리얼의 순서

문서 홈이 안내하는 튜토리얼은 Requests and responses, Models and the admin site, Views and templates, Forms and generic views, Testing, Static files, Customizing the admin site, Adding third-party packages다. 이어서 재사용 가능한 앱과 첫 기여에 대한 고급 튜토리얼이 있다.

## 문서 홈이 나누는 층

- 모델 층: 모델, 필드, QuerySet, 마이그레이션, 트랜잭션, 집계
- 뷰 층: URLconf, 뷰 함수, 요청과 응답, 클래스 기반 뷰, 미들웨어
- 템플릿 층: 디자이너용 언어와 태그, 프로그래머용 템플릿 API
- 폼, 설정, 테스트, 배포, 관리자 사이트, 보안, 국제화
- 인증, 캐시, 세션, 정적 파일 같은 공통 도구

보안 절에는 클릭재킹, CSRF, 암호학적 서명, 보안 미들웨어, Content Security Policy가 있다. 이 노트는 층의 이름과 입구만 적었다.
