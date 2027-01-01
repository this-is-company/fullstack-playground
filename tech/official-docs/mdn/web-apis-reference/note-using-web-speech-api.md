# Using the Web Speech API

드롭다운 표기는 Using the Web speech API다. 가이드 문서 제목은 Using the Web Speech API다.

MDN: [https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

API 개요: [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

## 목적

서로 다른 두 기능, 음성 인식과 음성 합성(텍스트 음성 변환, TTS)을 소개한다. 접근성과 제어에 쓸 수 있는 가능성을 연다고 가이드가 적는다.

음성 인식은 마이크나 오디오 트랙의 소리를 인식 서비스가 확인하고, 단어나 구를 알아들으면 텍스트 문자열 또는 문자열 목록을 돌려준다. 그 결과로 다음 동작을 시작할 수 있다. 인식이 기기에서 이루어지는지 서버 서비스로 가는지는 브라우저가 정한다. 서버로 가면 오프라인에서는 동작하지 않을 수 있다. 사생활과 성능을 위해 기기 안 인식을 요구할 수 있고, 가이드는 그 방법을 On-device speech recognition 절에서 다룬다.

음성 합성은 입력한 텍스트를 기기의 목소리로 읽어 준다. 진입점은 `Window.speechSynthesis`이고, 읽을 내용은 `SpeechSynthesisUtterance`에 담는다.

가이드의 인식 데모는 버튼을 누른 뒤 HTML 색 이름을 말하면 배경색이 바뀌는 Speech color changer다. 합성 데모는 입력한 문장을 고른 목소리, 속도, 높이로 읽는 Speech synthesizer다.

## 주요 용어

- **SpeechRecognition**: 인식 서비스의 제어 인터페이스. 일부 브라우저는 `webkitSpeechRecognition` 접두 이름을 쓴다고 가이드가 적는다.
- **continuous**, **lang**, **interimResults**, **maxAlternatives**: 인식 인스턴스의 설정. 가이드는 언어를 명시하라고 권한다.
- **SpeechRecognition.start()**: 인식을 시작한다.
- **result 이벤트**: 인식 결과가 오면 발생한다. `event.results[0][0].transcript`가 인식된 글이다.
- **SpeechRecognitionPhrase**와 **phrases**: 특정 구가 더 잘 인식되도록 문맥 편향을 준다.
- **available()**, **install()**: 기기 안 인식에 필요한 언어 팩의 가용성을 확인하고 설치한다.
- **SpeechSynthesis**: 합성 서비스의 제어 인터페이스. 목소리 목록, 말하기 시작, 일시정지를 다룬다.
- **SpeechSynthesisUtterance**: 읽을 텍스트와 언어, 높이, 음량, 목소리를 담은 요청.
- **SpeechSynthesis.speak()**: utterance를 읽어 달라고 서비스에 넘긴다.
- **SpeechSynthesisVoice**, **getVoices()**, **voiceschanged**: 사용 가능한 목소리. 일부 브라우저는 목록이 준비될 때까지 `voiceschanged`를 기다려야 한다.

## 짧은 예시

가이드의 인식 데모에서 결과를 받아 배경색을 바꾸는 부분을 줄인 것이다.

```js
const recognition = new SpeechRecognition();
recognition.lang = "ko-KR";
recognition.onresult = (event) => {
  const said = event.results[0][0].transcript;
  console.log(said);
};
recognition.start();
```

합성은 가이드가 설명한 대로 utterance를 만들어 `speak()`에 넘긴다.

```js
const utterThis = new SpeechSynthesisUtterance("안녕하세요");
window.speechSynthesis.speak(utterThis);
```

브라우저가 `SpeechRecognition`을 지원하지 않으면 첫 예시는 생성 단계에서 실패한다. 가이드는 접두 이름을 함께 확인하는 코드도 보여 준다.
