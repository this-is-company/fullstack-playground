# URI

목적지: [https://developer.mozilla.org/en-US/docs/Web/URI](https://developer.mozilla.org/en-US/docs/Web/URI)  
All 드롭다운 라벨: **URI** (Technologies)

## 이 주제는 무엇인가

URI(Uniform Resource Identifier)는 웹의 “자원”을 가리키는 식별자다. HTTP 요청의 대상이 되는 경우가 많고, 그때 URI는 문서, 사진, 이진 데이터의 위치를 나타낸다. 가장 흔한 URI가 URL이며, 흔히 웹 주소라고 부른다.

URI는 자원을 가져오는 일 말고도, `<a>`의 `href`에서 메일 클라이언트를 열거나 문자를 보내거나 JavaScript를 실행하는 데 쓰일 수 있다. 링크, CSS의 `url()`, `fetch` 주소가 모두 이 체계 위에 있다.

## 주요 용어

한 URL을 부품으로 나누면 이렇다.

```text
http://www.example.com:80/path/to/myfile.html?key1=value1&key2=value2#SomewhereInTheDocument
```

- **Scheme**: `:` 앞의 첫 부분. 브라우저가 자원을 가져올 프로토콜을 가리킨다. 위 예에서는 `http`.
- **Authority**: scheme 다음과 path 앞. `user` 정보, `host`, `port`를 가질 수 있다.
- **Path**: authority 다음. 보통 계층 구조로, 그 scheme과 authority 안에서 자원을 가리킨다.
- **Query**: path 다음. 계층이 아닌 데이터. `?`로 시작한다.
- **Fragment**: 끝의 `#` 이후. 문서의 한 구역처럼 자원의 일부를 가리킨다. 자원을 요청할 때 서버로 보내지 않고, 받은 뒤 브라우저가 처리한다.

## MDN이 보여 주는 하위 구역

도착 페이지는 **Reference**, 가이드 한 줄, **Specifications**이다.

### Reference

[URI reference](https://developer.mozilla.org/en-US/docs/Web/URI/Reference)가 같은 다섯 부품을 나열한다.

- Schemes — [URI schemes](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes)
- Authority
- Path
- Query
- Fragment — [URI fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)

Schemes 페이지가 보여 준 흔한 scheme: `blob`, `data`, `file`, `ftp`, `http` / `https`, `javascript`, `mailto`, `resource`, `ssh`, `tel`, `urn`, `view-source`, `ws` / `wss`.

### Guides

- Choosing between www and non-www URLs

[URI guides](https://developer.mozilla.org/en-US/docs/Web/URI/Guides)에도 이 가이드 하나만 있다.

### Specifications

허브의 명세 표에는 “Unknown specification”만 보인다. 부품 페이지도 같은 표시다.

## 짧은 예

```html
<a href="https://example.com/docs?lang=ko#http">HTTP 노트로</a>
<a href="mailto:help@example.com">메일 보내기</a>
```

첫 링크는 `https` scheme, `example.com` host, `/docs` path, `lang=ko` query, `http` fragment다. `#http`는 서버 요청에 실리지 않고, 문서를 받은 뒤 해당 위치로 이동한다. 둘째 링크는 자원을 가져오지 않고 메일 클라이언트를 연다.
