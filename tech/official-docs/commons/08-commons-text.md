# Commons Text

확인일: 2027-01-01

공식 출처:

- https://commons.apache.org/proper/commons-text/
- https://commons.apache.org/proper/commons-text/apidocs/index.html
- https://commons.apache.org/proper/commons-text/apidocs/org/apache/commons/text/package-summary.html
- https://commons.apache.org/proper/commons-text/dependency-info.html
- https://commons.apache.org/proper/commons-text/developerguide.html

## 무엇을 위한 라이브러리인가

[Commons Text](https://commons.apache.org/proper/commons-text/)는 문자열 알고리즘에 초점을 둔 라이브러리다. Javadoc Overview는 표준 JDK의 텍스트 처리를 보완하고, 문자열 사이 거리 계산부터 여러 방식의 문자열 이스케이프까지 일관된 도구를 목표로 한다고 한다.

확인 시점 Commons 홈 릴리스는 1.15.0이다. 컴포넌트 사이트의 dependency-info와 현재 Javadoc은 1.15.1-SNAPSHOT을 보여 주었다. 사용할 때는 홈 표의 릴리스와 다운로드 페이지를 다시 확인한다.

텍스트 패키지는 원래 Commons Lang 2.2에 들어갔고, 지금은 Text가 그 자리다. Java의 현재·이후 클래스와 이름이 겹치지 않도록 `Str` 접두사를 쓴다.

## Maven

홈 표 릴리스 기준 좌표는 다음과 같다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-text</artifactId>
  <version>1.15.0</version>
</dependency>
```

## 패키지

| 패키지 | 설명 |
| --- | --- |
| `org.apache.commons.text` | 기본 텍스트 처리 |
| `org.apache.commons.text.diff` | 문자열 diff |
| `org.apache.commons.text.io` | 문자열 치환을 하는 Reader. `StringSubstitutorReader` |
| `org.apache.commons.text.lookup` | 치환에 쓰는 lookup |
| `org.apache.commons.text.similarity` | 유사도와 편집 거리 |
| `org.apache.commons.text.translate` | `StringEscapeUtils`의 바탕이 되는 변환 |

## 주요 클래스

- `StrBuilder`: `StringBuffer`를 대신하는 클래스
- `StrSubstitutor` / `StringSubstitutor`: 문자열 안의 변수를 치환
- `StrTokenizer`: `StringTokenizer`를 대신하는 토크나이저
- `StringEscapeUtils`: Java, JavaScript, HTML, XML을 escape하고 unescape. Lang 3.5부터 Text로 옮겨졌다. Overview의 “기본 비밀번호용 텍스트” 문장은 Random 문자열 설명과 섞여 보이며, 같은 절은 escape 기능을 설명한다.

시스템 속성을 치환하는 공식 예:

```java
StringSubstitutor.replaceSystemProperties(
    "You are running with java.version = ${java.version} and os.name = ${os.name}.");
```

파일 전체를 String으로 읽지 않고 치환하려면 `StringSubstitutorReader`를 쓴다. 서블릿이 파일을 클라이언트로 걸러 보낼 때가 예다.

기본 보간기를 만들 때:

- Commons Text 1.8 이상: `org.apache.commons.text.StringSubstitutor.createInterpolator()`
- 1.8 미만: `new StringSubstitutor(StringLookupFactory.INSTANCE.interpolatorStringLookup())`

사용 가능한 치환은 `org.apache.commons.text.lookup.StringLookupFactory`에 정의되어 있다.

## 유사도와 거리

`org.apache.commons.text.similarity`는 유사도 점수와 편집 거리를 제공한다. 거리 함수는 다음을 만족해야 한다.

- `d(x,y) >= 0`
- `d(x,y) == 0`인 것은 `x == y`일 때뿐
- `d(x,y) == d(y,x)`
- `d(x,z) <= d(x,y) + d(y,z)`

유사도 점수는 이 성질을 모두 만족하지 않아도 된다. Overview가 나열하는 편집 거리는 Cosine, Hamming, Jaccard, Jaro Winkler, Levenshtein, Longest Common Subsequence다. 유사도에는 Cosine, Fuzzy Score, Jaccard 등이 있다.

홈은 사용자 가이드로 Javadoc을 가리킨다. 별도 `userguide.html`은 확인일에 없었다. `developerguide.html`은 개발자용이다.
