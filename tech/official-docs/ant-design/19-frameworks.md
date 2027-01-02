# 프레임워크에서 antd 쓰기

확인일: 2027-01-02

공식 출처:

- https://ant.design/docs/react/use-with-next/
- https://ant.design/docs/react/use-with-umi/
- https://ant.design/docs/react/use-with-rsbuild/
- https://ant.design/docs/react/use-with-farm/
- https://ant.design/docs/react/use-with-refine/
- https://ant.design/docs/react/getting-started/

Getting Started는 로컬 scaffold로 Vite를 안내하고, 다른 도구는 위 문서로 가리킨다. Vite 첫 사용은 [01-introduce.md](01-introduce.md)에 있다. 이 노트는 Next.js, Umi, Rsbuild, Farm, Refine을 다룬다.

## Next.js

[Usage with Next.js](https://ant.design/docs/react/use-with-next/)는 Next.js로 만든 프로젝트에서 `antd` 컴포넌트를 쓰는 순서를 보여 준다.

`npx create-next-app antd-demo`로 프로젝트를 만들고 `npm run dev`로 http://localhost:3000/ 을 연다. 이어서 `antd`를 설치하고 `src/app/page.tsx`에서 Button을 가져온다. 첫 화면에서 스타일이 없으면, Next.js 모드에 맞는 SSR 스타일 처리를 고르라고 문서가 적는다.

### App Router

App Router에서는 `@ant-design/nextjs-registry`를 설치하고 `app/layout.tsx`에서 `AntdRegistry`로 감싼다.

```tsx
import React from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';

const RootLayout = ({ children }: React.PropsWithChildren) => (
  <html lang="en">
    <body>
      <AntdRegistry>{children}</AntdRegistry>
    </body>
  </html>
);

export default RootLayout;
```

문서는 App Router에서 `<Select.Option />`, `<Typography.Text />`처럼 점(.)으로 하위 컴포넌트를 쓰는 방식을 아직 지원하지 않는다고 경고한다. 경로에서 직접 가져오거나, FAQ의 래퍼·`use client` 우회를 쓴다.

### Pages Router

Pages Router에서는 `@ant-design/cssinjs`를 설치한다. 버전은 `antd`의 `node_modules`에 있는 `@ant-design/cssinjs`와 같아야 한다. 다르면 React 인스턴스가 여러 개가 되어 context를 읽지 못할 수 있다. `pages/_document.tsx`에서 `createCache`, `StyleProvider`, `extractStyle`로 첫 화면 스타일을 HTML에 넣는다.

## Umi

[Usage with Umi](https://ant.design/docs/react/use-with-umi/)는 Umi, Ant Design, Ant Design Pro로 간단한 애플리케이션을 처음부터 만드는 안내다.

`pnpm create umi`로 Simple App을 만든다. 이어서 라우트, 상품 UI, 목 데이터, Products 페이지, ProLayout, 빌드를 진행한다. ProLayout은 별도 제품인 Ant Design Pro 쪽 레이아웃이다. 이 노트는 `antd` 컴포넌트 사용만 다루고, Umi와 Pro의 나머지 본문은 공식 페이지에 둔다.

## Rsbuild

[Usage with Rsbuild](https://ant.design/docs/react/use-with-rsbuild/)는 Rsbuild로 프로젝트를 만들고 `antd`를 넣는 순서다.

프로젝트를 만든 뒤 `antd`를 설치하고 Button을 가져온다. 테마는 Customize Theme을 가리키며, `ConfigProvider`에 `theme={{ token: { colorPrimary: '#00b96b' } }}`를 주는 예를 보여 준다.

## Farm

[Usage with Farm](https://ant.design/docs/react/use-with-farm/)는 Farm으로 프로젝트를 만들고 `antd`를 넣는 순서다. 초기화 때 React 템플릿을 고른다. 이어서 `antd`를 설치하고 Button을 가져오며, Rsbuild와 같이 ConfigProvider로 테마를 바꾼다.

## Refine

[Usage with Refine](https://ant.design/docs/react/use-with-refine/)는 Refine 프로젝트에서 Ant Design을 쓰는 안내다.

설치와 초기화 뒤 생성된 코드를 살펴보고, 기존 Refine 프로젝트에 Ant Design을 더하는 방법을 Refine 공식 안내로 가리킨다. `npm create refine-app@latest`에서 UI로 Ant Design을 고를 수 있다.

## 이 노트가 펼치지 않은 범위

Umi 튜토리얼의 목 데이터와 Products 페이지 전체 소스, Next.js Pages Router `_document` 전체 코드, Refine 튜토리얼 본문은 공식 페이지에서 확인한다.
