# 국제화

MDN JavaScript reference의 내장 객체 묶음이다. 객체 이름과, 그 객체 페이지가 나열한 속성·메서드를 적는다.

목록으로 돌아가기: [00-index.md](00-index.md)

## `Intl` — 국제화

언어와 지역에 맞는 서식·비교 기능을 모아 둔 이름공간이다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)

이 객체 페이지가 나열한 멤버: 13

#### 정적 속성

### `Intl.Collator` — 정적 속성

언어에 맞는 문자열 비교를 하는 Collator 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator)

### `Intl.DateTimeFormat` — 정적 속성

언어에 맞는 날짜·시간 서식을 하는 DateTimeFormat 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

### `Intl.DisplayNames` — 정적 속성

언어, 지역, 문자 체계의 표시 이름을 옮기는 DisplayNames 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames)

### `Intl.DurationFormat` — 정적 속성

로캘에 맞는 기간 서식을 하는 DurationFormat 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat)

### `Intl.ListFormat` — 정적 속성

언어에 맞는 목록 서식을 하는 ListFormat 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat)

### `Intl.Locale` — 정적 속성

유니코드 로캘 식별자를 나타내는 Locale 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale)

### `Intl.NumberFormat` — 정적 속성

언어에 맞는 숫자 서식을 하는 NumberFormat 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

### `Intl.PluralRules` — 정적 속성

복수형 규칙을 다루는 PluralRules 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules)

### `Intl.RelativeTimeFormat` — 정적 속성

언어에 맞는 상대 시간 서식을 하는 RelativeTimeFormat 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat)

### `Intl.Segmenter` — 정적 속성

로캘에 맞게 텍스트를 나누는 Segmenter 생성자다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter)

### `Intl[Symbol.toStringTag]` — 정적 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intlsymbol.tostringtag](https://developer.mozilla.org#intlsymbol.tostringtag)

#### 정적 메서드

### `Intl.getCanonicalLocales()` — 정적 메서드

로캘 이름을 표준 형태로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales)

### `Intl.supportedValuesOf()` — 정적 메서드

구현이 지원하는 달력, 정렬, 통화, 숫자 체계, 단위 값을 정렬된 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/supportedValuesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/supportedValuesOf)

## `Intl.Collator` — 문자열 정렬 비교

언어에 맞는 문자열 비교를 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator)

이 객체 페이지가 나열한 멤버: 6

#### 생성자

### `Intl.Collator()` — 생성자

새 Collator 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/Collator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/Collator)

#### 정적 메서드

### `Intl.Collator.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.Collator.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.Collator.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.collator.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.collator.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.Collator.prototype.compare()` — 인스턴스 메서드

이 Collator의 정렬 규칙으로 두 문자열을 비교하는 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/compare](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/compare)

### `Intl.Collator.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/resolvedOptions)

## `Intl.DateTimeFormat` — 날짜 서식

언어에 맞는 날짜와 시간 서식을 한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

이 객체 페이지가 나열한 멤버: 9

#### 생성자

### `Intl.DateTimeFormat()` — 생성자

새 Intl.DateTimeFormat 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat)

#### 정적 메서드

### `Intl.DateTimeFormat.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.DateTimeFormat.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.DateTimeFormat.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.datetimeformat.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.datetimeformat.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.DateTimeFormat.prototype.format()` — 인스턴스 메서드

날짜를 이 객체의 로캘과 옵션에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format)

### `Intl.DateTimeFormat.prototype.formatRange()` — 인스턴스 메서드

두 날짜의 범위를 로캘에 맞게 짧게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange)

### `Intl.DateTimeFormat.prototype.formatRangeToParts()` — 인스턴스 메서드

날짜 범위 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRangeToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRangeToParts)

### `Intl.DateTimeFormat.prototype.formatToParts()` — 인스턴스 메서드

날짜 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts)

### `Intl.DateTimeFormat.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/resolvedOptions)

## `Intl.DisplayNames` — 표시 이름

언어, 지역, 문자 체계의 표시 이름을 옮긴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames)

이 객체 페이지가 나열한 멤버: 6

#### 생성자

### `Intl.DisplayNames()` — 생성자

새 Intl.DisplayNames 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/DisplayNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/DisplayNames)

#### 정적 메서드

### `Intl.DisplayNames.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.DisplayNames.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.DisplayNames.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.displaynames.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.displaynames.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.DisplayNames.prototype.of()` — 인스턴스 메서드

코드를 받아 로캘에 맞는 표시 이름 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/of)

### `Intl.DisplayNames.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames/resolvedOptions)

## `Intl.DurationFormat` — 기간 서식

기간을 로캘에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat)

이 객체 페이지가 나열한 멤버: 7

#### 생성자

### `Intl.DurationFormat()` — 생성자

새 Intl.DurationFormat 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/DurationFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/DurationFormat)

#### 정적 메서드

### `Intl.DurationFormat.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.DurationFormat.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.DurationFormat.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.durationformat.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.durationformat.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.DurationFormat.prototype.format()` — 인스턴스 메서드

기간을 로캘과 옵션에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/format)

### `Intl.DurationFormat.prototype.formatToParts()` — 인스턴스 메서드

기간 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/formatToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/formatToParts)

### `Intl.DurationFormat.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat/resolvedOptions)

## `Intl.ListFormat` — 목록 서식

목록을 언어에 맞게 이어 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat)

이 객체 페이지가 나열한 멤버: 7

#### 생성자

### `Intl.ListFormat()` — 생성자

새 Intl.ListFormat 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/ListFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/ListFormat)

#### 정적 메서드

### `Intl.ListFormat.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.ListFormat.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.ListFormat.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.listformat.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.listformat.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.ListFormat.prototype.format()` — 인스턴스 메서드

목록 요소를 언어에 맞는 문자열로 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/format)

### `Intl.ListFormat.prototype.formatToParts()` — 인스턴스 메서드

목록 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/formatToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/formatToParts)

### `Intl.ListFormat.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat/resolvedOptions)

## `Intl.Locale` — 로캘

유니코드 로캘 식별자를 다룬다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale)

이 객체 페이지가 나열한 멤버: 25

#### 생성자

### `Intl.Locale()` — 생성자

새 Locale 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/Locale](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/Locale)

#### 인스턴스 속성

### `Intl.Locale.prototype.baseName` — 인스턴스 속성

로캘의 핵심 정보를 부분 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/baseName](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/baseName)

### `Intl.Locale.prototype.calendar` — 인스턴스 속성

로캘의 달력 종류를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/calendar)

### `Intl.Locale.prototype.caseFirst` — 인스턴스 속성

정렬에서 대문자와 소문자 중 무엇이 앞인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/caseFirst](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/caseFirst)

### `Intl.Locale.prototype.collation` — 인스턴스 속성

문자열 정렬에 쓰는 정렬 규칙을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/collation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/collation)

### `Intl.Locale.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.Locale.prototype.firstDayOfWeek` — 인스턴스 속성

그 로캘에서 주의 첫날을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/firstDayOfWeek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/firstDayOfWeek)

### `Intl.Locale.prototype.hourCycle` — 인스턴스 속성

그 로캘의 시간 표기 방식을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/hourCycle](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/hourCycle)

### `Intl.Locale.prototype.language` — 인스턴스 속성

로캘의 언어를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/language](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/language)

### `Intl.Locale.prototype.numberingSystem` — 인스턴스 속성

로캘이 쓰는 숫자 체계를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/numberingSystem](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/numberingSystem)

### `Intl.Locale.prototype.numeric` — 인스턴스 속성

숫자 문자에 특별 정렬을 쓰는지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/numeric](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/numeric)

### `Intl.Locale.prototype.region` — 인스턴스 속성

로캘의 지역(보통 국가)을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/region](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/region)

### `Intl.Locale.prototype.script` — 인스턴스 속성

그 언어를 적는 문자 체계를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/script](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/script)

### `Intl.Locale.prototype.variants` — 인스턴스 속성

로캘의 변이 하위 태그를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/variants](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/variants)

### `Intl.Locale.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.locale.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.locale.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.Locale.prototype.getCalendars()` — 인스턴스 메서드

로캘 규칙에 따른 달력 식별자 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getCalendars](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getCalendars)

### `Intl.Locale.prototype.getCollations()` — 인스턴스 메서드

로캘의 정렬 규칙 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getCollations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getCollations)

### `Intl.Locale.prototype.getHourCycles()` — 인스턴스 메서드

로캘의 시간 주기 식별자 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getHourCycles](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getHourCycles)

### `Intl.Locale.prototype.getNumberingSystems()` — 인스턴스 메서드

로캘의 숫자 체계 식별자 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getNumberingSystems](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getNumberingSystems)

### `Intl.Locale.prototype.getTextInfo()` — 인스턴스 메서드

문자 순서가 왼쪽에서 오른쪽인지 오른쪽에서 왼쪽인지 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo)

### `Intl.Locale.prototype.getTimeZones()` — 인스턴스 메서드

로캘과 연결된 시간대 식별자 배열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTimeZones](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTimeZones)

### `Intl.Locale.prototype.getWeekInfo()` — 인스턴스 메서드

로캘 규칙에 따른 주 정보를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getWeekInfo](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getWeekInfo)

### `Intl.Locale.prototype.maximize()` — 인스턴스 메서드

있는 값을 바탕으로 언어, 문자, 지역의 가장 가능성 높은 값을 채운다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/maximize](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/maximize)

### `Intl.Locale.prototype.minimize()` — 인스턴스 메서드

maximize()가 채울 정보를 できるだけ 뺀다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/minimize](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/minimize)

### `Intl.Locale.prototype.toString()` — 인스턴스 메서드

로캘의 전체 식별자 문자열을 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/toString](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/toString)

## `Intl.NumberFormat` — 숫자 서식

숫자를 언어에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

이 객체 페이지가 나열한 멤버: 9

#### 생성자

### `Intl.NumberFormat()` — 생성자

새 NumberFormat 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat)

#### 정적 메서드

### `Intl.NumberFormat.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.NumberFormat.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.NumberFormat.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.numberformat.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.numberformat.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.NumberFormat.prototype.format()` — 인스턴스 메서드

숫자를 로캘과 옵션에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/format)

### `Intl.NumberFormat.prototype.formatRange()` — 인스턴스 메서드

숫자 범위를 로캘과 옵션에 맞게 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatRange](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatRange)

### `Intl.NumberFormat.prototype.formatRangeToParts()` — 인스턴스 메서드

숫자 범위 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatRangeToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatRangeToParts)

### `Intl.NumberFormat.prototype.formatToParts()` — 인스턴스 메서드

숫자 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts)

### `Intl.NumberFormat.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/resolvedOptions)

## `Intl.PluralRules` — 복수 규칙

숫자에 맞는 복수형 규칙을 고른다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules)

이 객체 페이지가 나열한 멤버: 7

#### 생성자

### `Intl.PluralRules()` — 생성자

새 Intl.PluralRules 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/PluralRules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/PluralRules)

#### 정적 메서드

### `Intl.PluralRules.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.PluralRules.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.PluralRules.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.pluralrules.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.pluralrules.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.PluralRules.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/resolvedOptions)

### `Intl.PluralRules.prototype.select()` — 인스턴스 메서드

로캘 서식에 쓸 복수 규칙을 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/select](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/select)

### `Intl.PluralRules.prototype.selectRange()` — 인스턴스 메서드

두 값의 범위에 쓸 복수 규칙을 문자열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/selectRange](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules/selectRange)

## `Intl.RelativeTimeFormat` — 상대 시간 서식

"3일 전"처럼 상대 시간을 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat)

이 객체 페이지가 나열한 멤버: 7

#### 생성자

### `Intl.RelativeTimeFormat()` — 생성자

새 Intl.RelativeTimeFormat 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/RelativeTimeFormat)

#### 정적 메서드

### `Intl.RelativeTimeFormat.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.RelativeTimeFormat.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.RelativeTimeFormat.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.relativetimeformat.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.relativetimeformat.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.RelativeTimeFormat.prototype.format()` — 인스턴스 메서드

값과 단위를 상대 시간 문자열로 서식한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/format)

### `Intl.RelativeTimeFormat.prototype.formatToParts()` — 인스턴스 메서드

상대 시간 서식을 부분 객체 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/formatToParts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/formatToParts)

### `Intl.RelativeTimeFormat.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/resolvedOptions)

## `Intl.Segmenter` — 텍스트 분할

문장, 단어, 글자 단위로 문자열을 나눈다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter)

이 객체 페이지가 나열한 멤버: 6

#### 생성자

### `Intl.Segmenter()` — 생성자

새 Intl.Segmenter 객체를 만든다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/Segmenter)

#### 정적 메서드

### `Intl.Segmenter.supportedLocalesOf()` — 정적 메서드

넘긴 로캘 중, 기본 로캘로 떨어지지 않고 지원되는 것만 배열로 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/supportedLocalesOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/supportedLocalesOf)

#### 인스턴스 속성

### `Intl.Segmenter.prototype.constructor` — 인스턴스 속성

인스턴스를 만든 생성자 함수다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor)

### `Intl.Segmenter.prototype[Symbol.toStringTag]` — 인스턴스 속성

Object.prototype.toString()이 쓰는 태그 문자열이다.

MDN: [https://developer.mozilla.org#intl.segmenter.prototypesymbol.tostringtag](https://developer.mozilla.org#intl.segmenter.prototypesymbol.tostringtag)

#### 인스턴스 메서드

### `Intl.Segmenter.prototype.resolvedOptions()` — 인스턴스 메서드

만들 때 정해진 로캘과 옵션을 담은 새 객체를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/resolvedOptions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/resolvedOptions)

### `Intl.Segmenter.prototype.segment()` — 인스턴스 메서드

문자열을 로캘과 단위에 맞게 나눈 Segments를 반환한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/segment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter/segment)
