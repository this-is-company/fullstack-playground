# JavaScript 레퍼런스 목록

개념 설명은 [../03-javascript.md](../03-javascript.md)에 있다. 이 폴더는 MDN JavaScript reference가 실제로 나열한 항목을 빠짐없이 옮겨 공부하기 위한 목록이다. 기준 페이지는 2027-01-01에 연 [JavaScript reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)와, 그 페이지와 사이드바가 가리키는 아래 색인이다.

- [Standard built-in objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
- [Statements and declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements)
- [Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators)
- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions)
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions)
- [JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)
- [Deprecated and obsolete features](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Deprecated_and_obsolete_features)

## 구성

내장 객체 파일은 reference 본문의 묶음 순서를 따른다. 한 파일은 한 묶음이다. 각 객체에는 이름, 짧은 한국어 역할, 하는 일, 짧은 예시, MDN 주소, 그리고 그 객체 페이지가 나열한 속성·메서드를 적었다. 문, 연산자, 함수, 클래스, 정규 표현식, 오류, 폐기 기능은 각각 별도 파일이다.

| 파일 | MDN 묶음 | 이 목록의 항목 |
| --- | --- | --- |
| [01-value-and-function-properties.md](01-value-and-function-properties.md) | Value properties, Function properties | 객체·함수 15, 멤버 0 |
| [02-fundamental-objects.md](02-fundamental-objects.md) | Fundamental objects | 객체 4, 멤버 77 |
| [03-error-objects.md](03-error-objects.md) | Error objects | 객체 10, 멤버 44 |
| [04-numbers-and-dates.md](04-numbers-and-dates.md) | Numbers and dates | 객체 5, 멤버 138, Temporal 하위 객체 9, 그 멤버 249 |
| [05-text-processing.md](05-text-processing.md) | Text processing | 객체 2, 멤버 85 |
| [06-indexed-collections.md](06-indexed-collections.md) | Indexed collections | 객체 14, 멤버 151 |
| [07-keyed-collections.md](07-keyed-collections.md) | Keyed collections | 객체 4, 멤버 54 |
| [08-structured-data.md](08-structured-data.md) | Structured data | 객체 5, 멤버 70 |
| [09-managing-memory.md](09-managing-memory.md) | Managing memory | 객체 2, 멤버 9 |
| [10-control-abstraction.md](10-control-abstraction.md) | Control abstraction objects | 객체 10, 멤버 86 |
| [11-reflection.md](11-reflection.md) | Reflection | 객체 3, 멤버 18, Proxy 트랩 13 |
| [12-internationalization.md](12-internationalization.md) | Internationalization | 객체 11, 멤버 102 |
| [13-statements.md](13-statements.md) | Statements | 34 |
| [14-expressions-and-operators.md](14-expressions-and-operators.md) | Expressions and operators | 84 |
| [15-functions.md](15-functions.md) | Functions | 10 |
| [16-classes.md](16-classes.md) | Classes | 6 |
| [17-regular-expressions.md](17-regular-expressions.md) | Regular expressions | 문법 19, 플래그 8 |
| [18-errors.md](18-errors.md) | Errors | 131 |
| [19-deprecated-and-obsolete.md](19-deprecated-and-obsolete.md) | Deprecated and obsolete features | 81 |
| [20-additional-reference.md](20-additional-reference.md) | Additional reference pages와 사이드바 문서 | 11 |

## 실제로 확인한 개수

**내장 객체.** reference 본문의 Built-ins 목록은 **84**개다. [Standard built-in objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects) 색인의 Indexed collections에는 본문에 없는 **TypedArray**가 하나 더 있다. 이 목록의 객체는 **85**개다. 묶음별 개수는 위 표와 같고, 15+4+10+5+2+14+4+5+2+10+3+11 = 85다.

**객체 페이지의 멤버.** 85개 페이지가 나열한 속성·메서드는 **834**개다. 값 속성과 전역 함수 15개 페이지는 멤버 목록을 두지 않는다. 형식화 배열 생성자 페이지는 생성자 쪽 멤버만 나열하고, 공통 메서드는 TypedArray 페이지에 있다.

**Temporal.** Temporal 페이지는 `Temporal.Duration` 등 하위 이름을 정적 속성으로 나열한다. 각 하위 페이지가 다시 멤버를 나열하므로 그 목록도 04 파일에 옮겼다. 하위 객체 **9**개, 멤버 **249**개다.

**Proxy 트랩.** Proxy 객체 페이지는 `Proxy()`와 `Proxy.revocable()`만 나열한다. 핸들러 트랩 **13**개는 [Proxy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy) 페이지에 있어 11 파일에 따로 적었다.

**문.** Statements 색인과 reference 본문의 범주 목록은 **33**개다. 사이드바에만 있는 Import attributes를 더해 13 파일은 **34**개다.

**식과 연산자.** 범주 목록의 행은 **81**개다. `A++`와 `++A`는 같은 Increment 문서, `A--`와 `--A`는 같은 Decrement 문서를 가리킨다. 사이드바에 있는 `null`, `import.meta.resolve()`, Operator precedence를 더해 14 파일은 **84**개다.

**함수.** reference 본문의 Functions 목록은 **7**개다. Functions 페이지 자체는 설명 문서이고 별도 범주 표를 두지 않는다. 사이드바가 arguments 아래에 두는 `length`, `callee`, `[Symbol.iterator]()`를 더해 15 파일은 **10**개다.

**클래스.** reference 본문의 Classes 목록은 **6**개다. Classes 페이지 자체는 설명 문서다.

**정규 표현식.** reference 본문 목록은 **18**개다. Regular expressions 색인에는 Buffer boundary assertion이 하나 더 있어 문법 항목은 **19**개다. 같은 색인이 나열한 플래그는 **8**개다.

**오류.** Errors 목록의 오류와 경고는 **131**개다.

**폐기·폐기 완료.** Deprecated and obsolete features 페이지가 이름으로 적은 항목은 **81**개다. 객체 페이지에도 폐기 표시가 있는 멤버는 해당 객체 파일에도 있다. `String.prototype.trimLeft`, `trimRight`, `Date.prototype.toGMTString`처럼 객체 페이지 목록에는 없고 폐기 페이지에만 있는 이름은 19 파일에만 있다.

**추가 문서.** reference 본문의 Additional reference pages는 **9**개다. 사이드바에만 있는 Magic comments와 Template literals를 더해 20 파일은 **11**개다. 본문이 “Data types and data structures”로 연결하는 문서는 Guide의 [Data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures)다. `/Reference/Data_structures`는 이 레퍼런스에 없다.

## 항목마다 적은 내용

각 항목에는 MDN이 적은 이름, 짧은 한국어 역할, 하는 일, 도움이 될 때의 짧은 예시, MDN 주소를 적었다. MDN 본문을 길게 옮기지 않았다.

## 목록에 넣지 않은 것

각 멤버 문서의 본문, 예제, 브라우저 호환 표는 객체 페이지의 목록에 나온 이름만 다룬다. `contributors.txt`는 항목이 아니다. Functions와 Classes 설명 페이지가 본문에서 언급하는 다른 문서는, reference 본문 목록이나 사이드바의 해당 항목에 이미 있으면 그 파일에 있다.
