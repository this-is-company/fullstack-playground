# File System API

드롭다운 표기는 File system API다. Specifications 목록의 이름은 File System API다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/File_System_API](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API)

## 목적

사용자 기기의 로컬 파일, 또는 사용자가 접근할 수 있는 네트워크 파일 시스템과 상호작용한다. 핵심은 파일 읽기, 파일 쓰기·저장, 디렉터리 구조 접근이다. 기기 파일 시스템 접근은 File System Access API 확장으로 제공된다고 MDN이 적는다.

보안이 설계의 중심이다. 사용자가 명시적으로 허용하지 않으면 파일·디렉터리 데이터에 접근할 수 없다. 예외는 origin private file system이다. 이 저장소는 페이지 origin에만 속하고, 일반 파일 시스템처럼 사용자에게 보이지 않는다.

이 기능은 보안 컨텍스트(HTTPS)에서만 쓸 수 있고, Web Workers에서도 쓸 수 있다고 문서가 밝힌다.

## 주요 용어

- **FileSystemHandle**: 파일 또는 디렉터리 항목을 나타내는 핸들. 보통은 자식인 `FileSystemFileHandle`, `FileSystemDirectoryHandle`을 쓴다.
- **showOpenFilePicker()**, **showDirectoryPicker()**, **showSaveFilePicker()**: 사용자에게 파일 또는 디렉터리 선택기를 보여 핸들을 얻는다.
- **Origin private file system (OPFS)**: origin 전용 저장소. `StorageManager.getDirectory()`로 디렉터리 핸들을 얻는다. 제자리 쓰기에 최적화되어 있다.
- **FileSystemWritableFileStream**: 비동기 핸들에서 파일에 데이터를 저장하는 스트림.
- **FileSystemSyncAccessHandle**: OPFS 안의 파일에 대한 동기 핸들. 전용 Web Worker 안에서만 쓸 수 있다.
- 관련 API: [File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API), [File and Directory Entries API](https://developer.mozilla.org/en-US/docs/Web/API/File_and_Directory_Entries_API). MDN은 이 셋의 관계를 따로 비교하라고 안내한다.

## 짧은 예시

파일 선택기를 열고, 사용자가 고른 첫 파일의 `File` 객체를 받는다. MDN File System API 문서의 예시다.

```js
async function getFile() {
  const [fileHandle] = await window.showOpenFilePicker();
  const file = await fileHandle.getFile();
  return file;
}
```

사용자가 선택기를 취소하면 이 흐름은 성공한 핸들을 돌려주지 않는다. 호출한 쪽에서 그 경우를 처리해야 한다.
