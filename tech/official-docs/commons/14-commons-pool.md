# Commons Pool

확인일: 2027-01-02

공식 출처:

- https://commons.apache.org/proper/commons-pool/
- https://commons.apache.org/proper/commons-pool/examples.html
- https://commons.apache.org/proper/commons-pool/dependency-info.html
- https://commons.apache.org/proper/commons-pool/apidocs/org/apache/commons/pool2/package-summary.html

## 무엇을 위한 라이브러리인가

[Commons Pool](https://commons.apache.org/proper/commons-pool/)은 객체 풀링 API와 여러 객체 풀 구현을 제공한다. 버전 2는 1.x와 비교해 풀링 구현을 다시 작성했고, 성능과 확장성 개선과 함께 인스턴스 추적과 풀 모니터링을 넣었다.

- 2.7.x 이상: Java 8 이상
- 2.6.x와 2.5.x: Java 7 이상
- 2.0: Java 6 이상

확인 시점 릴리스는 2.13.1이다. 패키지는 `org.apache.commons.pool2`다.

## Maven

```xml
<dependency>
  <groupId>org.apache.commons</groupId>
  <artifactId>commons-pool2</artifactId>
  <version>2.13.1</version>
</dependency>
```

## 핵심 인터페이스

`org.apache.commons.pool2`는 풀링 인터페이스와, 새 풀 구현을 만들 때 쓸 수 있는 기반 클래스를 정의한다.

`PooledObjectFactory`는 풀에 들어간 객체의 수명을 관리한다. 홈이 보여 주는 메서드는 `activateObject`, `destroyObject`, `makeObject`, `passivateObject`, `validateObject`다.

1.x의 `PoolableObjectFactory`는 풀 객체를 직접 만들고 관리했다. 버전 2의 `PooledObjectFactory`는 `PooledObject`를 만들고 관리한다. 이 래퍼가 풀링 상태를 유지하므로, 생성 시각이나 마지막 사용 시각 같은 데이터에 팩토리 메서드가 접근할 수 있다.

사용자는 `ObjectPool`에서 `borrowObject`로 객체를 빌리고, 끝나면 `returnObject`로 돌려준다.

## 예제

예제 페이지는 `Reader` 내용을 String으로 모으는 `ReaderUtil`을 먼저 풀 없이 보여 준 뒤, `StringBuffer` 풀을 쓰는 형태로 바꾼다. 풀이 실제로 이득인지는 예제의 관심사가 아니라고 밝힌다.

```java
import java.io.IOException;
import java.io.Reader;
import org.apache.commons.pool2.ObjectPool;

public class ReaderUtil {
    private ObjectPool<StringBuffer> pool;

    public ReaderUtil(ObjectPool<StringBuffer> pool) {
        this.pool = pool;
    }

    public String readToString(Reader in) throws IOException {
        StringBuffer buf = null;
        try {
            buf = pool.borrowObject();
            for (int c = in.read(); c != -1; c = in.read()) {
                buf.append((char) c);
            }
            return buf.toString();
        } catch (IOException e) {
            throw e;
        } catch (Exception e) {
            throw new RuntimeException("Unable to borrow buffer from pool" + e.toString());
        } finally {
            try {
                in.close();
            } catch (Exception e) {
                // ignored
            }
            try {
                if (null != buf) {
                    pool.returnObject(buf);
                }
            } catch (Exception e) {
                // ignored
            }
        }
    }
}
```

`ObjectPool` 인터페이스만 쓰므로, `StringBuffer`를 돌려주는 다른 풀 구현으로 바꿔도 `ReaderUtil` 코드는 그대로 둘 수 있다고 예제가 적는다.

## 팩토리

제공되는 pool2 구현은 풀 객체를 `PooledObject`로 감싼다. 가장 단순한 팩토리는 `BasePooledObjectFactory`를 확장한다. 풀에 돌려줄 때 버퍼를 비우는 예:

```java
public class StringBufferFactory extends BasePooledObjectFactory<StringBuffer> {
    @Override
    public StringBuffer create() {
        return new StringBuffer();
    }

    @Override
    public PooledObject<StringBuffer> wrap(StringBuffer buffer) {
        return new DefaultPooledObject<StringBuffer>(buffer);
    }

    @Override
    public void passivateObject(PooledObject<StringBuffer> pooledObject) {
        pooledObject.getObject().setLength(0);
    }
}
```

`GenericObjectPool`과 연결하는 예:

```java
ReaderUtil readerUtil = new ReaderUtil(new GenericObjectPool<StringBuffer>(new StringBufferFactory()));
```

DBCP는 이 풀 API 위에 연결 풀을 올린다.
