# React 문서의 구성

확인일: 2027-01-01

공식 출처:

- https://react.dev/
- https://react.dev/learn
- https://react.dev/reference/react

[https://react.dev/](https://react.dev/)는 React 팀이 공개하는 공식 문서 홈이다. React를 웹과 네이티브 사용자 인터페이스를 위한 라이브러리로 소개한다. 화면을 `Thumbnail`, `LikeButton` 같은 컴포넌트로 나누고 다시 합친다고 설명한다. React는 라이브러리이므로 라우팅과 데이터 가져오기를 정해 두지 않으며, 전체 앱을 만들 때는 Next.js나 React Router 같은 프레임워크를 권한다.

학습 시작은 [Quick Start](https://react.dev/learn)이다. 매일 쓰는 React 개념의 약 80%를 소개한다고 페이지가 적는다.

API 레퍼런스는 [React Reference Overview](https://react.dev/reference/react)이다. 구역은 다음과 같다.

- React: Hooks, Components, APIs, Directives
- React DOM: Hooks, Components, APIs, Client APIs, Server APIs, Static APIs
- React Compiler: Configuration, Directives, Compiling Libraries
- ESLint Plugin React Hooks
- Rules of React: 컴포넌트와 Hook은 순수해야 하고, React가 컴포넌트와 Hook을 호출하며, Hook에는 호출 위치 규칙이 있다
- Legacy APIs: `react` 패키지에서 내보내지만 새로 쓰는 코드에는 권하지 않는 API

개념의 순서는 학습 문서에서, 한 API의 동작은 레퍼런스에서 본다.
