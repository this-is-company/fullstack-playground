# Ant Design 소개와 첫 사용

확인일: 2027-01-02

공식 출처:

- https://ant.design/
- https://ant.design/docs/react/introduce/
- https://ant.design/docs/react/getting-started/
- https://ant.design/docs/react/use-with-vite/
- https://ant.design/components/overview/

사이트 홈은 [https://ant.design/](https://ant.design/)이다. 확인 시점 버전 표기는 6.7.5였다.

## 무엇을 위한 라이브러리인가

[Ant Design of React](https://ant.design/docs/react/introduce/)는 Ant Design 명세를 따르는 React UI 라이브러리 `antd`를 설명한다. 풍부하고 상호작용이 있는 화면을 만들기 위한 컴포넌트와 데모를 담는다.

소개 문서가 적는 특징은 다음과 같다.

- 웹 애플리케이션용 엔터프라이즈급 UI
- 바로 쓸 수 있는 React 컴포넌트
- TypeScript로 작성된 정적 타입
- 디자인 자원과 개발 도구
- 여러 언어의 국제화
- 세부까지 다루는 테마 커스터마이즈

환경 지원은 최신 브라우저, 서버 사이드 렌더링, Electron이다. Edge, Firefox, Chrome, Safari, Opera, Electron은 각각 최근 두 버전을 지원한다고 표에 적혀 있다. `antd 6.0` 이후 React 16/17 지원을 중단했다.

안정 버전은 npm 배지로 안내한다. 새 버전 알림은 https://github.com/ant-design/ant-design/releases.atom 을 구독할 수 있다.

컴포넌트 목록은 [Components Overview](https://ant.design/components/overview/)다. `antd`가 웹 애플리케이션을 위한 UI 컴포넌트를 제공한다고 적고, 추가로 권하는 서드파티 라이브러리는 Third-Party Libraries 문서로 안내한다.

## 설치

소개 문서는 npm, yarn, pnpm, bun으로 설치하라고 권한다. 개발이 쉬워지고 JavaScript 패키지와 도구 생태계를 쓸 수 있기 때문이다.

```bash
npm install antd --save
```

공식 문서의 다른 명령은 다음과 같다.

```bash
yarn add antd
pnpm install antd --save
bun add antd
```

네트워크가 나쁘면 cnpm 같은 다른 레지스트리와 도구를 시도할 수 있다고 적는다.

브라우저에서 `script`와 `link`로 전역 변수 `antd`를 쓰는 방법도 있다. npm 패키지의 `dist`에 `antd.js`, `antd.min.js`, `reset.css`가 있고, CDNJS, jsDelivr, unpkg에서도 받을 수 있다. 문서는 파일 전체를 불러오는 방법을 강하게 권하지 않는다. 번들이 커지고 버그 수정과 업데이트를 받기 어려워지기 때문이다. webpack 같은 빌드 도구와 함께 써서, 사용하는 부분만 가져오라고 한다. `antd.js`를 쓰기 전에는 `react`, `react-dom`, `dayjs`를 먼저 불러와야 한다.

## 소개 문서의 사용 예

소개 문서의 Usage는 컴포넌트를 이름으로 가져와 쓰는 예다.

```jsx
import React from 'react';
import { DatePicker } from 'antd';

const App = () => {
  return <DatePicker />;
};

export default App;
```

`antd`는 ES 모듈 트리 셰이킹을 기본 지원한다. TypeScript 정의가 들어 있으므로 `@types/antd`를 설치하지 않는다.

## 시작하기 전에

[Getting Started](https://ant.design/docs/react/getting-started/)는 개발 경험을 좋게 하는 것이 목표라고 적는다. 시작 전에 [React](https://react.dev)를 배우고, [Node.js](https://nodejs.org/) v16 이상을 설치·설정하라고 한다. HTML, CSS, JavaScript, React에 대한 중간 수준 지식을 전제한다. 프런트엔드나 React를 처음 배우는 단계에서는 UI 프레임워크를 첫걸음으로 삼기보다, 먼저 그 기초를 익히는 편이 낫다고 안내한다.

로컬에서 개발한다면 새 프로젝트를 만들 때 Scaffolding Guide, 즉 [Usage with Vite](https://ant.design/docs/react/use-with-vite/)를 보라고 한다.

## 첫 예

Getting Started의 첫 예는 `antd` 버전, DatePicker, primary 버튼을 한 화면에 둔다.

```tsx
import React from 'react';
import { Button, DatePicker, Space, version } from 'antd';

const App = () => (
  <div style={{ padding: '0 24px' }}>
    <h1>antd version: {version}</h1>
    <Space>
      <DatePicker />
      <Button type="primary">Primary Button</Button>
    </Space>
  </div>
);

export default App;
```

직접 따라 하려면 다음 순서를 안내한다.

1. https://u.ant.design/reproduce 에서 CodeSandbox를 만들고 저장한다.
2. 로컬 React 프로젝트라면 `antd`를 설치한다. 위 CodeSandbox에는 이미 들어 있다. 진입 파일(예: `src/main.jsx`)을 아래 코드로 바꾼다. `antd` 컴포넌트는 일반적인 React 컴포넌트와 쓰는 방식이 같다고 적는다.
3. Components 페이지에서 [Alert](https://ant.design/components/alert/)처럼 다른 컴포넌트를 가져와 붙인다.
4. 실제 프로젝트에서는 compile/build/deploy/lint/debug 흐름이 필요하므로 Ant Design Pro, create-next-app, Scaffold Market을 본다.

날짜를 고르고 메시지를 띄우는 공식 예는 다음과 같다.

```jsx
import React, { useState } from 'react';
import { DatePicker, message } from 'antd';
import { createRoot } from 'react-dom/client';

import './index.css';

const App = () => {
  const [date, setDate] = useState(null);
  const [messageApi, contextHolder] = message.useMessage();
  const handleChange = (value) => {
    messageApi.info(`Selected Date: ${value ? value.format('YYYY-MM-DD') : 'None'}`);
    setDate(value);
  };
  return (
    <div style={{ width: 400, margin: '100px auto' }}>
      <DatePicker onChange={handleChange} />
      <div style={{ marginTop: 16 }}>
        Selected Date: {date ? date.format('YYYY-MM-DD') : 'None'}
      </div>
      {contextHolder}
    </div>
  );
};

createRoot(document.getElementById('root')).render(<App />);
```

Alert를 붙이는 공식 차이는 날짜 문자열 대신 다음을 두는 것이다.

```jsx
<Alert title="Selected Date" description={date ? date.format('YYYY-MM-DD') : 'None'} />
```

## 필요한 컴포넌트만 가져오기

`antd`는 ES 모듈의 트리 셰이킹을 지원하므로 `import { Button } from 'antd';`처럼 쓰면, 쓰지 않은 JavaScript 코드를 덜어 낸다고 Getting Started가 적는다.

## Vite로 로컬에서 시작하기

Getting Started가 가리키는 [Usage with Vite](https://ant.design/docs/react/use-with-vite/)는 Vite 안에서 `antd`를 쓰는 순서를 보여 준다.

```bash
npm create vite antd-demo
cd antd-demo
npm install
npm run dev
```

브라우저에서 http://localhost:5173/ 을 열면 `Vite + React` 제목이 보인다. 이어서 `antd`를 설치하고 `src/App.js`에서 Button을 가져온다.

```jsx
import React from 'react';
import { Button } from 'antd';

const App = () => (
  <div className="App">
    <Button type="primary">Button</Button>
  </div>
);

export default App;
```

페이지에 파란 primary 버튼이 보이면 설치와 첫 사용이 된 것이다. 이후 다른 `antd` 컴포넌트를 골라 쓰면 된다.

작업 흐름을 직접 꾸리려면 webpack이나 Vite를 권하고, 이미 `antd`가 들어간 scaffold도 Scaffold Market에 있다고 Getting Started가 적는다.

## 다음에 읽을 문서

소개 문서의 Links는 Components, Change Log, Customize Theme, FAQ를 안내한다. React 구현 소개는 Angular, Vue 등 다른 프런트엔드 프레임워크 구현을 같은 사이트의 관련 문서로 안내한다. 이 노트의 설치와 예제는 React용 `antd`를 기준으로 한다.

테마를 처음 바꾸는 방법은 [02-theme-and-config-provider.md](02-theme-and-config-provider.md)에 있다. 학습자가 먼저 쓰는 컴포넌트는 [03-button.md](03-button.md)부터 읽는다. 컴포넌트 목록은 [11-overview.md](11-overview.md)에 있다. Next.js, Umi, Rsbuild, Farm, Refine은 [19-frameworks.md](19-frameworks.md), CSS·SSR·국제화는 [20-css-ssr-i18n.md](20-css-ssr-i18n.md), FAQ와 v6 이전은 [21-faq-migration.md](21-faq-migration.md)에 있다.

## 이 노트가 펼치지 않은 범위

Angular·Vue 등 다른 구현의 본문, Change Log, 디자인 언어 명세는 소개 문서의 안내만 보고 펼치지 않았다. Usage with Vite의 첫 사용은 위 절에 적었다.
