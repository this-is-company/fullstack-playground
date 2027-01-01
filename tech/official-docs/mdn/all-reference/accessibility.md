# Accessibility

목적지: [https://developer.mozilla.org/en-US/docs/Web/Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)  
All 드롭다운 라벨: **Accessibility** (Technologies)

## 이 주제는 무엇인가

웹 접근성은 능력이 어떤 식으로든 제한된 사람을 포함해, 가능한 한 많은 사람이 웹사이트를 쓰게 하는 일이다. MDN은 이를 **A11y**라고 줄여 부르기도 한다. Hearing, movement, sight, cognitive ability가 달라도 웹이 동작해야 한다는 W3C 문장을 인용한다.

모양만 버튼인 `<div>`는 키보드와 스크린 리더에서 버튼이 아닐 수 있다. 올바른 HTML 요소, 대체 텍스트, 키보드 조작, ARIA가 여기서 다시 필요해진다.

## 주요 용어

- **A11y**: Accessibility의 줄임. a와 y 사이에 글자가 11개라는 뜻이다.
- **Assistive technology**: 스크린 리더처럼, 장애가 있는 사람이 웹을 탐색할 때 쓰는 보조 기술.
- **WAI-ARIA / ARIA**: 시맨틱이 부족한 복잡한 UI에 역할과 상태를 붙여, 브라우저와 보조 기술이 인식하게 하는 기술.
- **WCAG**: Web Content Accessibility Guidelines. 접근성 준수 권고의 기준.
- **Accessible name**: 보조 기술이 요소를 부를 때 쓰는 이름. 버튼은 안의 글자, 이미지는 `alt`, 입력칸은 연결된 `<label>`에서 기본으로 나온다.

## MDN이 보여 주는 하위 구역

도착 페이지는 세 묶음이다.

### Beginner's tutorials

Learn 쪽 Accessibility 모듈로 연결된다. 이 노트는 Learn을 반복하지 않고, 허브가 나열한 제목만 적는다.

- What is accessibility?
- Accessibility tooling and assistive technology
- HTML: A good basis for accessibility
- CSS and JavaScript accessibility best practices
- WAI-ARIA basics
- Accessible multimedia
- Mobile accessibility

### Accessibility guides

- Accessibility information for web authors
- Personalization to help browse safely
- Accessible web applications and widgets
- Keyboard-navigable JavaScript widgets
- Mobile accessibility checklist
- Understanding the Web Content Accessibility Guidelines (WCAG)
- Cognitive accessibility
- Accessibility and spatial patterns
- Web Accessibility: Understanding Colors and Luminance
- Web accessibility for seizures and physical reactions
- ARIA

[Accessibility guides](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides) 목록 페이지에는 허브의 ARIA 항목이 없고, Personalization 제목이 조금 다르다. 허브가 보여 준 이름은 위 목록이다.

### References

- ARIA reference — [ARIA reference](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference)는 두 갈래다.
  - ARIA states and properties (attributes)
  - WAI-ARIA Roles

## 짧은 예

아이콘만 있는 닫기 버튼은 보이는 글자가 없다. `aria-label`이 보조 기술에 이름을 준다. [aria-label](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label)

```html
<button aria-label="Close">
  <!-- 아이콘만 있고 글자가 없는 버튼 -->
  <svg aria-hidden="true" focusable="false" width="17" height="17"></svg>
</button>
```

보이는 라벨 글자가 이미 있으면 `aria-labelledby`를 우선한다. 이미지에는 먼저 `alt`를 둔다.
