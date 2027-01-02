# 명세는 언제 여는가

확인일: 2027-01-02

공식 출처:

- https://docs.oracle.com/en/java/javase/27/docs/specs/jls/index.html
- https://docs.oracle.com/en/java/javase/27/docs/specs/jvms/index.html
- https://docs.oracle.com/javase/specs/
- https://docs.oracle.com/en/java/javase/27/docs/api/
- https://docs.oracle.com/en/java/javase/27/docs/specs/index.html
- https://www.oracle.com/java/technologies/javase/27-relnote-issues.html

학습은 튜토리얼과 API 문서로 시작한다. 규칙이 헷갈리거나, 컴파일러와 실행 결과가 왜 그런지 확인하거나, 미리보기 기능의 정확한 범위를 볼 때 명세를 연다. 명세 본문은 이 노트에 옮기지 않았다.

## 세 가지 명세

| 문서 | 확인한 입구 | 역할 |
| --- | --- | --- |
| Java 언어 명세 | [JDK 27 언어 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/jls/index.html) | 문법, 타입, 이름, 클래스, 실행 규칙 등 언어 자체의 정의 |
| JVM 명세 | [JDK 27 JVM 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/jvms/index.html) | 클래스 파일 형식, 명령, 로딩, 링크, 실행의 정의 |
| API 명세 | [JDK 27 API](https://docs.oracle.com/en/java/javase/27/docs/api/) | 모듈, 패키지, 클래스, 메서드의 계약 |

[Java SE 명세 목록](https://docs.oracle.com/javase/specs/)은 확인 시점에 Java SE 27을 2026년 9월에 나온 JSR 402로 적는다. 같은 페이지에 언어 명세와 JVM 명세의 HTML과 PDF가 있다. Java SE 27 항목에는 미리보기 기능으로 “Primitive Types in Patterns, instanceof, and switch”가 붙어 있다. 이전 버전의 명세도 같은 목록에서 연다.

릴리스 노트는 Java SE 27 명세가 API 전체, Java SE 26과 27의 차이, 언어 명세와 JVM 명세로 이어진다고 한다. 명세 변경을 확인할 때는 릴리스 노트와 함께 그 명세를 본다.

## 그 밖의 명세

JDK 27 문서 홈은 다음 명세도 연결한다. 학습 초기에 전부 읽을 필요는 없고, 해당 작업을 할 때 연다.

- [보안 표준 알고리즘 이름](https://docs.oracle.com/en/java/javase/27/docs/specs/security/standard-names.html)
- [JAR 파일](https://docs.oracle.com/en/java/javase/27/docs/specs/jar/jar.html)
- [JNI](https://docs.oracle.com/en/java/javase/27/docs/specs/jni/index.html)
- [JVM TI](https://docs.oracle.com/en/java/javase/27/docs/specs/jvmti.html)
- [직렬화](https://docs.oracle.com/en/java/javase/27/docs/specs/serialization/index.html)
- [JDWP](https://docs.oracle.com/en/java/javase/27/docs/specs/jdwp/jdwp-spec.html)
- [Standard Doclet의 문서 주석 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/javadoc/doc-comment-spec.html)
- [기타 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/index.html)

도구의 명령줄 명세는 [JDK 도구 명세](https://docs.oracle.com/en/java/javase/27/docs/specs/man/index.html)다. 사용 순서는 [04-jshell-and-tools.md](04-jshell-and-tools.md)에 있다.

## 명세를 열 때의 기준

- 튜토리얼과 명세가 다르면 해당 릴리스의 명세와 릴리스 노트를 기준으로 한다.
- 미리보기 기능은 명세에 미리보기로 표시된다. 다음 릴리스에서 바뀔 수 있다.
- API 문서는 메서드가 무엇을 약속하는지 적고, 따라 하기 쉬운 예제는 튜토리얼에 있다.
- 언어 명세와 JVM 명세의 장별 본문, 미리보기 장의 문법 전체는 이 폴더에서 펼치지 않았다.
