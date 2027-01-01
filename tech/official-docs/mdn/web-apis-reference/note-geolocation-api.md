# Geolocation API

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 목적

사용자가 원하면 웹 앱에 위치를 제공한다. 사생활 때문에 위치 정보를 보고하기 전에 사용자에게 권한을 묻는다. 지도에 위치를 찍거나, 위치에 맞는 정보를 보여 줄 때 쓴다.

진입점은 `navigator.geolocation`이다. 이 호출이 브라우저가 위치 권한을 묻게 만든다. 사용자가 허용하면 브라우저는 GPS처럼 기기에서 쓸 수 있는 최선의 방법으로 위치를 구한다. 보안 컨텍스트(HTTPS)에서만 쓸 수 있다고 문서가 밝힌다.

권한 상태는 Permissions API의 `geolocation` 권한으로 확인할 수 있다. 허용, 거부, 확인 대기 중일 수 있다. Permissions Policy의 `geolocation` 지시어로 접근을 더 제한할 수도 있다.

MDN은 `<geolocation>` 요소가 일관된 UI와 더 직관적인 권한 처리로 이 API의 일부 부족한 점을 보완한다고도 적는다.

## 주요 용어

- **Navigator.geolocation**: API의 진입점. `Geolocation` 객체를 반환한다.
- **Geolocation.getCurrentPosition()**: 기기의 현재 위치를 한 번 가져온다.
- **Geolocation.watchPosition()**: 기기 위치가 바뀔 때마다 호출될 처리기를 등록한다.
- **GeolocationPosition**: 성공 콜백에 전달된다. 타임스탬프와 `GeolocationCoordinates`를 담는다.
- **GeolocationCoordinates**: 위도, 경도 등 좌표 정보. WGS84 기준이다.
- **GeolocationPositionError**: 실패 콜백에 전달되며 오류 코드와 메시지를 담는다.
- 두 메서드는 필수 성공 콜백, 선택적 오류 콜백, 선택적 옵션 객체를 받는다.

## 짧은 예시

Geolocation API 문서의 Examples 절은 예시 코드를 [Using the Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API/Using_the_Geolocation_API)로 안내한다. 아래는 그 문서가 설명한 메서드와 콜백 형태만 짧게 적은 것이다.

```js
navigator.geolocation.getCurrentPosition(
  (position) => {
    console.log(position.coords.latitude, position.coords.longitude);
  },
  (error) => {
    console.error(error.code, error.message);
  },
);
```

사용자가 권한을 거부하면 성공 콜백은 호출되지 않고 오류 콜백이 호출된다.
