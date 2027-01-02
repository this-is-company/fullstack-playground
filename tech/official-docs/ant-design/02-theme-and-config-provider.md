# 테마와 ConfigProvider

확인일: 2027-01-02

공식 출처:

- https://ant.design/docs/react/customize-theme/
- https://ant.design/components/config-provider/
- https://ant.design/docs/react/introduce/

[소개 문서](https://ant.design/docs/react/introduce/)는 세부까지 다루는 테마 커스터마이즈를 특징으로 적고, Links에서 [Customize Theme](https://ant.design/docs/react/customize-theme/)를 안내한다. 공식 문서가 테마를 처음 가르치는 수준은 `ConfigProvider`에 `theme`를 넘기는 방법이다.

## Design Token

[Customize Theme](https://ant.design/docs/react/customize-theme/)는 테마에 영향을 주는 가장 작은 요소를 Design Token이라고 부른다. Design Token을 바꾸면 여러 테마나 컴포넌트 모양을 낼 수 있다. 브랜드나 업무에 맞춰 기본 색, 모서리 둥글기, 테두리 색 등을 바꿀 수 있다.

5.0부터는 CSS-in-JS로 테마를 다룬다. 문서가 적는 능력에는 테마를 동적으로 바꾸기, 여러 테마, 일부 컴포넌트의 테마 변수 커스터마이즈가 있다.

Design Token은 Seed Token, Map Token, Alias Token의 세 층이다. Map Token은 Seed Token에서 파생되고, Alias Token은 Map Token에서 파생된다. 대부분의 커스텀 테마는 Seed Token으로 충분하다고 문서가 적는다. 예를 들어 `colorPrimary`를 바꾸면 내부 알고리즘이 그에 맞는 색을 계산해 적용한다.

```tsx
const theme = {
  token: {
    colorPrimary: '#1890ff',
  },
};
```

## ConfigProvider가 하는 일

[ConfigProvider](https://ant.design/components/config-provider/)는 자신 아래의 React 컴포넌트에 공통 설정을 넘긴다. React의 context로 전달하므로, 렌더 트리 안의 컴포넌트가 그 설정을 읽을 수 있다.

```tsx
import React from 'react';
import { ConfigProvider } from 'antd';

// ...
const Demo: React.FC = () => (
  <ConfigProvider direction="rtl">
    <App />
  </ConfigProvider>
);

export default Demo;
```

테마를 바꿀 때는 `theme`를 `ConfigProvider`에 넘긴다.

`message.xxx`, `Modal.xxx`, `notification.xxx` 같은 정적 메서드에는 `ConfigProvider`가 적용되지 않는다고 Customize Theme이 경고한다. 이 메서드들은 `ReactDOM.render`로 새 React 트리를 만들기 때문에, 현재 코드의 context와 다르다. context가 필요하면 `Modal.useModal`이 돌려주는 엔티티와 `contextHolder`를 쓰거나, [App](https://ant.design/components/app/) 컴포넌트로 `contextHolder`를 직접 심는 일을 줄일 수 있다.

Content Security Policy가 켜져 있으면, 일부 컴포넌트의 wave 효과를 위해 `csp`를 설정할 수 있다.

```tsx
<ConfigProvider csp={{ nonce: 'YourNonceCode' }}>
  <Button>My Button</Button>
</ConfigProvider>
```

## 전역 Design Token 바꾸기

`theme`의 `token`으로 Design Token을 전역에서 바꾼다. 다른 토큰에 영향을 주는 토큰을 Seed Token이라고 부른다.

```tsx
import React from 'react';
import { Button, ConfigProvider, Space } from 'antd';

const App: React.FC = () => (
  <ConfigProvider
    theme={{
      token: {
        // Seed Token, 넓은 범위에 영향
        colorPrimary: '#00b96b',
        borderRadius: 2,

        // 파생 토큰, 좁은 범위에 영향
        colorBgContainer: '#f6ffed',
      },
    }}
  >
    <Space>
      <Button type="primary">Primary</Button>
      <Button>Default</Button>
    </Space>
  </ConfigProvider>
);

export default App;
```

## 미리 준비된 알고리즘

`algorithm`을 바꾸면 다른 느낌의 테마를 빨리 만들 수 있다. 기본으로 세 가지가 있다.

- 기본 알고리즘 `theme.defaultAlgorithm`
- 어두운 알고리즘 `theme.darkAlgorithm`
- 조밀한 알고리즘 `theme.compactAlgorithm`

여러 알고리즘을 배열로 넣으면 순서대로 적용된다. 어두운 테마와 조밀한 테마를 함께 쓸 수 있다.

```tsx
import React from 'react';
import { Button, ConfigProvider, Input, Space, theme } from 'antd';

const App: React.FC = () => (
  <ConfigProvider
    theme={{
      // 1. 어두운 알고리즘만 사용
      algorithm: theme.darkAlgorithm,

      // 2. 어두운 알고리즘과 조밀한 알고리즘을 함께 사용
      // algorithm: [theme.darkAlgorithm, theme.compactAlgorithm],
    }}
  >
    <Space>
      <Input placeholder="Please Input" />
      <Button type="primary">Submit</Button>
    </Space>
  </ConfigProvider>
);

export default App;
```

## 컴포넌트 토큰

전역 Design Token 외에, 각 컴포넌트는 자기 Component Token을 가진다. 한 컴포넌트의 토큰을 바꿔도 다른 컴포넌트에는 영향이 없다. 그 컴포넌트가 쓰는 다른 Design Token도 여기서 덮어쓸 수 있다.

기본값에서 컴포넌트 토큰은 전역 토큰을 덮어쓰기만 하고, Seed Token을 바탕으로 다시 계산하지 않는다. `5.8.0` 이상에서는 컴포넌트 토큰에 `algorithm`을 줄 수 있다. `true`이면 전역과 같은 알고리즘을 쓰고, 알고리즘이나 알고리즘 배열을 직접 넘길 수도 있다.

```tsx
import React from 'react';
import { Button, ConfigProvider, Divider, Input, Space } from 'antd';

const App: React.FC = () => (
  <>
    <ConfigProvider
      theme={{
        components: {
          Button: {
            colorPrimary: '#00b96b',
            algorithm: true, // 알고리즘 켜기
          },
          Input: {
            colorPrimary: '#eb2f96',
            algorithm: true, // 알고리즘 켜기
          },
        },
      }}
    >
      <Space>
        <div style={{ fontSize: 14 }}>Algorithm Enabled:</div>
        <Input placeholder="Please Input" />
        <Button type="primary">Submit</Button>
      </Space>
    </ConfigProvider>
    <Divider />
    <ConfigProvider
      theme={{
        components: {
          Button: {
            colorPrimary: '#00b96b',
          },
          Input: {
            colorPrimary: '#eb2f96',
          },
        },
      }}
    >
      <Space>
        <div style={{ fontSize: 14 }}>Algorithm Disabled:</div>
        <Input placeholder="Please Input" />
        <Button type="primary">Submit</Button>
      </Space>
    </ConfigProvider>
  </>
);

export default App;
```

## 움직임 끄기

내장 상호작용 애니메이션이 페이지 성능에 영향을 주는 극단적인 경우에는 `token`의 `motion`을 `false`로 둘 수 있다.

```tsx
<ConfigProvider theme={{ token: { motion: false } }}>{nodes}</ConfigProvider>
```

## 테마를 동적으로 바꾸기

v5부터는 `ConfigProvider`의 `theme`만 바꾸면 추가 설정 없이 테마를 바꿀 수 있다.

```tsx
import React, { useState } from 'react';
import { Button, ColorPicker, ConfigProvider, Divider, Input, Space } from 'antd';

const App: React.FC = () => {
  const [primary, setPrimary] = useState('#1677ff');

  return (
    <>
      <ColorPicker showText value={primary} onChange={(color) => setPrimary(color.toHexString())} />
      <Divider />
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: primary,
          },
        }}
      >
        <Space>
          <Input placeholder="Please Input" />
          <Button type="primary">Submit</Button>
        </Space>
      </ConfigProvider>
    </>
  );
};

export default App;
```

## 중첩 테마

`ConfigProvider`를 중첩하면 페이지의 일부에만 다른 테마를 줄 수 있다. 자식 테마에서 바꾸지 않은 Design Token은 부모 테마를 이어받는다.

```tsx
import React from 'react';
import { Button, ConfigProvider, Space } from 'antd';

const App: React.FC = () => (
  <ConfigProvider
    theme={{
      token: {
        colorPrimary: '#1677ff',
      },
    }}
  >
    <Space>
      <Button type="primary">Theme 1</Button>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#00b96b',
          },
        }}
      >
        <Button type="primary">Theme 2</Button>
      </ConfigProvider>
    </Space>
  </ConfigProvider>
);

export default App;
```

## 현재 테마의 토큰 읽기

현재 테마의 Design Token을 쓰려면 `theme.useToken`을 쓴다.

```tsx
import React from 'react';
import { theme } from 'antd';

const { useToken } = theme;

const App: React.FC = () => {
  const { token } = useToken();

  return (
    <div
      style={{
        backgroundColor: token.colorPrimaryBg,
        padding: token.padding,
        borderRadius: token.borderRadius,
        color: token.colorPrimaryText,
        fontSize: token.fontSize,
      }}
    >
      Use Design Token
    </div>
  );
};

export default App;
```

React 생명주기 밖에서 토큰이 필요하면 `theme.getDesignToken()`을 쓴다. `ConfigProvider`와 같이 `theme` 설정 객체를 넘길 수 있다.

## theme의 주요 속성

Customize Theme의 Theme API가 적는 속성은 다음과 같다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `token` | Design Token을 수정 | - |
| `inherit` | 상위 ConfigProvider의 테마를 상속 | `true` |
| `algorithm` | 테마 알고리즘을 수정. 함수 또는 함수 배열 | `defaultAlgorithm` |
| `components` | 컴포넌트에 적용할 Component Token과 Alias Token을 수정 | - |
| `cssVar` | CSS 변수 설정 | - |
| `hashed` | 해시 className에 대한 스타일 보정 | `true` |
| `zeroRuntime` | 런타임에 스타일을 만들지 않는 모드. CSS 파일을 따로 가져와야 함. 6.0.0 | `false` |

`theme`가 `undefined`에서 객체로, 또는 객체에서 `undefined`로 바뀌면 컴포넌트가 다시 마운트될 수 있다. `theme`가 `undefined`이면 Provider 층이 빠지기 때문이다. 해결은 `undefined` 대신 빈 객체 `{}`를 넘기는 것이다.

## ConfigProvider의 주요 props

ConfigProvider API가 학습 초기에 쓰는 설정은 다음과 같다.

| 속성 | 설명 | 기본값 |
| --- | --- | --- |
| `componentDisabled` | antd 컴포넌트의 `disabled`를 설정. 4.21.0 | - |
| `componentSize` | antd 컴포넌트 크기. `small` \| `medium` \| `large` | - |
| `csp` | Content Security Policy 설정. `{ nonce: string }` | - |
| `direction` | 레이아웃 방향. `ltr` \| `rtl` | `ltr` |
| `getPopupContainer` | 팝업 요소의 컨테이너 | `() => document.body` |
| `locale` | 언어 패키지. `antd/locale`에서 찾음 | - |
| `prefixCls` | 접두 className | `ant` |
| `renderEmpty` | 컴포넌트의 빈 내용 | - |
| `theme` | 테마. Customize Theme 참고. 5.0.0 | - |
| `variant` | 데이터 입력 컴포넌트의 variant. `outlined` \| `filled` \| `borderless` \| `underlined` | - |
| `virtual` | `false`이면 가상 스크롤을 끔 | - |

언어를 바꾸는 공식 예는 `antd/locale/en_US`, `antd/locale/zh_CN`을 `locale`에 넘긴다. 날짜 컴포넌트의 언어는 dayjs locale도 함께 맞춰야 한다는 FAQ가 ConfigProvider 페이지에 있다.

컴포넌트 크기를 한꺼번에 바꾸는 예는 다음과 같다.

```tsx
<ConfigProvider componentSize={componentSize}>
  <Space size={[0, 16]} style={{ width: '100%' }} vertical>
    <Input />
    {/* DatePicker, Select, Table 등 */}
  </Space>
</ConfigProvider>
```

`ConfigProvider.config()`는 Modal, Message, Notification의 정적 설정을 바꾼다. hooks에는 적용되지 않는다. `ConfigProvider.useConfig()`는 부모 Provider의 `componentDisabled`, `componentSize`를 읽는다. 5.3.0부터다.

컴포넌트별 공통 props는 `button`, `form`, `input`, `table`처럼 컴포넌트 이름의 키로 전역 설정할 수 있다. 자세한 키 목록은 ConfigProvider 페이지의 Component Config에 있다.

## Zero Runtime, 정적 토큰, Theme Editor

Customize Theme의 Advanced는 런타임에 스타일을 만들지 않는 `zeroRuntime`, less에 Map Token을 넣는 정적 소비, Theme Editor를 안내한다. `zeroRuntime`이 `true`이면 추가 CSS 파일을 가져와야 한다. React 생명주기 밖에서는 `theme.getDesignToken()`을 쓰고, less-loader의 `modifyVars`에 Map Token을 넣을 수 있다. 테마를 눈으로 고치려면 [Theme Editor](https://ant.design/theme-editor)를 쓴다.

`cssVar`의 `prefix`는 CSS 변수 접두이고 기본은 ConfigProvider의 `prefixCls`와 같은 `ant`다. `key`는 현재 테마의 고유 키이며 React 18에서는 기본이 `useId`다.

## Seed Token

확인 시점 Customize Theme의 Seed Token 이름은 다음과 같다. 브랜드 색, 상태 색, 글꼴, 크기, 움직임, 쌓임 순서의 출발점이다.

| 이름 | 쓰임 |
| --- | --- |
| `colorPrimary` | 브랜드 주색 |
| `colorSuccess` | 성공 |
| `colorWarning` | 경고 |
| `colorError` | 오류 |
| `colorInfo` | 정보 |
| `colorTextBase` | 텍스트 색 파생의 바탕. 코드에서 직접 쓰지 말라고 문서가 적는다 |
| `colorBgBase` | 배경 색 파생의 바탕. 코드에서 직접 쓰지 말라고 문서가 적는다 |
| `colorLink` | 링크 색. Seed이면서 Alias로도 쓰인다 |
| `fontFamily` | 기본 글꼴 |
| `fontFamilyCode` | 코드 글꼴 |
| `fontSize` | 기본 글자 크기 |
| `lineWidth` | 기본 선 두께 |
| `lineType` | 기본 선 스타일 |
| `borderRadius` | 기본 모서리 |
| `controlHeight` | 기본 컨트롤 높이 |
| `sizeUnit` | 크기 단계의 단위 |
| `sizeStep` | 크기 단계 |
| `sizePopupArrow` | 팝업 화살표 크기 |
| `zIndexBase` | 기본 z-index |
| `zIndexPopupBase` | 팝업 z-index |
| `opacityImage` | 이미지 불투명도 |
| `wireframe` | 와이어프레임 스타일 |
| `motion` | 움직임 사용 여부 |
| `motionUnit` | 움직임 시간 단위 |
| `motionBase` | 움직임 시간 바탕 |
| `motionEaseOutCirc` 등 | 움직임 곡선 |
| `blue`, `purple`, `cyan`, `green`, `magenta`, `pink`, `red`, `orange`, `yellow`, `volcano`, `geekblue`, `lime`, `gold` | 프리셋 색 |

## Map Token과 Alias Token

Map Token은 Seed에서 파생된다. 확인 시점 표에는 `colorPrimaryBg`, `colorPrimaryHover`, `colorText`, `colorBgContainer`, `colorBorder`, `fontSizeLG`, `controlHeightLG`, `borderRadiusLG`, `motionDurationMid`, `sizeMD`처럼 단계가 붙은 이름이 있다. 화면 너비 토큰 `screenXS`부터 `screenXXXL`까지도 Map 쪽에 있다.

Alias Token은 Map을 별칭으로 쓰거나 조금 가공한 값이다. 확인 시점 표에는 `colorTextHeading`, `colorTextPlaceholder`, `colorIcon`, `colorSplit`, `margin`, `padding`, `boxShadow`, `controlOutline`, `linkDecoration` 등이 있다. Map은 Seed를 모두 포함하고, Alias는 Seed와 Map을 모두 포함한다.

값을 하나씩 외우기보다, 대부분의 테마는 Seed를 바꾸고 필요할 때 Map이나 Alias를 덮어쓴다고 보면 된다. 숫자 기본값과 타입 열은 공식 Customize Theme 페이지의 토큰 표에서 확인한다.

## ConfigProvider 공식 예와 FAQ

공식 예는 Locale, Direction, Component size, Theme, Custom Wave, Static function이다. Locale 예는 `antd/locale`의 언어 패키지를 `locale`에 넘긴다. Direction 예는 `direction="rtl"`로 오른쪽에서 왼쪽으로 배치한다. Custom Wave는 클릭 물결 효과를 바꾼다. Static function 예는 `ConfigProvider.config()`로 정적 메서드의 설정을 바꾼다.

Component Config는 `alert`, `button`, `form`, `input`, `table`처럼 컴포넌트 이름 키로 그 컴포넌트의 기본 props를 전역 설정한다. WaveConfig는 `disabled`, `showEffect`로 클릭 효과를 끈다.

FAQ는 다음을 적는다.

- 새 언어를 보태려면 Internationalization의 Adding new language를 본다.
- 날짜 컴포넌트 언어가 안 바뀌면 dayjs locale도 맞춘다.
- `getPopupContainer`를 전역으로 부모에 붙이면 Modal은 트리거가 없어 `triggerNode is undefined` 오류가 날 수 있다.
- `message.info`, `notification.open`, `Modal.confirm` 안의 내용은 ConfigProvider의 `prefixCls`, `theme`를 읽지 못한다. hooks나 `App`을 쓴다.
- Vite 프로덕션에서 로케일이 안 먹으면 CJS default export를 `enUS.default`처럼 다뤄야 할 수 있다. `antd/locale`에서 바로 가져오는 편이 낫다.
- `prefixCls`는 `ConfigProvider.config`, `holderRender` 안의 ConfigProvider, `message.config` 순으로 뒤의 값이 앞의 값을 덮는다.

## 이 노트가 펼치지 않은 범위

Seed·Map·Alias 표의 타입과 기본값 열 전체, ConfigProvider Component Config의 컴포넌트별 키 전체, Locale·Direction 데모의 긴 예 코드는 공식 페이지에서 확인한다.
