#!/usr/bin/env bash
# 在能執行 `ssh oracle-01` 的電腦上跑：server/deploy.sh
# 第一次會詢問金鑰和通行碼，直接寫進伺服器的 .env（權限 600），不經過 git。
# 之後再跑只更新程式；要重設金鑰就加 --reset-env。
set -euo pipefail
HOST="${TAROT_HOST:-oracle-01}"
cd "$(dirname "$0")"

ssh "$HOST" 'mkdir -p ~/tomorrow-tarot'
scp -q app.py requirements.txt tarot-api.service "$HOST":tomorrow-tarot/

if [ "${1:-}" = "--reset-env" ] || ! ssh "$HOST" 'test -s ~/tomorrow-tarot/.env'; then
  read -r -p "用哪一家的 token？輸入 claude 或 openai：" kind
  case "$kind" in
    claude) name=ANTHROPIC_API_KEY; model=claude-opus-5-6 ;;
    openai) name=OPENAI_API_KEY; read -r -p "OpenAI 模型名稱：" model ;;
    *) echo "只能輸入 claude 或 openai"; exit 1 ;;
  esac
  read -r -s -p "貼上 token（不會顯示）：" key; echo
  read -r -s -p "設定網頁通行碼（英文或數字，至少 8 個字元）：" pass; echo
  [ -n "$key" ] && [ -n "$model" ] || { echo "token 和模型都要填"; exit 1; }
  [[ "$pass" =~ ^[A-Za-z0-9_-]{8,}$ ]] || { echo "通行碼只能用英文、數字、- 和 _，至少 8 個字元"; exit 1; }
  printf '%s=%s\nMODEL=%s\nPASSCODE=%s\nDAILY_LIMIT=30\nALLOWED_ORIGINS=https://restartgr.github.io\n' "$name" "$key" "$model" "$pass" |
    ssh "$HOST" 'umask 077; cat > ~/tomorrow-tarot/.env'
fi

ssh "$HOST" bash -s <<'REMOTE'
set -euo pipefail
cd ~/tomorrow-tarot
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
sed -e "s#^User=.*#User=$(id -un)#" -e "s#/home/ubuntu#$HOME#g" tarot-api.service | sudo tee /etc/systemd/system/tarot-api.service >/dev/null
sudo systemctl daemon-reload
sudo systemctl enable -q tarot-api.service
sudo systemctl restart tarot-api.service
for _ in 1 2 3 4 5 6 7 8 9 10; do
  curl -fsS -m 2 http://127.0.0.1:8310/health >/dev/null 2>&1 && { echo "後端已在伺服器上執行。"; exit 0; }
  sleep 1
done
journalctl -u tarot-api -n 15 --no-pager; exit 1
REMOTE
