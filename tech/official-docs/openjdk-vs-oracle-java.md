# OpenJDK와 Oracle Java

확인일: 2027-01-01. 아래 주소는 그날 공식 사이트를 열어 확인한 것이다.

OpenJDK 빌드는 [https://jdk.java.net/](https://jdk.java.net/)에 있다. Oracle Java와 OpenJDK의 차이는 이번 확인에서 연 Oracle 페이지를 기준으로 **주로 라이선스와 지원**이다. 언어와 API를 공부할 때의 매뉴얼은 Oracle Java 문서 쪽을 본다. Oracle Java 문서 입구는 [oracle-java-database.md](oracle-java-database.md)에 있다.

## 빌드를 받는 곳

OpenJDK 프로젝트 홈은 [https://openjdk.org/](https://openjdk.org/)이다. Java 플랫폼의 오픈소스 구현을 협업하는 곳이며, 다운로드 위치를 직접 안내한다.

설치 안내는 [https://openjdk.org/install/](https://openjdk.org/install/)이다. JDK 9 이후 Oracle의 OpenJDK 바이너리는 jdk.java.net의 릴리스별 페이지에 있다고 적혀 있다.

Oracle이 배포하는 OpenJDK 빌드 목록은 [https://jdk.java.net/](https://jdk.java.net/)이다. 확인 시점의 최신 GA 빌드는 [https://jdk.java.net/27/](https://jdk.java.net/27/)이며, OpenJDK JDK 27.0.1.1을 GNU General Public License version 2 with the Classpath Exception으로 제공한다.

Oracle JDK 다운로드는 [https://www.oracle.com/java/technologies/downloads/](https://www.oracle.com/java/technologies/downloads/)이다. OpenJDK 프로젝트 홈도 상업 라이선스 JDK 27 바이너리는 이 Oracle 다운로드 페이지에 있다고 안내한다. OpenJDK 바이너리를 받을 곳과 Oracle JDK를 받을 곳은 이렇게 나뉜다.

## 라이선스, 지원, 배포 주체

근거로 연 페이지는 다음과 같다.

- [https://www.oracle.com/java/technologies/javase/jdk-faqs.html](https://www.oracle.com/java/technologies/javase/jdk-faqs.html) (2026-10-20 갱신)
- [https://www.oracle.com/java/technologies/java-se-subscription-faq.html](https://www.oracle.com/java/technologies/java-se-subscription-faq.html)
- [https://www.oracle.com/java/technologies/java-se-support-roadmap.html](https://www.oracle.com/java/technologies/java-se-support-roadmap.html) (2026-10-20 갱신)
- [https://openjdk.org/legal/gplv2+ce.html](https://openjdk.org/legal/gplv2+ce.html)
- [https://jdk.java.net/27/](https://jdk.java.net/27/)
- [https://openjdk.org/](https://openjdk.org/)

배포 주체부터 보면, OpenJDK는 Java 플랫폼의 오픈소스 구현 커뮤니티이고 사이트 저작권 표기는 Oracle이다. Oracle은 2017년 9월부터 Oracle OpenJDK 릴리스를 무료 오픈소스 라이선스로 제공한다고 지원 로드맵에 적는다. Oracle JDK는 Oracle이 별도 라이선스로 배포하는 빌드다.

라이선스는 빌드마다 다르다. Oracle OpenJDK는 GPLv2 + Classpath Exception이다. Oracle JDK 25 이후와 6개월 비LTS 릴리스(확인 시점의 JDK 27 포함)는 Oracle No-Fee Terms and Conditions로, FAQ는 상업·운영 사용을 포함한 모든 사용자에게 무료 사용을 허용한다고 설명한다. JDK 8, 11, 17, 21의 이후 업데이트는 OTN 라이선스이며, 개인 사용·개발·테스트 등 제한된 용도만 무료다. JDK 21은 21.0.13부터 OTN이다. JDK 25의 NFTC 업데이트는 2028년 9월까지로 계획되어 있다.

지원도 갈린다. Oracle Java SE Support Roadmap의 Premier/Extended 지원 날짜는 상업 지원을 받는 Oracle 고객에게만 적용된다고 명시한다. Oracle OpenJDK의 제공과 커뮤니티 지원은 jdk.java.net에 따로 적힌다고 한다. Java SE Universal Subscription FAQ는 Oracle OpenJDK 빌드가 6개월 주기로 제공되고 분기 보안 업데이트를 받으며 개발자를 대상으로 한다고 설명한다. 장기 지원과 My Oracle Support는 Java SE Universal Subscription의 범위다.

이번 확인에서 연 Oracle 페이지는 라이선스와 지원 차이를 중심으로 설명한다. 빌드가 기능적으로 같다는 서술은 2018년 Oracle 블로그에 있으나, 2027-01-01 기준의 최신 공식 비교문으로 다시 확인하지는 않았다. 그래서 이 노트는 기능이 같다고 단정하지 않고, 확인된 차이인 라이선스와 지원을 기준으로 읽는다.
