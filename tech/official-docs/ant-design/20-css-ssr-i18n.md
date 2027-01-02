# CSS, SSR, 국제화, 공통 props

확인일: 2027-01-02

공식 출처:

- https://ant.design/docs/react/compatible-style/
- https://ant.design/docs/react/server-side-rendering/
- https://ant.design/docs/react/i18n/
- https://ant.design/docs/react/common-props/
- https://ant.design/docs/react/use-custom-date-library/

Getting Started와 소개 문서가 개발 다음으로 가리키는 고급 문서 가운데, 테마는 [02-theme-and-config-provider.md](02-theme-and-config-provider.md)에 있다. 이 노트는 CSS 호환, 서버 렌더링, 국제화, 공통 props, 사용자 정의 날짜 라이브러리를 다룬다.

## CSS Compatible

[CSS Compatible](https://ant.design/docs/react/compatible-style/)는 기본 스타일 호환을 다룬다. Ant Design은 최신 모던 브라우저 두 버전을 지원한다고 적는다. 더 오래된 브라우저는 `@ant-design/cssinjs`의 `StyleProvider`로 낮춘다.

| 기능 | 버전 | 최소 Chrome | 낮추는 방법 |
| --- | --- | --- | --- |
| `:where` | `>=5.0.0` | 88 | `<StyleProvider hashPriority="high">` |
| CSS Logical Properties | `>=5.0.0` | 89 | `legacyLogicalPropertiesTransformer` |

`:where`는 CSS-in-JS의 선택자 특정도를 낮춰 커스텀 스타일 비용을 줄인다. 끄려면 `hashPriority`를 `high`로 둔다.

```tsx
import { StyleProvider } from '@ant-design/cssinjs';

export default () => (
  <StyleProvider hashPriority="high">
    <MyApp />
  </StyleProvider>
);
```

문서의 나머지 절은 다음과 같다.

- `@layer`: 5.17.0부터 설정할 수 있고, 기본은 꺼져 있다.
- autoPrefixer: 접두어가 필요한 빌드 설정.
- Rem Adaptation: `px2remTransformer`로 px를 rem으로 바꾼다.
- Shadow DOM Usage: Shadow DOM에서는 `StyleProvider`의 `container`로 스타일 삽입 위치를 정한다.
- Compatible with Third-party Style Libraries: antd의 `@layer`, Tailwind의 `@layer` 순서, `reset.css`와 `antd.css`, 다른 CSS-in-JS, SSR 장면.

## Server Side Rendering

[Server Side Rendering](https://ant.design/docs/react/server-side-rendering/)는 서버 렌더링 스타일 두 가지를 적는다.

- Inline: 렌더링 때 스타일 파일을 따로 요청하지 않는다. 네트워크 요청은 줄지만 HTML이 커진다.
- Whole export: 컴포넌트 스타일을 CSS 파일로 미리 뽑아 넣는다. 페이지마다 같은 CSS를 캐시할 수 있다. 한 페이지에 테마가 여러 개면 추가로 뽑아야 한다.

Inline은 `@ant-design/cssinjs`의 `createCache`, `StyleProvider`, `extractStyle`로 서버에서 스타일을 뽑는다. Whole export는 `@ant-design/static-style-extract`의 `extractStyle`로 CSS 파일을 만든다. Custom theme와 Mixed theme 절이 테마가 있을 때의 추출을 보여 준다. Extract on demand는 쓰는 컴포넌트만 뽑는 방법이다.

## Internationalization

[Internationalization](https://ant.design/docs/react/i18n/)는 `antd`의 기본 언어가 영어라고 적고, 다른 언어는 `ConfigProvider`의 `locale`로 바꾼다고 한다.

```jsx
import { ConfigProvider } from 'antd';
import frFR from 'antd/locale/fr_FR';

return (
  <ConfigProvider locale={frFR}>
    <App />
  </ConfigProvider>
);
```

확인 시점 지원 언어 표에 한국어는 `ko_KR`이다. 날짜 컴포넌트는 dayjs locale도 맞춰야 한다.

목록에 없는 언어는 `en_US` 패키지를 바탕으로 locale을 만들어 pull request를 보내라고 Adding new language가 적는다.

## Common Props

[Common Props](https://ant.design/docs/react/common-props/)는 대부분의 `antd` 컴포넌트에 적용되는 공통 속성을 적는다. 지원하지 않는 컴포넌트는 따로 설명한다.

| 속성 | 설명 | 기본 |
| --- | --- | --- |
| `style` | 추가 스타일 | - |
| `className` | 추가 CSS 클래스 | - |
| `rootClassName` | 루트 요소의 className | - |
| `autoFocus` | 마운트 때 초점. 폼, 링크처럼 초점을 받을 수 있는 요소에만 적용 | `false` |

## 사용자 정의 날짜 라이브러리

[Use custom date library](https://ant.design/docs/react/use-custom-date-library/)는 기본 날짜 라이브러리가 Day.js라고 적는다. 다른 라이브러리로 moment, date-fns, luxon을 지원한다.

첫 방법은 `generatePicker` 또는 `generateCalendar`다. 예를 들어 moment를 쓰려면 `DatePicker.generatePicker`에 moment generate config를 넘긴다. 두 번째 방법은 webpack alias로 dayjs를 다른 구현으로 바꾸는 방식이다. DatePicker와 Calendar FAQ가 이 문서를 가리킨다.

## 이 노트가 펼치지 않은 범위

CSS Compatible의 transformer 옵션 전체, SSR의 Next.js·Umi 예 전체와 `genAntdCss` 스크립트 전체, 국제화 언어 표 전체와 새 언어 pull request 단계, 날짜 라이브러리 webpack alias 전체는 공식 페이지에서 확인한다.
