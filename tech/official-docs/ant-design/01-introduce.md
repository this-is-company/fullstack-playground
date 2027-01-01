# Ant Design of React

확인일: 2027-01-01

공식 출처:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/components/overview/

사이트 홈은 [https://ant.design/](https://ant.design/)이다. 확인 시점 버전 표기는 6.7.5였다.

[소개 문서](https://ant.design/docs/react/introduce/)는 Ant Design 명세를 따르는 React UI 라이브러리 `antd`를 설명한다. 엔터프라이즈 웹용 UI, TypeScript로 작성된 정적 타입, 여러 언어의 국제화, 테마 커스터마이즈를 특징으로 적는다.

환경 지원은 최신 브라우저 두 버전, 서버 사이드 렌더링, Electron이다. 문서는 `antd 6.0` 이후 React 16/17 지원을 중단했다고 적는다.

설치는 npm, yarn, pnpm, bun을 권한다.

```bash
npm install antd --save
```

브라우저에서 `antd.js` 전체를 불러오는 방법은 번들이 커지고 수정 반영이 어려워진다고 문서는 강하게 권하지 않는다. `antd.js`를 쓰기 전에는 `react`, `react-dom`, `dayjs`를 먼저 불러와야 한다. `antd`는 ES 모듈 트리 셰이킹을 기본 지원하고, TypeScript 정의가 들어 있어 `@types/antd`를 설치하지 않는다.

```jsx
import React from 'react';
import { DatePicker } from 'antd';

const App = () => <DatePicker />;

export default App;
```

컴포넌트 목록은 [Components Overview](https://ant.design/components/overview/)이다. 확인 시점에 Steps, QRCode, Table, ConfigProvider 같은 이름이 목록에 있었다. 개별 컴포넌트의 예는 Button을 [02-button.md](02-button.md)에 적었다.

React 구현 소개는 Angular, Vue 등 다른 구현을 같은 사이트의 관련 라이브러리로 안내한다. 이 노트의 설치와 예제는 React용 `antd`를 기준으로 한다.
