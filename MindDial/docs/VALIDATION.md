# 검증 기록

- 확인일: 2026-11-20
- 기반: 기존 Expo SDK 54 프로젝트. 같은 SDK 안에서 Expo 54.0.37로 패치 업데이트.
- 추가 UI 패키지: Expo Image, Font, LinearGradient, AsyncStorage, React Native Web, React Navigation Bottom Tabs.
- 디자인: Figma 최종 UI에서 확보한 17개 프레임.
- 원본 이미지·SVG: 중복 제거 후 41개. 로컬 파일 존재와 크기 확인.
- 글꼴: SUIT Medium / SemiBold / Bold, 라이선스 포함.

| 확인 항목 | 결과 |
|---|---|
| 모든 소스의 JavaScript / JSX 구문 분석 | 통과 |
| Expo SDK 의존성 호환성 확인 | 통과 |
| 기록·보상·타임캡슐·티켓 규칙 테스트 | 7개 통과 |
| 웹 JavaScript/에셋 번들 | 통과 |
| Android Hermes/에셋 번들 | 통과 |
| iOS Hermes/에셋 번들 | 통과 |
| 실제 브라우저 클릭 / 화면 크기별 시각 대조 | 접근 제한으로 미완료 |
| Android / iOS 기기 설치, 실행 | 미실시 |
| 로그인·회원가입·카카오 서버 연동 | 이번 구현에서 연결하지 않음 |

사용한 검증 명령어:
```powershell
npm test
npx expo install --check
npx expo export --platform all --output-dir dist-all
```

번들 생성 성공은 APK/IPA 빌드, 앱스토어 심사, 실기기 작동 확인을 의미하지 않습니다.
Figma에서 읽지 못한 화면별 변형은 README의 추가 대조 항목을 참고하세요.

원본 Firebase 유틸리티는 보존되어 있지만 현재 둘러보기 화면에서는 호출하지 않습니다.
입력한 비밀번호를 저장하거나 테스트 계정을 생성하지 않았습니다.
