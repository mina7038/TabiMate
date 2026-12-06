# 🇯🇵 TabiMate

**모코와 함께하는 일본어 여행**

TabiMate는 일본 여행을 준비하는 초급 학습자를 위한 일본어 학습 웹 애플리케이션입니다.

여행 중 자주 사용하는 일본어 표현을 학습하고, 발음 연습과 상황별 회화를 통해 실전에서 활용할 수 있도록 개발했습니다.

## 📌 Project Overview

- 개발 형태: 개인 프로젝트
- 담당 영역: 서비스 기획, UI/UX 디자인, 프론트엔드 및 백엔드 개발
- 개발 목적: 여행 일본어 학습과 실전 회화 연습을 하나의 서비스로 제공

## ✨ Features

### 🏠 홈
- 사용자 맞춤형 인사 및 오늘의 일본어 제공
- 연속 학습 일수 확인
- 주간 및 누적 학습 기록 시각화
- SVG 기반 원형 진행률 그래프

### 📖 일본어 학습
- 여행 상황 및 난이도에 따른 일본어 문장 학습
- 일본어 발음, 로마자 표기, 한국어 해석 제공
- 예문 학습 및 일본어 음성 재생
- 학습 완료 처리 및 학습 기록 관리

### 💬 상황별 회화
- 공항, 호텔, 식당, 쇼핑, 교통, 관광 카테고리 구성
- 카테고리별 회화 시나리오 조회
- 단계별 대화 연습
- 일본어 음성 재생
- 음성 인식 기반 말하기 연습 구현 및 검증 진행 중

### ❤️ 복습
- 일본어 문장 즐겨찾기 등록 및 삭제
- 카테고리별 문장 필터링
- 문장 검색 및 정렬
- 저장한 문장을 활용한 반복 학습

### 🔐 회원 및 인증
- 이메일 인증
- JWT 기반 사용자 인증
- Spring Security를 활용한 API 접근 제어

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite, CSS |
| Backend | Java 17, Spring Boot 3.5.6 |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT |
| Database | MySQL 8 |
| Build Tool | Gradle |
| Speech | Web Speech API |
| Design | Figma, SVG |
| Version Control | Git, GitHub |

## 🏗 System Architecture

```text
Client (React + Vite)
        │
        │ REST API / JWT
        ▼
Spring Boot
        │
        ├── Controller
        ├── Service
        ├── Repository
        └── Spring Security
        │
        │ Spring Data JPA
        ▼
      MySQL
```

프론트엔드와 백엔드를 분리하고 REST API를 통해 데이터를 주고받도록 구성했습니다.

Controller, Service, Repository 계층을 분리하여 요청 처리, 비즈니스 로직, 데이터 접근의 역할을 구분했습니다.

## ⚙️ Backend Implementation

### 1. 사용자 인증 및 접근 제어

- 이메일 인증 코드 발급 및 유효시간 관리
- JWT 기반 인증 구현
- Spring Security를 활용한 인증이 필요한 API 접근 제어

### 2. 학습 기록 및 통계 관리

- 사용자별 일일 학습 완료 기록 관리
- 학습 완료 날짜를 기반으로 연속 학습 일수 계산
- 이번 주 월요일부터 현재 날짜까지의 학습 완료 일수 집계
- 기존 학습 통계 API를 확장하여 프론트엔드 원형 그래프와 연동

### 3. 상황별 회화 데이터 설계

- ConversationScenario와 ConversationDialogue 간 일대다 관계 설계
- JPA 연관관계를 활용한 시나리오 및 대화 데이터 관리
- 대화 순서에 따른 데이터 정렬
- DTO를 활용한 API 응답 구조 구성

## 🔗 Main API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/today | 오늘의 일본어 조회 |
| GET | /api/learning | 학습 문장 목록 조회 |
| POST | /api/learning/complete | 학습 완료 처리 |
| GET | /api/learning/stats | 사용자 학습 통계 조회 |
| GET | /api/conversation/scenarios | 카테고리별 회화 목록 조회 |
| GET | /api/conversation/scenarios/{id} | 회화 시나리오 상세 조회 |

## 🔍 Troubleshooting

### CORS 오류 해결

React와 Spring Boot를 연동하는 과정에서 브라우저의 CORS 정책으로 인해 API 요청이 정상적으로 처리되지 않는 문제가 발생했습니다.

오류 메시지와 요청 흐름을 확인하고 서버의 CORS 설정을 수정한 뒤, 프론트엔드에서 API 요청을 다시 수행하여 정상적으로 데이터를 전달받는 것을 확인했습니다.

이 과정을 통해 클라이언트와 서버 간 통신 구조 및 브라우저의 보안 정책에 대한 이해를 높였습니다.

## 📂 Project Structure

```text
TabiMate/
├── frontend/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── hooks/
│       ├── pages/
│       └── services/
│
└── backend/
    └── src/main/java/com/tabimate/backend/
        ├── auth/
        ├── common/
        ├── conversation/
        ├── favorite/
        ├── learning/
        ├── moko/
        ├── quiz/
        ├── sentence/
        ├── today/
        └── user/
```

## 🚀 Project Status

**In Development**

- [x] 이메일 인증 및 JWT 인증
- [x] 오늘의 일본어 학습
- [x] 일본어 음성 재생
- [x] 즐겨찾기 및 복습
- [x] 학습 기록 및 통계 조회
- [x] 학습 데이터 시각화
- [x] 상황별 회화 API
- [x] 단계별 회화 연습
- [ ] 음성 인식 기능 검증 및 개선
- [ ] 회화 학습 이력 저장
- [ ] AI 자유회화
- [ ] 서비스 배포

## 🌱 Future Plans

- AI 기반 자유회화 기능 구현
- 사용자 학습 수준에 따른 맞춤형 콘텐츠 추천
- 회화 학습 기록 및 통계 기능 확장
- API 테스트 및 예외 처리 개선
- 서비스 배포 및 운영 환경 구축

## 👩‍💻 Developer

**김미나 | Backend Developer**

- AI소프트웨어공학 전공
- SQLD
- GitHub: [mina7038](https://github.com/mina7038)

---

*TabiMate — 일본어를 배우는 순간부터 여행은 시작됩니다.*
