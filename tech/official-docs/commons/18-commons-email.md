# Commons Email

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-email/
- https://commons.apache.org/proper/commons-email/userguide.html
- https://commons.apache.org/proper/commons-email/modules.html
- https://commons.apache.org/proper/commons-email/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons Email](https://commons.apache.org/proper/commons-email/)은 Java에서 전자우편을 보내는 API다. Java Mail API 위에 있으며, 그 API를 단순하게 만드는 것이 목표다.

확인 시점 Commons 홈 릴리스는 2.0.0-M1이다. 홈과 사용자 가이드는 Javax 구현 `org.apache.commons:commons-email2-javax`와 Jakarta 구현 `org.apache.commons:commons-email2-jakarta` 가운데 하나를 고르라고 한다. 어느 쪽이든 Maven을 쓰면 Core 모듈 `org.apache.commons:commons-email2-core`가 함께 들어온다. 컴포넌트 dependency-info 페이지의 첫 좌표는 parent `org.apache.commons:commons-email2-parent:2.0.0-M1`이었다. 애플리케이션에는 javax 또는 jakarta 모듈을 넣는다. parent 좌표는 모듈을 묶는 상위 POM이다.

홈이 소개하는 메일 클래스는 다음과 같다.

- `SimpleEmail`: 기본 텍스트 메일
- `MultiPartEmail`: 텍스트와 첨부. 첨부는 inline이거나 일반 첨부일 수 있다
- `HtmlEmail`: HTML 메일. `MultiPartEmail`의 첨부 기능을 갖고, 본문에 넣는 이미지도 지원한다

## Maven

Jakarta 구현을 고르는 예. 버전은 홈 표의 2.0.0-M1이다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-email2-jakarta</artifactId>
  <version>2.0.0-M1</version>
</dependency>
```

Javax 쪽은 artifact를 `commons-email2-javax`로 바꾼다. 모듈 목록은 [modules.html](https://commons.apache.org/proper/commons-email/modules.html)을 본다.

## 사용자 가이드

### 단순 텍스트 메일

가이드는 GMail 계정으로 보내는 예를 든다.

```java
Email email = new SimpleEmail();
email.setHostName("smtp.googlemail.com");
email.setSmtpPort(465);
email.setAuthenticator(new DefaultAuthenticator("username", "password"));
email.setSSLOnConnect(true);
email.setFrom("user@gmail.com");
email.setSubject("TestMail");
email.setMsg("This is a test mail ... :-)");
email.addTo("foo@bar.com");
email.send();
```

`setHostName`은 보내는 SMTP 서버 주소다. 설정하지 않으면 시스템 속성 `mail.host`를 쓴다. 가이드 본문의 설명 문장은 `mail.myserver.com`을 예로 든다.

### 첨부

첨부는 `MultiPartEmail`의 `attach()`로 더한다. 첨부 개수에는 제한이 없고, MIME으로 인코딩된다. 가장 단순한 방법은 `EmailAttachment`로 첨부를 가리키는 것이다.

```java
EmailAttachment attachment = new EmailAttachment();
attachment.setPath("mypictures/john.jpg");
attachment.setDisposition(EmailAttachment.ATTACHMENT);
attachment.setDescription("Picture of John");
attachment.setName("John");

MultiPartEmail email = new MultiPartEmail();
email.setHostName("mail.myserver.com");
email.addTo("jdoe@somewhere.org", "John Doe");
email.setFrom("me@apache.org", "Me");
email.setSubject("The picture");
email.setMsg("Here is the picture you wanted");
email.attach(attachment);
email.send();
```

가이드의 import는 `org.apache.commons.mail2.core`와, 고른 구현에 따라 `org.apache.commons.mail2.jakarta` 또는 `org.apache.commons.mail2.javax`다.

### HTML 메일

HTML 메일은 `HtmlEmail`을 쓴다. HTML 본문, HTML을 지원하지 않는 수신자를 위한 대체 텍스트, 본문 안 이미지를 다룬다.

```java
import org.apache.commons.mail.HtmlEmail;

HtmlEmail email = new HtmlEmail();
email.setHostName("mail.myserver.com");
email.addTo("jdoe@somewhere.org", "John Doe");
email.setFrom("me@apache.org", "Me");
email.setSubject("Test email with inline image");

URL url = new URL("http://www.apache.org/images/asf_logo_wide.gif");
String cid = email.embed(url, "Apache logo");

email.setHtmlMsg("<html>The apache logo - <img src=\"cid:"+cid+"\"></html>");
email.setTextMsg("Your email client does not support HTML messages");
email.send();
```

`embed`가 돌려주는 문자열은 이미지 태그의 `cid`로 써야 하는 임의 식별자다. 본문 안 이미지를 쓸 때는 `setMsg` 대신 `setHtmlMsg`와 `setTextMsg`를 쓴다. 이 HTML 예의 import는 페이지가 `org.apache.commons.mail.HtmlEmail`로 적혀 있다. 같은 가이드의 다른 예는 `mail2` 패키지를 보여 준다. 실제 import는 고른 모듈의 패키지와 맞춘다.

템플릿의 외부 이미지를 모두 본문 안 이미지로 바꾸려면 `ImageHtmlEmail`과 `DataSourceUrlResolver`를 쓴다. 이 예의 import는 `mail2` 패키지다.

```java
ImageHtmlEmail email = new ImageHtmlEmail();
email.setDataSourceResolver(new DataSourceUrlResolver(url));
email.setHtmlMsg(htmlEmailTemplate);
email.setTextMsg("Your email client does not support HTML messages");
email.send();
```

디버그, 인증, STARTTLS와 SSL, 반송 주소는 [userguide.html](https://commons.apache.org/proper/commons-email/userguide.html)의 나머지 절을 본다.
