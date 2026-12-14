#!/usr/bin/env bash
# 사용법: bash push-to-github.sh https://github.com/내아이디/finote.git
# 먼저 GitHub에서 빈 공개 저장소를 만든 뒤 실행한다 (README, .gitignore, license는 체크하지 않는다).
set -e
REMOTE="$1"
[ -d .git ] || git init
git branch -M main
c() { git add "$1" && git commit -q -m "$2"; }
c ".gitignore" "gitignore 추가"
c "docs/plan.md" "기획서 추가"
c "docs/requirements.md" "요구사항 정의서 추가"
c "docs/todo.md" "To-Do 리스트 추가"
c "style.css" "디자인 토큰과 레이아웃 스타일 추가"
c "app.js" "예시 데이터와 5개 화면 구현"
c "index.html" "index.html 추가"
c "README.md" "README 추가"
git log --oneline
if [ -n "$REMOTE" ]; then
  git remote add origin "$REMOTE" 2>/dev/null || git remote set-url origin "$REMOTE"
  git push -u origin main
else
  echo "저장소 주소를 인자로 주면 push까지 진행합니다."
fi
