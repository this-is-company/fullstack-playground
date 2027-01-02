# 저장소

확인일: 2027-01-02

공식 출처:

- https://maven.apache.org/guides/introduction/introduction-to-repositories.html
- https://maven.apache.org/guides/getting-started/
- https://maven.apache.org/guides/mini/guide-mirror-settings.html
- https://maven.apache.org/repository/
- https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
- https://maven.apache.org/ref/3-LATEST/maven-model-builder/super-pom.html

## 로컬과 원격

Maven의 저장소는 여러 종류의 빌드 아티팩트를 보관한다. 저장소 종류는 로컬과 원격 두 가지다.

1. 로컬 저장소는 Maven이 실행되는 컴퓨터의 디렉터리다. 원격에서 받은 것을 캐시하고, 아직 릴리스하지 않은 임시 빌드 아티팩트를 담는다. 시작 가이드와 설정 문서의 기본 위치는 `${user.home}/.m2/repository`다.
2. 원격 저장소는 그 밖의 저장소다. `file://`, `https://` 같은 프로토콜로 접근한다. repo.maven.apache.org처럼 제3자가 아티팩트를 제공하는 저장소일 수도 있고, 회사 안의 파일 서버나 HTTP 서버일 수도 있다.

로컬과 원격 저장소의 구조는 같아서, 스크립트를 양쪽에서 쓰거나 오프라인용으로 동기화할 수 있다. 저장소 배치는 사용자에게 투명하다.

시작 가이드는 Central에서 좌표를 찾는 방법을 보여 준다. groupId의 점은 디렉터리가 되고, artifactId 디렉터리 아래 `maven-metadata.xml`에 버전 목록이 있다. 각 버전 디렉터리에는 jar, 그 의존성의 pom, 체크섬, 서명이 있다.

## 다운로드

로컬 저장소는 디스크가 부족할 때 비우거나, 모든 것을 다시 받을 각오가 있으면 통째로 지우는 일 말고는 평소에 손댈 필요가 없다고 가이드가 적는다. 원격 저장소는 다운로드와, 권한이 있으면 업로드에 쓴다.

프로젝트 의존성이 로컬에 없거나, SNAPSHOT인데 원격에 더 새로운 것이 있으면 다운로드가 시작된다. 기본은 Central에서 받는다. 이를 바꾸려면 미러를 지정한다. `settings.xml`에 전역 미러를 둘 수 있다. 프로젝트가 `pom.xml`에서 저장소를 바꾸는 일도 흔하고, 그때는 설정이 우선한다고 저장소 입문 가이드가 적는다. 의존성을 찾지 못하면 원격 저장소를 덮어쓰지 않았는지 확인한다.

Super POM은 id `central` 저장소를 넣고 SNAPSHOT을 끈다. 입문 POM 가이드는 최소 POM이 저장소를 물려받아 `https://repo.maven.apache.org/maven2`에서 받는다고 적는다. 미러 가이드는 공식 Maven 저장소가 Sonatype이 호스팅하고 CDN으로 배포되는 `https://repo.maven.apache.org/maven2`라고 적는다.

Central은 HTTPS만 받고, 2018-06-15부터 TLS 1.1 이하, 2020-01-15부터 HTTP 지원을 끊었다고 Central 소개 페이지가 알린다. Central에서 의존성을 받는 사용자와, Maven을 쓰지 않더라도 Central에 릴리스를 올리려는 프로젝트가 이 문서를 본다.

## 오프라인

인터넷이 끊긴 동안 빌드하려면 CLI에 오프라인 스위치를 준다.

```
mvn -o package
```

많은 플러그인이 오프라인 설정을 지키고, Javadoc 링크 해석이나 사이트 링크 검사처럼 인터넷에 연결하는 작업을 하지 않는다. `settings.xml`의 `<offline>true</offline>`는 항상 오프라인으로 동작하게 한다.

## 업로드와 내부 저장소

어떤 원격 저장소에든 올릴 수는 있지만 권한이 있어야 한다. Central에 올리려면 Repository Center와 Central 업로드 가이드를 본다. 학습 단계에서는 로컬 `install`과, 권한이 있는 내부 저장소로의 `deploy`를 구분하면 된다.

회사에서는 보안, 속도, 대역폭 때문에 인터넷에서 직접 의존성을 받지 않는 경우가 있다. 그때 내부 저장소를 두고 아티팩트 복사본과 비공개 아티팩트를 둔다. 다운로드는 HTTPS나 `file://`, 업로드는 SCP, SFTP, 파일 복사 등을 쓴다. Maven 입장에서 내부 저장소는 또 하나의 원격 저장소다. 생성한 프로젝트 사이트를 같은 서버에 둘 수도 있다.

내부 저장소를 두려면 둘 장소가 있고, Central과 같은 배치로 필요한 아티팩트를 복사하면 된다. Central 전체를 scrape하거나 `rsync://`로 복사하지 말라고 한다. 데이터가 많고, 그렇게 하면 차단된다. 대신 저장소 관리자를 써서 필요할 때 인터넷에서 받고 내부에 보관한다. 라이선스가 자동 배포를 막는 J2EE JAR처럼, 릴리스를 직접 받아 검토한 뒤 내부 저장소에 올리는 방법도 있다.

내부 저장소를 쓰려면 POM에 `repositories`를 추가한다.

```xml
<repositories>
  <repository>
    <id>my-internal-site</id>
    <url>https://myserver/repo</url>
  </repository>
</repositories>
```

인증이 필요하면 이 `id`를 `settings.xml`에서 로그인 정보에 연결한다. 배포용 저장소 URL은 POM의 `distributionManagement`에 두고, 사용자 이름과 비밀번호는 프로젝트와 함께 배포하지 않는다. 시작 가이드의 배포 예는 `scp://` URL과 `settings.xml`의 개인 키다.

배포에는 SCP, SFTP, FTP, WebDAV, 파일 시스템 접근이 필요하다. 연결은 wagon이 하고, 일부 wagon은 빌드 확장으로 추가해야 한다.

플러그인을 찾을 저장소는 `pluginRepositories`에 따로 둘 수 있다. Super POM은 플러그인 저장소에도 Central을 넣는다.

## 이 노트에서 펼치지 않은 공식 페이지

- Guide to uploading artifacts, Publishing through the Central Portal, Central Index, Archetype Catalog, Apache public repository, Google 미러 페이지.
- Installing/Deploying 3rd party JARs, Repository Management 제품 목록, Multiple Repositories, Large Scale Centralized Deployments.
- Deployment and Security Settings, HTTP/FTP/SSH 배포, Authenticated HTTPS, Relocation of Artifacts.
- 미러 설정의 고급 `mirrorOf` 문법. [11-settings-and-config.md](11-settings-and-config.md)에 학습자가 쓰는 부분만 적었다.
- Central 업로드 요구 사항(릴리스만, javadoc/sources, PGP, 최소 POM, 좌표). 게시 작업이 아니라 의존성 사용이 이 노트의 범위다.
