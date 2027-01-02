# 라이선스와 지원

확인일: 2027-01-02

공식 출처:

- https://www.oracle.com/java/technologies/javase/jdk-faqs.html
- https://www.oracle.com/java/technologies/java-se-subscription-faq.html
- https://www.oracle.com/java/technologies/java-se-support-roadmap.html
- https://www.oracle.com/java/technologies/downloads/
- https://jdk.java.net/27/
- https://openjdk.org/
- https://openjdk.org/legal/
- https://openjdk.org/legal/gplv2+ce.html
- https://openjdk.org/legal/assembly-exception.html
- https://www.oracle.com/downloads/licenses/no-fee-license.html
- https://www.oracle.com/downloads/licenses/oracle-javase-license.html

JDK FAQ는 2026-10-20에 갱신되었다고 페이지가 밝힌다. FAQ와 실제 라이선스 문서가 다르면 라이선스 문서가 맞다고 FAQ 스스로 적는다. 아래는 FAQ, 구독 FAQ, 지원 로드맵, 다운로드 페이지에 적힌 구분을 공부용으로 요약한 것이다. 사용 조건을 정할 때는 해당 라이선스 원문을 연다.

## 라이선스 원문은 고지 페이지다

다음 페이지는 학습 본문이 아니라 라이선스 고지 또는 라이선스 계약 원문이다. 전문은 옮기지 않는다.

- [GPLv2 + Classpath Exception](https://openjdk.org/legal/gplv2+ce.html): OpenJDK에 적용되는 GPL 버전 2와 Classpath Exception 원문이다. OpenJDK 빌드 페이지와 FAQ가 이 라이선스를 가리킨다.
- [OpenJDK Legal Documents](https://openjdk.org/legal/): GPL, Assembly Exception, 지정 예외 모듈, 기여자 계약, 상표 고지 등 법률 문서의 목록이다.
- [Assembly Exception](https://openjdk.org/legal/assembly-exception.html): OpenJDK 코드를 지정된 예외 모듈과 링크하는 일에 대한 예외 고지다.
- [Oracle No-Fee Terms and Conditions](https://www.oracle.com/downloads/licenses/no-fee-license.html): Oracle JDK 25 이후 등에 적용되는 NFTC 계약 원문이다.
- [Oracle Technology Network License Agreement for Oracle Java SE](https://www.oracle.com/downloads/licenses/oracle-javase-license.html): 현재 JDK 8, 11, 17, 21 업데이트 등에 쓰이는 OTN 계약 원문이다.

## 현재 릴리스의 라이선스

FAQ가 현재 릴리스에 대해 적는 라이선스는 다음과 같다.

- Oracle OpenJDK 릴리스(Java 9 이후)는 GNU General Public License v2 with the Classpath Exception(GPLv2+CPE)이다.
- Oracle JDK 25 이후는 Oracle No-Fee Terms and Conditions License이며, 모든 사용자에게 무료 사용을 허용한다고 FAQ가 설명한다.
- Oracle JDK 21, 17, 11, 8과 Java Web Start가 있는 Oracle JRE 8은 My Oracle Support를 통한 Oracle 고객용과 OTN License Agreement for Java SE로 제공된다. OTN은 개인 사용, 개발, 테스트, 프로토타이핑, 시연 등 제한된 용도를 비용 없이 허용한다.

FAQ의 LTS 라이선스 안내와 지원 로드맵이 적는 기간은 다음과 같다.

| 버전 | Oracle JDK | Oracle OpenJDK |
| --- | --- | --- |
| Java 25 | 2028년 9월까지의 릴리스는 NFTC. 이후 업데이트는 OTN으로 갈 계획 | FAQ는 2026년 1월까지의 릴리스를 GPLv2+CPE로 적는다 |
| 비LTS, FAQ가 적은 범위는 Java 26부터 28 | 전체 기간 NFTC | 전체 기간 GPLv2+CPE |
| Java 21 | 21.0.13부터 OTN. 그 전 업데이트는 NFTC | FAQ는 2024년 1월까지의 릴리스를 GPLv2+CPE로 적는다 |
| Java 17 | 17.0.13부터 OTN. 그 전 업데이트는 NFTC | FAQ는 17.0.2까지를 GPLv2+CPE로 적는다 |
| Java 11 | 모든 릴리스가 OTN과 MOS | FAQ는 11.0.2까지를 GPLv2+CPE로 적는다 |
| Java 8 | 2019년 4월 8u211 이후 OTN | 이 FAQ 표는 Oracle JDK 8의 OTN만 적는다 |

비LTS인 JDK 27은 계획된 6개월 지원 기간 동안 NFTC라고 FAQ가 적는다. 다운로드 페이지도 JDK 27 바이너리가 NFTC 아래 운영 사용과 재배포에 무료라고 하고, JDK 28이 대체하는 2027년 3월까지 이 조건으로 업데이트를 받는다고 한다. 같은 페이지는 JDK 25가 2028년 9월까지 NFTC이고, 이후 업데이트는 OTN이며 OTN의 제한된 무료 범위를 넘는 운영 사용에는 비용이 필요하다고 한다.

지원 로드맵은 2017년 9월부터 Oracle이 OpenJDK 릴리스를 무료 오픈소스 라이선스로 제공한다고 한다. Oracle OpenJDK의 제공과 커뮤니티 지원은 jdk.java.net에 따로 적힌다고 한다. 로드맵은 2025년 9월부터 Oracle JDK 25를 모든 사용자에게 무료 사용 라이선스로 제공한다고 하고, 허가적 라이선스를 계속 쓰려면 Oracle JDK 25 이후로 옮기라고 한다. JDK 17과 21의 이후 업데이트는 OTN이다. 다운로드 페이지는 JDK 21의 라이선스가 2026년 10월에 바뀌었고, 21.0.13 이상의 OTN은 이전 라이선스와 다르다고 경고한다.

## NFTC가 허용한다고 FAQ가 설명하는 범위

NFTC는 2021년 9월부터 쓰였고, 조건 아래 상업·운영 사용을 포함한 무료 사용을 허용한다고 FAQ가 설명한다. 클릭스루 라이선스가 없어 다운로드 자동화도 쉽다고 한다. `jlink`로 만든 런타임 이미지의 사용도 포함한다고 한다. 제3자가 프로그램 사본을 받지 않는 호스팅은 보통 내부 업무 사용으로 보고, 그 서비스에 요금을 받을 수 있다고 한다. 재배포는 대가를 받지 않는 한 허용된다고 한다. Java Management Service처럼 따로 받는 구독 기능은 NFTC에 포함되지 않는다. 제3자 교육에 NFTC로 받은 Java SE를 쓰는 일과 교육비를 받는 일도 FAQ가 허용한다고 적는다.

## OTN이 무료로 허용하는 용도

FAQ는 OTN 원문을 보라고 하면서, 비용 없이 쓸 수 있는 용도를 다음처럼 요약한다.

- 데스크톱이나 노트북에서의 개인 사용
- 개발, 테스트, 프로토타이핑, 시연. 프로파일러, 디버거, IDE 사용을 포함
- OTN의 Schedule A, Schedule B 제품과 함께 쓰는 경우
- 지정된 Oracle Cloud Infrastructure 제품과 함께 쓰는 경우

개인 사용은 게임이나 개인 세금처럼 개인 목적이다. 업무 회계처럼 사업 운영에 쓰면 개인 사용이 아니라고 FAQ가 적는다. 그 밖의 용도는 Java SE Universal Subscription이나 다른 Oracle 라이선스가 필요하다고 다운로드 페이지와 FAQ가 안내한다.

Java SE 8은 2019년 4월에 이전 라이선스의 허용이 끝났고, 개인·개발 등 OTN이 허용하는 용도의 공개 업데이트는 java.com에서 계속된다고 로드맵이 적는다. 상업적 사용의 8 업데이트는 Oracle 고객이 My Oracle Support에서 받는다.

2019년 4월 16일 이전 릴리스만 Binary Code License(BCL)였고, 새 릴리스에는 쓰지 않는다고 FAQ가 적는다. 예전에 받은 릴리스는 그때의 라이선스로 계속 쓸 수 있으나, 옛 버전은 최신 보안 패치가 없어 운영에 권하지 않는다고 한다.

다른 Oracle 제품에 Java가 포함되어 그 제품을 실행하는 경우, OCI 고객의 사용, 애플리케이션 벤더가 Java를 함께 배포하는 경우는 FAQ가 별도 항목으로 설명한다. 해당 계약은 그 항목과 라이선스 원문을 연다.

## 지원의 차이

[지원 로드맵](https://www.oracle.com/java/technologies/java-se-support-roadmap.html)은 날짜가 상업 지원을 받는 Oracle 고객에게만 적용된다고 명시한다. 로드맵이 예로 든 고객용 일정에서 학습에 필요한 구분만 적는다.

- LTS: 8, 11, 17, 21, 25. 다음 LTS 계획은 2027년 9월의 Java 29다.
- JDK 27은 비LTS이고, 로드맵 예의 Premier Support는 2027년 3월까지다.
- JDK 26의 Premier Support 예는 2026년 9월까지다.
- 비LTS는 새 기능 릴리스가 나오면 이전 비LTS가 대체된 것으로 본다.
- Extended Support가 없는 비LTS와, 고객용 Premier·Extended 날짜의 전체 표는 로드맵 페이지를 연다.

[Java SE Universal Subscription FAQ](https://www.oracle.com/java/technologies/java-se-subscription-faq.html)는 구독이 데스크톱, 서버, 클라우드에서 쓰는 Java SE 라이선스와 지원, My Oracle Support, 관리·모니터링 기능을 포함한다고 설명한다. 구독은 Oracle이 GPL로 OpenJDK 빌드를 제공하며 Oracle JDK와 서로 바꿔 쓸 수 있게 해 왔다고 적고, 이 OpenJDK 빌드는 6개월 주기로 제공되고 분기 보안 업데이트를 받으며 개발자를 대상으로 한다고 설명한다. 운영 애플리케이션을 옮기는 시점에 더 많은 여유가 필요한 조직은 장기 지원과 도구를 주는 구독의 이점을 볼 수 있다고 한다. 구독은 OpenJDK나 Oracle JDK의 무료 조건 사용 자체를 바꾸지 않는다고도 적는다. 구독을 갱신하지 않으면 구독으로 받은 상업 소프트웨어의 권리와 Premier Support가 끝나며, 계속 쓰려면 Oracle의 GPL OpenJDK 바이너리로 옮기라고 한다.

구독 FAQ의 가격, 직원 수 기준, JavaFX·Web Start 지원 기간은 학습 노트의 초점이 아니므로 옮기지 않았다.

## 공부할 때의 선택

언어를 배우고 개인 개발을 할 때는 라이선스 조건이 맞는 JDK를 설치하면 된다. GPL OpenJDK는 jdk.java.net에서 받고, NFTC Oracle JDK는 Oracle 다운로드 페이지에서 받는다. 회사 운영에 Oracle JDK 17이나 21의 최신 업데이트를 쓰려면 OTN의 무료 범위와 구독 필요 여부를 원문에서 확인한다. 최신 보안 수정이 있는 빌드를 쓰고, 아카이브의 옛 빌드는 디버그용으로만 둔다.
