# 라이선스와 지원

확인일: 2027-01-01

공식 출처:

- https://www.oracle.com/java/technologies/javase/jdk-faqs.html
- https://www.oracle.com/java/technologies/java-se-subscription-faq.html
- https://jdk.java.net/27/
- https://openjdk.org/
- https://openjdk.org/legal/gplv2+ce.html
- https://www.oracle.com/java/technologies/java-se-support-roadmap.html

JDK FAQ는 2026-10-20에 갱신되었다고 페이지가 밝힌다. FAQ와 실제 라이선스 문서가 다르면 라이선스 문서가 맞다고 FAQ 스스로 적는다. 이 노트는 FAQ와 구독 FAQ에 적힌 구분을 공부용으로 요약한다.

## 배포와 라이선스

FAQ가 현재 릴리스에 대해 적는 라이선스는 다음과 같다.

- Oracle OpenJDK 릴리스(Java 9 이후)는 GNU General Public License v2 with the Classpath Exception (GPLv2+CPE)이다.
- Oracle JDK 25 이후는 Oracle No-Fee Terms and Conditions License이며, 모든 사용자에게 무료 사용을 허용한다고 FAQ가 설명한다.
- Oracle JDK 21, 17, 11, 8은 My Oracle Support를 통한 Oracle 고객용과 OTN License Agreement for Java SE로 제공된다. OTN 라이선스는 개인 사용, 개발, 테스트, 프로토타이핑, 시연 등 제한된 용도를 비용 없이 허용한다.

FAQ의 LTS 라이선스 안내에 따르면 JDK 25의 Oracle JDK는 2028년 9월까지의 릴리스가 NFTC이고, 6개월 비LTS 릴리스(Java 26부터 28 포함)의 Oracle JDK는 전체 기간 NFTC다. JDK 21은 21.0.13부터 OTN이다. 비LTS인 JDK 27은 계획된 6개월 지원 기간 동안 NFTC라고 FAQ가 적는다.

NFTC는 2021년 9월부터 쓰였고, 조건 아래 상업·운영 사용을 포함한 무료 사용을 허용한다고 설명한다. 클릭스루 라이선스가 없어 다운로드 자동화도 쉽다고 FAQ가 적는다. 재배포는 대가를 받지 않는 한 허용된다고 한다.

OpenJDK 빌드 페이지도 JDK 27을 GPLv2 with the Classpath Exception으로 제공한다고 밝힌다. 라이선스 원문 입구로 이전에 확인된 주소는 [https://openjdk.org/legal/gplv2+ce.html](https://openjdk.org/legal/gplv2+ce.html)이다. 이번 확장 작업에서는 그 페이지의 전문을 다시 펼치지 않았다.

## 지원의 차이

Java SE Universal Subscription FAQ는 구독이 데스크톱, 서버, 클라우드에서 쓰는 Java SE 라이선스와 지원, My Oracle Support, 관리·모니터링 기능을 포함한다고 설명한다. 구독 FAQ는 Oracle이 GPL로 OpenJDK 빌드를 제공하며 Oracle JDK와 호환되게 해 왔다고 적고, 이 OpenJDK 빌드는 6개월 주기로 제공되고 분기 보안 업데이트를 받으며 개발자를 대상으로 한다고 설명한다. 운영 애플리케이션을 옮기는 시점에 더 많은 여유가 필요한 조직은 장기 지원과 도구를 주는 Java SE Universal Subscription의 이점을 볼 수 있다고 한다. 구독은 OpenJDK나 Oracle JDK의 무료 조건 사용 자체를 바꾸지 않는다고도 적는다.

이전에 확인한 지원 로드맵 [https://www.oracle.com/java/technologies/java-se-support-roadmap.html](https://www.oracle.com/java/technologies/java-se-support-roadmap.html)은 Premier/Extended 지원 날짜가 상업 지원을 받는 Oracle 고객에게만 적용되고, Oracle OpenJDK의 제공과 커뮤니티 지원은 jdk.java.net에 따로 적힌다고 한다. 이번 확장에서는 로드맵 표 전체를 다시 옮기지 않았다.

구독 FAQ에 나온 가격 표는 학습 노트의 초점이 아니므로 옮기지 않았다. 라이선스를 실제로 판단할 때는 FAQ가 가리키는 라이선스 원문을 연다.
