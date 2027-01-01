# JavaScript 오류 목록

MDN [JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)가 나열한 오류와 경고다. 메시지의 이름은 목록에 나온 그대로다.

목록으로 돌아가기: [00-index.md](00-index.md)

이 파일의 항목 수: 131

## AggregateError: No Promise in Promise.any was resolved

역할: 오류 메시지.

Promise.any()에 넘긴 Promise가 모두 거부되면 난다. 거부 이유는 AggregateError의 errors에 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Promise_any_all_rejected](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Promise_any_all_rejected)

## Error: Permission denied to access property "x"

역할: 오류 메시지.

권한이 없는 객체의 속성에 접근하려 할 때 난다. 다른 출처의 iframe에서 자주 본다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Property_access_denied](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Property_access_denied)

## InternalError: too much recursion

역할: 오류 메시지.

함수 호출이 너무 깊거나 종료 조건이 없을 때 난다. Firefox는 InternalError, Chrome과 Safari는 RangeError로 낸다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)

## RangeError: argument is not a valid code point

역할: 오류 메시지.

String.fromCodePoint()에 NaN, 음수, 정수가 아닌 값, 또는 0x10FFFF보다 큰 값을 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_valid_code_point](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_valid_code_point)

## RangeError: BigInt division by zero

역할: 오류 메시지.

BigInt를 0n으로 나누거나 나머지를 구하면 난다. BigInt에는 무한대 값이 없다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_division_by_zero](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_division_by_zero)

## RangeError: BigInt negative exponent

역할: 오류 메시지.

BigInt를 음의 지수로 거듭제곱하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_negative_exponent](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_negative_exponent)

## RangeError: form must be one of 'NFC', 'NFD', 'NFKC', or 'NFKD'

역할: 오류 메시지.

String.prototype.normalize()에 NFC, NFD, NFKC, NFKD가 아닌 값을 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Form_must_be_one_of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Form_must_be_one_of)

## RangeError: invalid array length

역할: 오류 메시지.

배열이나 ArrayBuffer의 길이가 음수이거나, 정수가 아니거나, 플랫폼이 허용하는 최대를 넘으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_array_length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_array_length)

## RangeError: invalid date

역할: 오류 메시지.

유효하지 않은 Date를 toISOString()으로 ISO 문자열로 바꾸려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_date)

## RangeError: precision is out of range

역할: 오류 메시지.

toExponential, toFixed, toPrecision에 허용 범위 밖의 정밀도를 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Precision_range](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Precision_range)

## RangeError: radix must be an integer

역할: 오류 메시지.

Number나 BigInt의 toString()에 2 이상 36 이하의 정수가 아닌 진법을 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_radix](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_radix)

## RangeError: repeat count must be less than infinity

역할: 오류 메시지.

String.prototype.repeat()의 횟수가 무한대이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Resulting_string_too_large](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Resulting_string_too_large)

## RangeError: repeat count must be non-negative

역할: 오류 메시지.

String.prototype.repeat()의 횟수가 음수이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Negative_repetition_count](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Negative_repetition_count)

## RangeError: x can't be converted to BigInt because it isn't an integer

역할: 오류 메시지.

BigInt()에 정수가 아닌 숫자를 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_be_converted_to_BigInt_because_it_isnt_an_integer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_be_converted_to_BigInt_because_it_isnt_an_integer)

## ReferenceError: "x" is not defined

역할: 오류 메시지.

선언되지 않은 변수를 참조하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_defined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_defined)

## ReferenceError: assignment to undeclared variable "x"

역할: 오류 메시지.

strict mode에서 선언하지 않은 변수에 값을 대입하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Undeclared_var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Undeclared_var)

## ReferenceError: can't access lexical declaration 'X' before initialization

역할: 오류 메시지.

let이나 const로 선언한 변수를, 그 선언이 실행되기 전에 읽으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_access_lexical_declaration_before_init](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_access_lexical_declaration_before_init)

## ReferenceError: must call super constructor before using 'this' in derived class constructor

역할: 오류 메시지.

파생 클래스 생성자에서 super()를 호출하기 전에 this를 쓰거나, this 없이 생성자가 끝나면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Super_not_called](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Super_not_called)

## ReferenceError: super() called twice in derived class constructor

역할: 오류 메시지.

파생 클래스 생성자에서 super()를 두 번 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Super_called_twice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Super_called_twice)

## SyntaxError: 'arguments'/'eval' can't be defined or assigned to in strict mode code

역할: 오류 메시지.

strict mode에서 arguments나 eval이라는 이름을 새로 만들거나 그 이름에 대입하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_strict_arguments_eval](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_strict_arguments_eval)

## SyntaxError: "0"-prefixed octal literals are deprecated

역할: 오류 메시지.

strict mode에서 0으로 시작하는 8진 리터럴을 쓰면 난다. 0o 접두사를 쓴다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_octal_literal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_octal_literal)

## SyntaxError: "use strict" not allowed in function with non-simple parameters

역할: 오류 메시지.

기본값, 나머지, 구조 분해 매개변수가 있는 함수 맨 위에 "use strict"를 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Strict_non_simple_params](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Strict_non_simple_params)

## SyntaxError: "x" is a reserved identifier

역할: 오류 메시지.

예약어를 식별자로 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Reserved_identifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Reserved_identifier)

## SyntaxError: \ at end of pattern

역할: 오류 메시지.

정규 표현식 패턴이 이스케이프하지 않은 역슬래시로 끝나면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_backslash_at_end_of_pattern](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_backslash_at_end_of_pattern)

## SyntaxError: a declaration in the head of a for-of loop can't have an initializer

역할: 오류 메시지.

for...of 머리의 선언에 초기값을 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_for-of_initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_for-of_initializer)

## SyntaxError: applying the 'delete' operator to an unqualified name is deprecated

역할: 오류 메시지.

strict mode에서 수식 없는 이름에 delete를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Delete_in_strict_mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Delete_in_strict_mode)

## SyntaxError: arguments is not valid in fields

역할: 오류 메시지.

클래스 필드 초기화나 정적 초기화 블록에서, 일반 함수 밖의 arguments를 읽으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Arguments_not_allowed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Arguments_not_allowed)

## SyntaxError: await is only valid in async functions, async generators and modules

역할: 오류 메시지.

async 함수, async 생성기, 모듈이 아닌 곳에서 await를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_await)

## SyntaxError: await/yield expression can't be used in parameter

역할: 오류 메시지.

기본 매개변수 식에 await나 yield를 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/await_yield_in_parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/await_yield_in_parameter)

## SyntaxError: cannot use ?? unparenthesized within || and && expressions

역할: 오류 메시지.

괄호 없이 ??를 || 또는 &&와 한 식에 섞으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_use_nullish_coalescing_unparenthesized](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_use_nullish_coalescing_unparenthesized)

## SyntaxError: character class escape cannot be used in class range in regular expression

역할: 오류 메시지.

유니코드 모드 정규 표현식에서 문자 범위의 한쪽이 문자 클래스 이스케이프이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_character_class_escape_in_class_range](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_character_class_escape_in_class_range)

## SyntaxError: continue must be inside loop

역할: 오류 메시지.

반복문 밖에서 continue를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_continue](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_continue)

## SyntaxError: duplicate capture group name in regular expression

역할: 오류 메시지.

정규 표현식에 같은 이름의 캡처 그룹이 있고, 동시에 맞을 수 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_duplicate_capture_group_name](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_duplicate_capture_group_name)

## SyntaxError: duplicate formal argument x

역할: 오류 메시지.

단순 매개변수만 있는 비엄격 함수가 아닌데, 매개변수 이름이 겹치면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Duplicate_parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Duplicate_parameter)

## SyntaxError: for-in loop head declarations may not have initializers

역할: 오류 메시지.

strict mode에서 for...in 머리의 선언에 초기값을 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_for-in_initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_for-in_initializer)

## SyntaxError: function statement requires a name

역할: 오류 메시지.

이름이 필요한 함수 문에 이름이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unnamed_function_statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unnamed_function_statement)

## SyntaxError: functions cannot be labelled

역할: 오류 메시지.

함수 선언 앞에 라벨을 붙이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Function_label](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Function_label)

## SyntaxError: getter and setter for private name #x should either be both static or non-static

역할: 오류 메시지.

같은 비공개 이름의 getter와 setter 중 하나만 static이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Either_be_both_static_or_non-static](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Either_be_both_static_or_non-static)

## SyntaxError: getter functions must have no arguments

역할: 오류 메시지.

getter에 매개변수를 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Getter_no_arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Getter_no_arguments)

## SyntaxError: identifier starts immediately after numeric literal

역할: 오류 메시지.

숫자 리터럴 바로 뒤에 식별자가 붙으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Identifier_after_number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Identifier_after_number)

## SyntaxError: illegal character

역할: 오류 메시지.

문자열 리터럴이 아닌데 언어의 토큰이 될 수 없는 문자가 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Illegal_character](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Illegal_character)

## SyntaxError: import declarations may only appear at top level of a module

역할: 오류 메시지.

import 선언이 모듈의 최상위가 아닌 곳에 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/import_decl_module_top_level](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/import_decl_module_top_level)

## SyntaxError: incomplete quantifier in regular expression

역할: 오류 메시지.

정규 표현식의 {가 올바른 수량자를 시작하지 않으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_incomplete_quantifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_incomplete_quantifier)

## SyntaxError: invalid assignment left-hand side

역할: 오류 메시지.

대입의 왼쪽이 대입할 수 있는 대상이 아니면 난다. =를 == 대신 쓴 경우에도 날 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_assignment_left-hand_side](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_assignment_left-hand_side)

## SyntaxError: invalid BigInt syntax

역할: 오류 메시지.

문자열을 BigInt로 바꾸려는데 정수로 읽히지 않으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_BigInt_syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_BigInt_syntax)

## SyntaxError: invalid capture group name in regular expression

역할: 오류 메시지.

이름 있는 캡처 그룹이나 역참조의 이름이 올바른 식별자가 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_capture_group_name](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_capture_group_name)

## SyntaxError: invalid character in class in regular expression

역할: 오류 메시지.

v 모드 문자 클래스에 그대로 둘 수 없는 문자가 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_char_in_class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_char_in_class)

## SyntaxError: invalid class set operation in regular expression

역할: 오류 메시지.

v 모드 문자 클래스에 인식되지 않는 이중 구두점 연산이 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_class_set_operation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_class_set_operation)

## SyntaxError: invalid decimal escape in regular expression

역할: 오류 메시지.

유니코드 모드 정규 표현식에서 옛 8진 이스케이프를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_decimal_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_decimal_escape)

## SyntaxError: invalid identity escape in regular expression

역할: 오류 메시지.

유니코드 모드 정규 표현식에 인식되지 않는 이스케이프가 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_identity_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_identity_escape)

## SyntaxError: invalid named capture reference in regular expression

역할: 오류 메시지.

이름 있는 역참조가 앞에 있는 이름 있는 캡처 그룹을 가리키지 않으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_named_capture_reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_named_capture_reference)

## SyntaxError: invalid property name in regular expression

역할: 오류 메시지.

\p 또는 \P 뒤에 올바른 유니코드 속성 이름이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_property_name](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_property_name)

## SyntaxError: invalid range in character class

역할: 오류 메시지.

문자 클래스의 범위에서 시작 문자가 끝 문자보다 크면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_range_in_character_class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_range_in_character_class)

## SyntaxError: invalid regexp group

역할: 오류 메시지.

(? 뒤에 올바른 그룹 문법이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_group](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_group)

## SyntaxError: invalid regular expression flag "x"

역할: 오류 메시지.

정규 표현식 플래그가 d, g, i, m, s, u, v, y가 아니거나, 같은 플래그가 반복되거나, u와 v를 함께 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_regexp_flag](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_regexp_flag)

## SyntaxError: invalid unicode escape in regular expression

역할: 오류 메시지.

\c 또는 \u 이스케이프 뒤에 올바른 문자가 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_unicode_escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_invalid_unicode_escape)

## SyntaxError: JSON.parse: bad parsing

역할: 오류 메시지.

JSON.parse()에 넘긴 문자열이 올바른 JSON이 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/JSON_bad_parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/JSON_bad_parse)

## SyntaxError: label not found

역할: 오류 메시지.

break나 continue가 존재하지 않는 라벨을 가리키면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Label_not_found](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Label_not_found)

## SyntaxError: missing : after property id

역할: 오류 메시지.

객체 리터럴에서 속성 이름 뒤의 콜론이 없거나 자리가 틀리면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_colon_after_property_id](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_colon_after_property_id)

## SyntaxError: missing ) after argument list

역할: 오류 메시지.

함수 호출의 인자 목록을 닫는 )가 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_parenthesis_after_argument_list](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_parenthesis_after_argument_list)

## SyntaxError: missing ) after condition

역할: 오류 메시지.

if 등의 조건을 닫는 )가 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_parenthesis_after_condition](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_parenthesis_after_condition)

## SyntaxError: missing ] after element list

역할: 오류 메시지.

배열 리터럴을 닫는 ]가 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_bracket_after_list](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_bracket_after_list)

## SyntaxError: missing } after function body

역할: 오류 메시지.

함수 본문을 닫는 }가 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_curly_after_function_body](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_curly_after_function_body)

## SyntaxError: missing } after property list

역할: 오류 메시지.

객체 리터럴을 닫는 }가 없으면 난다. 쉼표가 빠진 경우에도 이 메시지가 날 수 있다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_curly_after_property_list](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_curly_after_property_list)

## SyntaxError: missing = in const declaration

역할: 오류 메시지.

const 선언에 초기값이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_initializer_in_const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_initializer_in_const)

## SyntaxError: missing formal parameter

역할: 오류 메시지.

함수 선언의 매개변수가 올바른 식별자가 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_formal_parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_formal_parameter)

## SyntaxError: missing name after . operator

역할: 오류 메시지.

점 연산자 뒤에 속성 이름이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_name_after_dot_operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Missing_name_after_dot_operator)

## SyntaxError: missing variable name

역할: 오류 메시지.

변수 선언에 이름이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_variable_name](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_variable_name)

## SyntaxError: negated character class with strings in regular expression

역할: 오류 메시지.

v 모드에서 문자열에도 맞을 수 있는 문자 클래스를 부정하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_negated_char_class_with_strings](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_negated_char_class_with_strings)

## SyntaxError: new keyword cannot be used with an optional chain

역할: 오류 메시지.

new의 생성자나 인자 목록이 옵셔널 체이닝이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_new_optional](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_new_optional)

## SyntaxError: nothing to repeat

역할: 오류 메시지.

수량자가 반복할 대상이 없거나, 단언에 붙어 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_nothing_to_repeat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_nothing_to_repeat)

## SyntaxError: numbers out of order in {} quantifier.

역할: 오류 메시지.

{n,m} 수량자에서 m이 n보다 작으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_numbers_out_of_order_in_quantifier](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_numbers_out_of_order_in_quantifier)

## SyntaxError: octal escape sequences can't be used in untagged template literals or in strict mode code

역할: 오류 메시지.

strict mode 문자열이나 태그 없는 템플릿 리터럴에 8진 이스케이프를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_octal_escape_sequence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_octal_escape_sequence)

## SyntaxError: parameter after rest parameter

역할: 오류 메시지.

나머지 매개변수 뒤에 다른 매개변수나 쉼표가 오면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Parameter_after_rest_parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Parameter_after_rest_parameter)

## SyntaxError: private fields can't be deleted

역할: 오류 메시지.

클래스의 비공개 필드나 메서드에 delete를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_delete_private_fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_delete_private_fields)

## SyntaxError: property name __proto__ appears more than once in object literal

역할: 오류 메시지.

객체 리터럴에 __proto__가 두 번 이상 나오면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Duplicate_proto](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Duplicate_proto)

## SyntaxError: raw bracket is not allowed in regular expression with unicode flag

역할: 오류 메시지.

유니코드 플래그가 있는 정규 표현식에, 수량자나 문자 클래스가 아닌 {, }, ]가 그대로 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_raw_bracket](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Regex_raw_bracket)

## SyntaxError: redeclaration of formal parameter "x"

역할: 오류 메시지.

함수 매개변수와 같은 이름을 함수 본문에서 let으로 다시 선언하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Redeclared_parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Redeclared_parameter)

## SyntaxError: reference to undeclared private field or method #x

역할: 오류 메시지.

클래스에 선언되지 않은 비공개 이름을 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Undeclared_private_field_or_method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Undeclared_private_field_or_method)

## SyntaxError: rest parameter may not have a default

역할: 오류 메시지.

나머지 매개변수에 기본값을 두면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Rest_with_default](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Rest_with_default)

## SyntaxError: return not in function

역할: 오류 메시지.

함수 밖에서 return을 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_return)

## SyntaxError: setter functions must have one argument

역할: 오류 메시지.

setter의 매개변수가 정확히 하나가 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Setter_one_argument](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Setter_one_argument)

## SyntaxError: string literal contains an unescaped line break

역할: 오류 메시지.

따옴표 문자열이 끝나기 전에 줄이 바뀌면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/String_literal_EOL](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/String_literal_EOL)

## SyntaxError: super() is only valid in derived class constructors

역할: 오류 메시지.

extends가 있는 클래스의 생성자가 아닌 곳에서 super()를 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_super_call](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_super_call)

## SyntaxError: tagged template cannot be used with optional chain

역할: 오류 메시지.

태그 템플릿의 태그 식이 옵셔널 체이닝이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_optional_template](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_optional_template)

## SyntaxError: Unexpected '#' used outside of class body

역할: 오류 메시지.

클래스 밖 등 예상하지 않은 자리에 #이 나오면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Hash_outside_class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Hash_outside_class)

## SyntaxError: Unexpected token

역할: 오류 메시지.

파서가 그 위치에서 기대한 토큰을 보지 못하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unexpected_token](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unexpected_token)

## SyntaxError: unlabeled break must be inside loop or switch

역할: 오류 메시지.

라벨 없는 break가 반복문이나 switch 밖에 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_break](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_break)

## SyntaxError: unparenthesized unary expression can't appear on the left-hand side of '**'

역할: 오류 메시지.

**의 왼쪽 피연산자가 괄호 없는 단항 연산이면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unparenthesized_unary_expr_lhs_exponentiation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unparenthesized_unary_expr_lhs_exponentiation)

## SyntaxError: use of super property/member accesses only valid within methods or eval code within methods

역할: 오류 메시지.

메서드 밖에서 super.x 또는 super[x]를 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_super_prop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Bad_super_prop)

## SyntaxError: Using //@ to indicate sourceURL pragmas is deprecated. Use //# instead

역할: 오류 메시지.

소스 맵을 //@로 가리키면 난다. //#를 쓰라는 구문 오류이며, 실행은 멈추지 않는다고 MDN이 적는다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_source_map_pragma](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_source_map_pragma)

## TypeError: 'caller', 'callee', and 'arguments' properties may not be accessed

역할: 오류 메시지.

strict mode 함수에서 caller, callee, arguments 속성에 접근하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_caller_or_arguments_usage](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Deprecated_caller_or_arguments_usage)

## TypeError: 'x' is not iterable

역할: 오류 메시지.

펼침, for...of, 구조 분해 등에 넘긴 값이 이터러블이 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/is_not_iterable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/is_not_iterable)

## TypeError: "x" is (not) "y"

역할: 오류 메시지.

기대한 타입이 아닌 값이 오면 난다. undefined나 null인 경우가 많다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unexpected_type](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Unexpected_type)

## TypeError: "x" is not a constructor

역할: 오류 메시지.

생성자가 아닌 값을 new로 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_constructor)

## TypeError: "x" is not a function

역할: 오류 메시지.

함수가 아닌 값을 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_function)

## TypeError: "x" is not a non-null object

역할: 오류 메시지.

객체가 필요한 자리에 null 등이 오면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_non-null_object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_non-null_object)

## TypeError: "x" is read-only

역할: 오류 메시지.

strict mode에서 읽기 전용 속성이나 전역에 값을 대입하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Read-only](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Read-only)

## TypeError: already executing generator

역할: 오류 메시지.

생성기 본문이 실행 중인데 next() 등으로 다시 이어 가려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Already_executing_generator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Already_executing_generator)

## TypeError: BigInt value can't be serialized in JSON

역할: 오류 메시지.

JSON.stringify()가 BigInt를 만나고 별도 직렬화 방법이 없으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_not_serializable](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/BigInt_not_serializable)

## TypeError: calling a builtin X constructor without new is forbidden

역할: 오류 메시지.

Promise, Map처럼 new가 필요한 내장 생성자를 new 없이 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Builtin_ctor_no_new](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Builtin_ctor_no_new)

## TypeError: can't access/set private field or method: object is not the right class

역할: 오류 메시지.

그 비공개 요소를 가지지 않은 객체에서 비공개 필드나 메서드를 읽거나 쓰면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Get_set_missing_private](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Get_set_missing_private)

## TypeError: can't assign to property "x" on "y": not an object

역할: 오류 메시지.

strict mode에서 원시 값에 속성을 만들려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_assign_to_property](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_assign_to_property)

## TypeError: can't convert BigInt to number

역할: 오류 메시지.

한 산술 연산에 BigInt와 Number를 섞으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_convert_BigInt_to_number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_convert_BigInt_to_number)

## TypeError: can't convert x to BigInt

역할: 오류 메시지.

Symbol, null, undefined를 BigInt로 바꾸거나, BigInt가 필요한 자리에 숫자를 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_convert_x_to_BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_convert_x_to_BigInt)

## TypeError: can't define property "x": "obj" is not extensible

역할: 오류 메시지.

확장할 수 없는 객체에 새 속성을 정의하려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_define_property_object_not_extensible](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_define_property_object_not_extensible)

## TypeError: can't delete non-configurable array element

역할: 오류 메시지.

배열 길이를 줄이려는데 설정 불가 요소가 있으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Non_configurable_array_element](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Non_configurable_array_element)

## TypeError: can't redefine non-configurable property "x"

역할: 오류 메시지.

설정 불가 속성을 다시 정의하려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_redefine_property](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_redefine_property)

## TypeError: can't set prototype of this object

역할: 오류 메시지.

프로토타입이 고정된 객체의 프로토타입을 바꾸려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_set_prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_set_prototype)

## TypeError: can't set prototype: it would cause a prototype chain cycle

역할: 오류 메시지.

프로토타입을 바꿔 프로토타입 체인이 순환하게 되면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cyclic_prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cyclic_prototype)

## TypeError: cannot use 'in' operator to search for 'x' in 'y'

역할: 오류 메시지.

in의 오른쪽이 객체가 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/in_operator_no_object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/in_operator_no_object)

## TypeError: class constructors must be invoked with 'new'

역할: 오류 메시지.

클래스 생성자를 new 없이 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Class_ctor_no_new](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Class_ctor_no_new)

## TypeError: cyclic object value

역할: 오류 메시지.

JSON.stringify()가 순환 참조를 만나면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cyclic_object_value](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cyclic_object_value)

## TypeError: derived class constructor returned invalid value x

역할: 오류 메시지.

파생 클래스 생성자가 객체도 undefined도 아닌 값을 반환하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_derived_return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_derived_return)

## TypeError: getting private setter-only property

역할: 오류 메시지.

setter만 있는 비공개 요소를 읽으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Private_setter_only](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Private_setter_only)

## TypeError: Initializing an object twice is an error with private fields/methods

역할: 오류 메시지.

비공개 요소가 있는 클래스의 생성 과정이 같은 객체에 두 번 적용되면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Private_double_initialization](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Private_double_initialization)

## TypeError: invalid 'instanceof' operand 'x'

역할: 오류 메시지.

instanceof의 오른쪽이 호출 가능한 생성자 객체가 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/invalid_right_hand_side_instanceof_operand](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/invalid_right_hand_side_instanceof_operand)

## TypeError: invalid Array.prototype.sort argument

역할: 오류 메시지.

sort, toSorted에 undefined도 함수도 아닌 값을 넘기면 난다. TypedArray의 같은 메서드도 해당한다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Array_sort_argument](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Array_sort_argument)

## TypeError: invalid assignment to const "x"

역할: 오류 메시지.

const에 다시 대입하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_const_assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Invalid_const_assignment)

## TypeError: Iterator/AsyncIterator constructor can't be used directly

역할: 오류 메시지.

Iterator()나 AsyncIterator()를 직접 호출해 인스턴스를 만들려 하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Constructor_cant_be_used_directly](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Constructor_cant_be_used_directly)

## TypeError: matchAll/replaceAll must be called with a global RegExp

역할: 오류 메시지.

matchAll()이나 replaceAll()에 전역 플래그가 없는 정규 표현식을 넘기면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Requires_global_RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Requires_global_RegExp)

## TypeError: More arguments needed

역할: 오류 메시지.

함수 호출에 필요한 인자가 부족하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/More_arguments_needed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/More_arguments_needed)

## TypeError: null/undefined has no properties

역할: 오류 메시지.

null이나 undefined의 속성에 접근하거나 구조 분해하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_properties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_properties)

## TypeError: property "x" is non-configurable and can't be deleted

역할: 오류 메시지.

설정 불가 속성을 삭제하면 난다. strict mode에서 TypeError다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_delete](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Cant_delete)

## TypeError: Reduce of empty array with no initial value

역할: 오류 메시지.

빈 배열을 초기값 없이 reduce하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Reduce_of_empty_array_with_no_initial_value](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Reduce_of_empty_array_with_no_initial_value)

## TypeError: setting getter-only property "x"

역할: 오류 메시지.

strict mode에서 getter만 있는 속성에 값을 대입하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Getter_only](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Getter_only)

## TypeError: WeakSet key/WeakMap value 'x' must be an object or an unregistered symbol

역할: 오류 메시지.

WeakSet의 값이나 WeakMap의 키가 객체도, 등록되지 않은 심벌도 아니면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Key_not_weakly_held](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Key_not_weakly_held)

## TypeError: X.prototype.y called on incompatible type

역할: 오류 메시지.

메서드를 그 메서드가 기대하는 타입이 아닌 this로 호출하면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Called_on_incompatible_type](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Called_on_incompatible_type)

## URIError: malformed URI sequence

역할: 오류 메시지.

decodeURI, encodeURI, encodeURIComponent, decodeURIComponent에 넘긴 값이 URI로 처리되지 않으면 난다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Malformed_URI](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Malformed_URI)

## Warning: -file- is being assigned a //# sourceMappingURL, but already has one

역할: 경고 메시지.

한 소스에 sourceMappingURL이 이미 있는데 다시 지정하면 나는 경고다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Already_has_pragma](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Already_has_pragma)

## Warning: unreachable code after return statement

역할: 경고 메시지.

return 뒤에 실행되지 않는 코드가 있으면 나는 경고다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Stmt_after_return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Stmt_after_return)
