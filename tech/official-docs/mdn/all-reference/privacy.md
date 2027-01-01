# Privacy

목적지: [https://developer.mozilla.org/en-US/docs/Web/Privacy](https://developer.mozilla.org/en-US/docs/Web/Privacy)  
All 드롭다운 라벨: **Privacy** (Topics)

## 이 주제는 무엇인가

웹 프라이버시는 사용자가 자기 데이터가 어떻게 수집·저장·사용되는지 통제할 권리와, 그 데이터를 함부로 쓰지 않는 일이다. 은행, 쇼핑, 세금처럼 개인 정보를 맡기는 일에서 사이트에 대한 신뢰가 전제된다. 정보가 잘못된 손에 들어가면 프로파일링, 원치 않는 광고, 신원 도용, 금전 피해로 이어질 수 있다.

브라우저는 이미 여러 보호 기능을 갖고 있지만, 개발자도 필요한 데이터만 모으고, 책임 있게 쓰고, 안전하게 옮기고 보관해야 한다. MDN은 보안 없이 프라이버시를 지키는 사이트를 만들기 어렵다고 적는다.

이 목적지는 여러 가이드의 허브가 아니라, 한 편의 긴 문서다. 아래 하위 구역은 그 문서의 제목이다.

## 주요 용어

- **Privacy**: 데이터 수집·저장·사용을 사용자가 통제하고, 개발자가 책임 있게 다루는 일.
- **Security**: 비인가 접근으로부터 데이터와 시스템을 지키는 일.
- **Personal information**: 사용자를 설명하는 정보. 연락처, 공식 식별자, 건강 정보, 생체 정보 등.
- **Private information**: 공개하고 싶지 않은 정보. 법으로 보호되는 것도 있고, 개인 선호인 것도 있다.
- **PII**: Personally identifiable information. 특정 개인을 찾아내거나 식별하는 데 쓸 수 있는 정보.
- **Tracking**: 여러 사이트에 걸친 사용자 활동을 기록하는 일.
- **Fingerprinting**: 쿠키, 브라우저, 설치 글꼴처럼 다른 사용자와 구별되는 데이터로 사용자를 식별하는 일.
- **Link decorating**: 링크 URL에 캠페인이나 식별 파라미터를 붙여 출처를 드러내는 일.

## MDN이 보여 주는 하위 구역

### Defining privacy terms and concepts

- Privacy and its relationship with security
- Personal and private information
- Personally identifiable information
- Tracking
- Fingerprinting

### Privacy features provided by browsers

- HTTPS by default
  - Certificate Transparency
  - HTTP Strict Transport Security (HSTS)
  - HTTP/2
- Opt-in for "powerful features"
- Anti-tracking technology

### Privacy considerations for client-side developers

### Collect data ethically

- Don't collect more data than you need
- Communicate clearly how you are going to use the data you collect
- Delete the data once you have finished with it

### Cut down on tracking

### Carefully manage third-party resources

### Protect user data

## 짧은 예

외부 링크로 이동할 때 `Referer`를 보내지 않게 할 수 있다. MDN은 `rel="noreferrer"`를 대시 없이 쓴다고 적는다. [Referrer-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy)

```html
<a href="https://example.com" rel="noreferrer">외부 문서</a>
```

사이트 전체에 정책을 걸려면 응답 헤더를 쓸 수 있다.

```http
Referrer-Policy: strict-origin-when-cross-origin
```

로그아웃 뒤에는 `Clear-Site-Data`로 캐시, 쿠키, 저장소를 지우라고 Privacy 문서가 안내한다.
