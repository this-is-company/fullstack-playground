# Server Components, Server Functions, 지시어

확인일: 2027-01-02

공식 출처:

- https://react.dev/reference/rsc/server-components
- https://react.dev/reference/rsc/server-functions
- https://react.dev/reference/rsc/directives
- https://react.dev/reference/rsc/use-client
- https://react.dev/reference/rsc/use-server

## Server Components

[Server Components](https://react.dev/reference/rsc/server-components)는 번들링 전에, 클라이언트 앱이나 SSR 서버와 다른 환경에서 미리 렌더되는 컴포넌트다. 이 별도 환경이 React Server Components에서 말하는 “서버”다. Server Component는 CI 서버에서 빌드 때 한 번 실행되거나, 웹 서버에서 요청마다 실행될 수 있다.

React 19의 Server Components는 안정이며 마이너 버전 사이에서 깨지지 않는다고 적는다. 다만 번들러나 프레임워크가 Server Components를 구현할 때 쓰는 하위 API는 semver를 따르지 않고, React 19.x 마이너 사이에서 바뀔 수 있다. 번들러·프레임워크를 만들 때는 특정 React 버전에 고정하거나 Canary를 쓰라고 권한다.

### 서버 없이 쓰기

Server Component는 빌드 때 파일 시스템이나 정적 콘텐츠를 읽을 수 있으므로 웹 서버가 없어도 된다. Effect로 클라이언트에서 정적 내용을 가져오면, 마크다운 라이브러리를 추가로 내려받고 첫 렌더 뒤에 두 번째 요청을 기다린다. Server Component에서는 렌더 중에 파일을 읽고, 비싼 라이브러리는 번들에 넣지 않는다. 렌더 결과는 HTML로 SSR되어 CDN에 올라갈 수 있다. 클라이언트는 원래 `Page` 컴포넌트나 마크다운 라이브러리를 보지 않고, 렌더된 출력만 본다.

Server Component는 `async` 함수일 수 있다. 렌더 중에 `await`할 수 있다.

### 서버에서 쓰기

요청 중에 웹 서버에서 Server Component를 실행하면, API를 따로 만들지 않고 데이터 계층에 접근할 수 있다. 앱이 번들되기 전에 렌더되고, 데이터와 JSX를 Client Component에 props로 넘길 수 있다. Effect로 클라이언트에서 노트와 작성자를 차례로 가져오면 폭포가 생긴다. Server Component에서는 렌더 중에 데이터베이스를 읽는다.

번들러는 데이터, 렌더된 Server Component, 동적인 Client Component를 한 번들로 합친다. 선택적으로 SSR해서 초기 HTML을 만든다. 페이지가 로드되면 브라우저는 원래 `Note`와 `Author`를 보지 않고 렌더 결과만 받는다. Server Component는 서버에서 다시 가져와 동적으로 만들 수 있다.

### 컨텍스트와 상호작용

Server Component는 컨텍스트를 만들 수 없다. `'use client'` 모듈에서 내보낸 컨텍스트 제공자는 렌더할 수 있다.

```js
// user-context.js
'use client';
import { createContext } from 'react';

export const UserContext = createContext(null);
```

```js
import { UserContext } from './user-context';

export async function Layout({ children }) {
  const currentUser = await getCurrentUser();
  return (
    <UserContext value={currentUser}>
      {children}
    </UserContext>
  );
}
```

이 제공자 안의 Client Component는 `use`나 `useContext`로 값을 읽는다.

Server Component는 브라우저로 보내지지 않으므로 `useState` 같은 상호작용 API를 쓸 수 없다. 상호작용이 필요하면 `"use client"` Client Component와 조합한다.

Server Component를 나타내는 지시어는 없다. `"use server"`는 Server Function용이다.

## Server Functions

[Server Functions](https://react.dev/reference/rsc/server-functions)는 Client Component가 서버에서 실행되는 async 함수를 호출하게 한다. 2024년 9월까지는 모든 Server Function을 “Server Actions”라고 불렀다. Server Function을 action prop에 넘기거나 action 안에서 호출하면 Server Action이지만, 모든 Server Function이 Server Action은 아니다.

`"use server"`로 Server Function을 정의하면, 프레임워크가 그 함수에 대한 참조를 만들어 Client Component에 넘긴다. 클라이언트에서 그 함수를 호출하면 React가 서버에 요청을 보내 함수를 실행하고 결과를 돌려준다. Server Function은 Server Component에서 만들어 Client Component에 props로 넘기거나, Client Component가 import해서 쓸 수 있다.

```js
function EmptyNote() {
  async function createNoteAction() {
    'use server';
    await db.notes.create();
  }

  return <Button onClick={createNoteAction} />;
}
```

Client Component는 `"use server"` 파일에서 Server Function을 가져올 수도 있다.

```js
// actions.js
"use server";

export async function createNote() {
  await db.notes.create();
}
```

클라이언트에서 호출할 때 인수는 직렬화되어 서버로 간다. 반환값도 직렬화되어 클라이언트로 온다. Action 안에서 Server Function을 호출할 수 있다. `await` 뒤의 상태 갱신은 자동으로 Transition으로 표시되지 않으므로, 필요하면 다시 `startTransition`으로 감싼다.

Server Functions를 구현하는 번들러·프레임워크 하위 API도 React 19.x 마이너 사이에서 바뀔 수 있다고 페이지가 적는다.

## 지시어

[Directives](https://react.dev/reference/rsc/directives)는 React Server Components와 호환되는 번들러에 주는 지시이다.

### use client

[`'use client'`](https://react.dev/reference/rsc/use-client)는 어떤 코드가 클라이언트에서 실행되는지 표시한다. 파일 맨 위에 두면 그 모듈과 전이 의존성이 클라이언트 코드가 된다.

```js
'use client';

import { useState } from 'react';
import { formatDate } from './formatters';
import Button from './button';

export default function RichTextEditor({ timestamp, text }) {
  const date = formatDate(timestamp);
  const editButton = <Button />;
  // ...
}
```

Server Component가 `'use client'` 파일을 import하면, 호환 번들러는 그 import를 서버 실행 코드와 클라이언트 실행 코드의 경계로 본다. `'use client'`는 파일 맨 앞, import보다 위에 있어야 하며 작은따옴표나 큰따옴표로 적는다. 백틱은 쓰지 않는다. 다른 클라이언트 모듈에서 import하면 지시어는 효과가 없다.

Server Component가 `'use client'` 모듈에서 값을 가져올 때, Client Component에 넘길 수 있는 값은 React 컴포넌트이거나 직렬화 가능한 props다. 그 밖의 사용은 예외를 던진다.

### use server

[`'use server'`](https://react.dev/reference/rsc/use-server)는 클라이언트 코드가 호출할 수 있는 서버 쪽 함수를 표시한다.

```js
async function addToCart(data) {
  'use server';
  // ...
}
```

함수마다 표시하는 대신, 파일 맨 위에 `'use server'`를 두면 그 파일의 모든 내보내기가 Server Function이 되고 클라이언트 코드에서도 import할 수 있다.

## 이 노트에서 펼치지 않은 공식 페이지

- Server Components의 async 컴포넌트 세부, 직렬화 가능한 props 전체 목록
- Server Functions의 나머지 예와 오류 처리 세부
- `'use client'`, `'use server'` 페이지의 나머지 Usage와 Caveats 전체
- Server Components를 구현하는 번들러 하위 API
