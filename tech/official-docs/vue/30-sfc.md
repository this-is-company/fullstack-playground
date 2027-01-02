# 단일 파일 컴포넌트

확인일: 2027-01-02

공식 출처:

- https://vuejs.org/guide/scaling-up/sfc.html

## 소개

Vue Single-File Components(`*.vue` 파일, **SFC**로 줄임)는 Vue 컴포넌트의 템플릿, 논리, **그리고** 스타일을 한 파일에 캡슐화하게 해 주는 특수 파일 형식이다.

공식 예는 `<script>`, `<template>`, `<style>` 블록 세 개로 `greeting`을 보여 준다. Options API는 `data()`에서 `Hello World!`를 반환하고, Composition API는 `<script setup>`에서 `ref('Hello World!')`를 쓴다.

Vue SFC는 HTML, CSS, JavaScript의 고전적인 삼합의 자연스러운 확장이다. `<template>`, `<script>`, `<style>` 블록이 컴포넌트의 뷰, 논리, 스타일을 같은 파일에 캡슐화하고 함께 둔다. 전체 문법은 SFC Syntax Specification에 정의되어 있다.

## 왜 SFC인가

SFC는 빌드 단계를 필요로 하지만, 그 대가로 이점이 많다.

- 익숙한 HTML, CSS, JavaScript 문법으로 모듈화된 컴포넌트를 작성한다.
- 본질적으로 결합된 관심사를 함께 둔다.
- 런타임 컴파일 비용 없이 템플릿을 미리 컴파일한다.
- 컴포넌트 범위 CSS.
- Composition API와 일할 때 더 사용하기 편한 문법.
- 템플릿과 스크립트를 교차 분석해 컴파일 타임 최적화를 더 한다.
- 템플릿 식에 대한 자동 완성과 타입 검사가 있는 IDE 지원.
- 기본으로 제공되는 Hot-Module Replacement(HMR).

SFC는 프레임워크로서 Vue를 정의하는 기능이며, 다음 시나리오에서 Vue를 쓰는 권장 방식이다.

- Single-Page Applications(SPA)
- Static Site Generation(SSG)
- 더 나은 개발 경험(DX)을 위해 빌드 단계를 정당화할 수 있는, 사소하지 않은 프론트엔드.

그래도 SFC가 과하게 느껴질 수 있는 시나리오가 있음을 안다. 그래서 Vue는 빌드 단계 없이 순수 JavaScript로도 쓸 수 있다. 대체로 정적인 HTML에 가벼운 상호작용만 더하고 싶다면, 점진적 향상에 최적화된 Vue의 6 kB 부분집합인 petite-vue도 볼 수 있다.

Quick Start도 petite-vue를 점진적 향상에 언급한다. Ways of Using Vue는 petite-vue가 더 이상 적극적으로 유지보수되지 않으며, 마지막 버전이 Vue 3.2.27과 호환된다고 적는다. 현재 공식 가이드의 두 서술 모두 기록한다.

## 동작 방식

Vue SFC는 프레임워크 전용 파일 형식이라, `@vue/compiler-sfc`로 표준 JavaScript와 CSS로 미리 컴파일해야 한다. 컴파일된 SFC는 표준 JavaScript(ES) 모듈이다. 적절한 빌드 설정이 있으면 SFC를 모듈처럼 import할 수 있다.

```js
import MyComponent from './MyComponent.vue'
```

SFC 안의 `<style>` 태그는 개발 중에는 핫 업데이트를 지원하기 위해 보통 네이티브 `<style>` 태그로 주입된다. 프로덕션에서는 추출되어 하나의 CSS 파일로 합쳐질 수 있다.

SFC를 가지고 놀고 어떻게 컴파일되는지 보려면 Vue SFC Playground를 쓸 수 있다.

실제 프로젝트에서는 보통 SFC 컴파일러를 Vite, 또는 webpack 기반인 Vue CLI 같은 빌드 도구와 통합한다. Vue는 SFC로 가능한 빨리 시작하도록 공식 뼈대 도구를 제공한다. 자세한 내용은 SFC Tooling 절을 본다. 도구 노트는 Tooling 가이드 페이지를 따른다.

## 관심사 분리는 어떠한가

전통적인 웹 개발 배경에서 온 일부 사용자는, SFC가 서로 다른 관심사를 같은 곳에 섞는다고 걱정할 수 있다. HTML/CSS/JS는 관심사를 분리하기로 되어 있었지 않은가.

이 질문에 답하려면, **관심사 분리는 파일 종류의 분리와 같지 않다**는 데 동의하는 것이 중요하다. 공학 원칙의 궁극 목표는 코드베이스의 유지보수성을 높이는 것이다. 관심사 분리를 파일 종류의 분리로 독단적으로 적용하면, 점점 복잡해지는 프론트엔드 애플리케이션에서는 그 목표에 도달하는 데 도움이 되지 않는다.

현대 UI 개발에서는 코드베이스를 서로 얽힌 거대한 세 계층으로 나누기보다, 느슨하게 결합된 컴포넌트로 나누고 구성하는 편이 훨씬 이치에 맞는다고 본다. 컴포넌트 안에서 템플릿, 논리, 스타일은 본질적으로 결합되어 있으며, 함께 두는 것이 컴포넌트를 더 응집력 있고 유지하기 쉽게 만든다.

Single-File Component 아이디어가 마음에 들지 않더라도, Src Imports로 JavaScript와 CSS를 별도 파일로 분리하면 핫 리로딩과 미리 컴파일 기능을 여전히 쓸 수 있다.

## 이 노트가 펼치지 않은 것

SFC Syntax Specification 본문. SFC CSS Features, `<script setup>` API 페이지 본문. petite-vue GitHub 저장소. Vue SFC Playground.
