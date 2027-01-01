# Security

목적지: [https://developer.mozilla.org/en-US/docs/Web/Security](https://developer.mozilla.org/en-US/docs/Web/Security)  
All 드롭다운 라벨: **Security** (Topics)

## 이 주제는 무엇인가

웹 보안은 보통 공격자라고 부르는 악의적 제삼자가 웹사이트와 사용자를 해치지 못하게 지키는 실천이다. 피해는 평판, 금전, 심지어 신체에까지 이를 수 있다. 사용자에게만 보여야 할 데이터나, 특정 사용자만 할 수 있어야 할 동작을 노린다.

MDN 보안 문서는 네 구역으로 나뉜다. **Attacks**, **Defenses**, **Threat modeling**, **Authentication**. 그 앞에 개발자가 따를 핵심 실천을 먼저 적는다.

## 주요 용어

- **Attack**: 공격자가 목표를 이루는 구체적 기법. XSS, CSRF, 클릭재킹 등.
- **Defense / mitigation**: 공격을 막거나 줄이는 기능이나 실천. 한 방어가 여러 공격을 막고, 한 공격을 막으려면 여러 방어가 필요할 수 있다.
- **Threat modeling**: 사이트가 마주한 위협과 그에 맞는 방어를 구조적으로 정리하는 과정.
- **Authentication**: 사용자 같은 주체가 주장하는 신원인지 확인하는 일.
- **Session management**: 로그인한 상태를 사이트가 기억하는 방법. 세션 쿠키나 JWT가 흔하다.
- **HTTPS / TLS**: 전송 중 데이터를 암호화하는 연결과, 그 바탕 기술.
- **CSP**: 페이지가 불러올 자원과 실행할 스크립트를 제한하는 정책.
- **Same-origin policy**: 한 origin의 콘텐츠가 다른 origin의 상태에 접근하는 범위를 제한한다.
- **SRI**: Subresource Integrity. CDN 등 외부 스크립트·스타일이 기대한 내용인지 확인한다.

## MDN이 보여 주는 하위 구역

### Core security practices

허브가 든 핵심 실천의 요지:

- 모든 페이지와 하위 자원을 HTTPS로 제공한다.
- CSP를 설정한다. 가능하면 strict CSP, 아니면 적어도 인라인 JavaScript를 막는다. `frame-ancestors`와 `require-trusted-types-for`도 언급한다.
- 교차 origin 요청을 통제하고, fetch metadata를 고려한다.
- 쿠키의 `SameSite`, `Secure`, `HttpOnly`를 제한하고, 로그인 쿠키의 수명을 짧게 한다.
- 입력을 검증하고, 페이지에 넣기 전에 인코딩하거나 살균한다.
- 외부 스크립트에 Subresource Integrity를 쓴다.
- 강한 인증을 쓴다. 비밀번호만 쓰지 말고, 가능하면 passkey, 아니면 TOTP.
- 소스 접근, 비밀, 의존성을 운영 보안으로 관리한다.

### Attacks

허브와 [Attacks](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks)가 같은 이름을 보여 준다.

- Clickjacking
- Cross-site request forgery (CSRF)
- Cross-site leaks (XS-Leaks)
- Cross-site scripting (XSS)
- Insecure Direct Object Reference (IDOR)
- Manipulator in the Middle (MITM)
- Phishing
- Prototype pollution
- Server Side Request Forgery (SSRF)
- Subdomain takeover
- Supply chain attacks

이 노트는 공격이 무엇인지와 방어 이름만 적는다. 재현 절차는 다루지 않는다.

### Defenses

허브가 나열한 방어:

- Certificate transparency
- Input validation
- Mixed content blocking
- Operational security
- Same-origin policy
- Secure contexts
- Subresource integrity
- Transport Layer Security (TLS)
- User activation

CSP나 trusted types처럼, 일부 방어는 해당 기술 구역에 있다고 허브가 밝힌다.

[Defenses](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses) 페이지에는 허브 목록에 없는 **Local network access**가 더 있다.

### Threat modeling

허브는 위협 모델링이 무엇인지 설명하고, 하위 가이드 목록은 적지 않는다. [Threat modeling](https://developer.mozilla.org/en-US/docs/Web/Security/Threat_modeling)이 보여 준 관련 문서:

- Threat modeling frameworks and tools
- Example threat model

그 페이지는 위협 모델을 네 질문으로 정리한다. 무엇을 만들고 있는가, 무엇이 잘못될 수 있는가, 그에 대해 무엇을 할 것인가, 충분히 잘했는가.

### Authentication

허브와 [Authentication](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication)이 적은 방법:

- Passwords
- One-time passwords (OTP)
- Federated identity
- Passkeys

세션 관리 모범 사례도 이 구역에 있다.

### HTTP Observatory

사이트가 보안 실천을 따르는지 검사하는 도구. Practical security implementation guides로 연결된다.

## 짧은 예

서버가 페이지 응답에 CSP를 붙여, 기본적으로 같은 origin의 자원만 불러오게 할 수 있다. [Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy)

```http
Content-Security-Policy: default-src 'self' http://example.com;
```

`default-src`는 다른 fetch 지시문의 기본값이다. 인라인 스크립트를 막는 정책은 XSS 완화와 연결된다. 정책을 너무 좁히면 필요한 스크립트까지 막히므로, 실제로 쓰는 origin에 맞춰 지시문을 나눈다.
