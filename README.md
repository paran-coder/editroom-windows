# Editroom Windows

Mac용 영상 편집기 [Editroom](https://github.com/robbietilton/Editroom)을 옮긴 **비공식** Windows 버전입니다. 원작자가 만들거나 보증한 앱이 아닙니다.

**[소개 페이지 보기](https://paran-coder.github.io/editroom-windows/)** · **[최신 버전 내려받기](https://github.com/paran-coder/editroom-windows/releases/latest)**

Windows 11(64비트)에서 확인했습니다.

## 설치

1. 공식 배포 페이지에서 `setup.exe`로 끝나는 설치 파일을 내려받습니다.
2. 파일을 실행하고 안내에 따라 설치합니다.
3. 시작 메뉴에서 Editroom Windows를 엽니다.

## "Windows의 PC 보호" 경고가 나올 때

이 앱에는 Windows 코드 서명이 없습니다. 그래서 설치할 때 게시자를 알 수 없다는 경고가 나올 수 있습니다. 이 경고는 악성코드를 찾았다는 뜻이 아니라, Windows가 게시자와 파일을 확인할 수 없다는 뜻입니다.

1. 공식 배포 페이지에서 받은 파일인지 먼저 확인합니다. 다른 곳에서 받았다면 실행하지 마세요.
2. 파일이 바뀌지 않았는지 확인하려면 PowerShell에서 아래 명령을 실행합니다. 파일 이름은 받은 파일에 맞게 바꿉니다.

   ```powershell
   Get-FileHash "$HOME\Downloads\받은파일-setup.exe"
   ```

   나온 값이 배포 페이지에 적힌 SHA-256 값과 같아야 합니다. 다르면 설치하지 말고 파일을 지우세요.
3. 값이 같으면 경고 창에서 **추가 정보**를 누른 뒤 **실행**을 누릅니다.

브라우저가 다운로드를 막으면 다운로드 목록에서 파일을 보관하도록 선택할 수 있습니다.

**스마트 앱 컨트롤**이 켜진 PC에서는 "실행" 버튼 없이 설치가 막힐 수 있습니다. 이 앱만 예외로 허용하는 방법은 없습니다. 이 기능을 끄면 PC 전체의 보호가 약해지므로, 이 앱을 설치하려고 끄는 것은 권하지 않습니다.

## 업데이트

설정 > 업데이트에서 새 버전을 확인합니다. 앱을 두 번째로 실행하면 업데이트를 자동으로 확인할지 한 번 묻습니다. 받은 업데이트는 앱에 들어 있는 공개키로 서명을 확인한 뒤에만 설치합니다. 이 서명은 위에서 말한 Windows 코드 서명과 다르므로, 업데이트할 때도 Windows 경고가 나올 수 있습니다.

## Magic으로 AI에게 편집 요청하기

1. 프로젝트를 열고 **Magic** 버튼을 누릅니다.
2. **Claude**, **ChatGPT**, **Local** 중 하나를 고르고 "연결됨"이 보이는지 확인합니다.
3. "첫 클립을 2초에서 나눠줘"처럼 원하는 편집을 적고 **편집 요청**을 누릅니다.
4. 마음에 들지 않으면 **Undo**로 되돌립니다. 작업 중에는 Esc로 멈출 수 있습니다.

| 선택 | 필요한 것 |
|---|---|
| Claude | [Claude Code](https://code.claude.com/docs) 설치와 Claude 구독 계정 로그인 |
| ChatGPT | Codex 설치와 ChatGPT 계정 로그인 |
| Local | 요청문을 적으려면 Ollama와 `gemma4:latest` 모델. 요청문 없이 자동 편집만 할 때는 필요 없음 |

API 키 로그인은 쓰지 않으며, 사용량은 로그인한 계정에서 쓰입니다. Claude나 ChatGPT를 고르면 요청 내용과 편집에 필요한 프로젝트 정보가 해당 서비스로 전송됩니다. 요청은 하나씩 따로 처리하므로 필요한 내용을 매번 모두 적어 주세요.

## Claude Code 연결

Editroom 안이 아니라 Claude Code 창에서 편집을 요청하고 싶을 때만 필요합니다. Magic은 이 연결 없이도 쓸 수 있습니다.

1. Editroom에서 설정 > Magic을 열고 AI 앱 항목의 **AI 앱이 편집하도록 허용**이 켜져 있는지 확인합니다.
2. Claude Code 옆의 **연결**을 누릅니다.
3. Claude Code를 새로 시작합니다. 편집하는 동안 Editroom을 켜 두어야 합니다.

**연결 해제**를 누르면 Editroom이 추가한 등록만 지워집니다.

## 라이선스

Editroom은 MIT 라이선스입니다(Copyright (c) 2026 Wonder Assembly LLC). 설치 폴더의 `engine-licenses`에 함께 쓰는 프로그램의 라이선스가 있습니다. FFmpeg 9.1은 GPLv3 이상으로 배포되며, 해당 소스와 빌드 스크립트는 같은 릴리스의 `FFmpeg-source.zip`에 있습니다.
