# Commons FileUpload

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-fileupload/
- https://commons.apache.org/proper/commons-fileupload/using.html
- https://commons.apache.org/proper/commons-fileupload/streaming.html
- https://commons.apache.org/
- https://commons.apache.org/proper/commons-fileupload/commons-fileupload2-core/index.html
- https://commons.apache.org/proper/commons-fileupload/dependency-info.html

## 무엇을 위한 라이브러리인가

[Commons FileUpload](https://commons.apache.org/proper/commons-fileupload/)는 서블릿과 웹 애플리케이션에 파일 업로드를 더하게 한다. POST이고 content type이 `multipart/form-data`인 HTTP 요청, 즉 RFC 1867의 폼 기반 파일 업로드를 파싱한다. 1.3부터는 RFC 2047로 인코딩된 헤더 값도 처리한다.

가장 단순한 업로드 폼은 다음과 같다.

```html
<form method="POST" enctype="multipart/form-data" action="fup.cgi">
  File to upload: <input type="file" name="upfile"><br/>
  Notes about the file: <input type="text" name="note"><br/>
  <input type="submit" value="Press"> to upload the file!
</form>
```

Commons 홈 표는 FileUpload 1.6.0과 FileUpload2 2.0.0-M5를 따로 보여 준다. 컴포넌트 사이트의 사용 가이드는 전통 API를 설명하고, FileUpload 2가 Jakarta Servlet API 5를 지원한다고 적는다. FileUpload2에는 core, javax, jakarta-servlet5, jakarta-servlet6, portlet 모듈 문서가 있다. FileUpload2 Core는 서블릿, 포틀릿, 웹 애플리케이션에 multipart 업로드를 더하는 프레임워크라고 자신을 소개한다.

## Maven

1.x. Commons 홈 Central 링크는 `commons-fileupload` / `commons-fileupload` / 1.6.0이다.

```xml
<dependency>
  <groupId>commons-fileupload</groupId>
  <artifactId>commons-fileupload</artifactId>
  <version>1.6.0</version>
</dependency>
```

2.x. 컴포넌트 dependency-info가 보여 준 좌표는 다음과 같다. 실제 애플리케이션은 서블릿 API에 맞는 모듈을 고른다.

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-fileupload2</artifactId>
  <version>2.0.0-M5</version>
</dependency>
```

사용 가이드는 FileUpload가 Commons IO에 의존하므로, dependencies 페이지의 버전을 클래스패스에 두라고 한다.

## 사용 가이드

업로드 요청은 RFC 1867에 따라 인코딩된 항목의 순서 있는 목록이다. FileUpload는 요청을 파싱해 각 항목을 `FileItem`으로 준다. 항목마다 이름과 content type이 있고, 데이터는 `InputStream`으로 읽을 수 있다. 일반 폼 필드인지 업로드 파일인지도 구분한다.

항목은 `FileItemFactory`가 만든다. 함께 배포되는 팩토리는 항목 크기에 따라 메모리나 디스크에 데이터를 둔다. 이 동작은 바꿀 수 있다.

1.1부터 서블릿과 포틀릿을 지원한다. 포틀릿에서는 가이드의 서블릿 클래스 이름을 포틀릿 쪽으로 바꿔 읽는다. 버전 2에서 Jakarta Servlet을 쓰면 `ServletFileUpload` 대신 `JakartaServletFileUpload`, `HttpServletRequest` 대신 `jakarta.servlet.http.HttpServletRequest`를 쓴다. 전통 API 외에 더 빠른 Streaming API도 있다.

### 요청 확인과 파싱

```java
boolean isMultipart = ServletFileUpload.isMultipartContent(request);
```

가장 단순한 경우는 작은 항목은 메모리에 두고, 큰 항목은 임시 파일에 쓰며, 아주 큰 요청은 허용하지 않고, 기본 크기 제한과 임시 위치를 그대로 쓰는 것이다. 가이드의 Jakarta 예:

```java
DiskFileItemFactory factory = new DiskFileItemFactory();

ServletContext servletContext = this.getServletConfig().getServletContext();
File repository = (File) servletContext.getAttribute("jakarta.servlet.context.tempdir");
factory.setRepository(repository);

JakartaServletDiskFileUpload upload = new JakartaServletDiskFileUpload(factory);
List<DiskFileItem> items = upload.parseRequest(request);
```

조금 더 제어하는 예:

```java
DiskFileItemFactory factory = new DiskFileItemFactory()
    .setSizeThreshold(yourMaxMemorySize)
    .setPath(yourTempDirectoryPath)
    .get();

JakartaServletDiskFileUpload upload = new JakartaServletDiskFileUpload(factory);
upload.setFileSizeMax(yourMaxRequestSize);
List<DiskFileItem> items = upload.parseRequest(request);
```

### 항목 처리

```java
for (FileItem item : items) {
    if (item.isFormField()) {
        processFormField(item);
    } else {
        processUploadedFile(item);
    }
}

if (item.isFormField()) {
    String name = item.getFieldName();
    String value = item.getString();
}

if (!item.isFormField()) {
    String fieldName = item.getFieldName();
    String fileName = item.getName();
    String contentType = item.getContentType();
    boolean isInMemory = item.isInMemory();
    long sizeInBytes = item.getSize();
}
```

업로드 파일은 작거나 다른 방법이 없을 때만 메모리로 읽고, 보통은 스트림으로 처리하거나 최종 위치에 쓴다.

```java
if (writeToFile) {
    Path uploadedFile = Paths.get(...);
    item.write(uploadedFile);
} else {
    InputStream uploadedStream = item.getInputStream();
    uploadedStream.close();
}
```

기본 구현에서 데이터가 이미 임시 파일에 있으면 `write()`는 먼저 이름 바꾸기를 시도하고, 실패하거나 데이터가 메모리에 있을 때만 복사한다. 메모리의 바이트가 필요하면 `item.get()`을 호출한다.

### 진행률

큰 업로드는 `ProgressListener`로 진행을 볼 수 있다. 가이드는 리스너가 네트워크 패킷마다 호출될 수 있으므로, 처음에는 아래처럼 자주 호출되는 예를 그대로 구현해 보고, 그다음 메가바이트가 바뀔 때만 출력하라고 한다.

```java
ProgressListener progressListener = new ProgressListener() {
   public void update(long bytesRead, long contentLength, int items) {
       System.out.println("We are currently reading item " + items);
       if (contentLength == -1) {
           System.out.println("So far, " + bytesRead + " bytes have been read.");
       } else {
           System.out.println("So far, " + bytesRead + " of " + contentLength
                              + " bytes have been read.");
       }
   }
};
upload.setProgressListener(progressListener);
```

### Streaming API

[streaming.html](https://commons.apache.org/proper/commons-fileupload/streaming.html)은 전통 API가 항목을 어딘가에 저장한 뒤에야 내용을 읽을 수 있다고 한다. 스트리밍 API는 그 편의를 줄이고 메모리와 시간을 아낀다. `FileItemFactory`는 쓰지 않는다.

```java
boolean isMultipart = JakartaServletFileUpload.isMultipartContent(request);
JakartaServletFileUpload upload = new JakartaServletFileUpload();
upload.getItemIterator(request).forEachRemaining(item -> {
    String name = item.getFieldName();
    InputStream stream = item.getInputStream();
    if (item.isFormField()) {
        // 폼 필드
    } else {
        // 파일 스트림 처리
    }
});
```

사용자 정의는 [using.html](https://commons.apache.org/proper/commons-fileupload/using.html)이 가리키는 customizing 문서를 본다.
