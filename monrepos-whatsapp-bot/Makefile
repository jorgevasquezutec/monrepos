SHELL := /bin/zsh
PORT ?= 3000
NGROK ?= ngrok

.PHONY: start server ngrok url logs stop

## Default: start server and ngrok
start: server ngrok

## Start the Node server (nodemon) in background
server:
	@if ! command -v npm >/dev/null 2>&1; then \
		echo "npm not found. Install Node.js and npm."; exit 1; \
	fi
	@echo "Starting server with 'npm run dev'..." 
	@nohup npm run dev > server.log 2>&1 & echo $$! > .server.pid
	@sleep 1
	@echo "Server started (pid $$(cat .server.pid)). Logs: server.log"

## Start ngrok for the local port in background
ngrok:
	@if ! command -v $(NGROK) >/dev/null 2>&1; then \
		echo "ngrok not found. Install with 'brew install --cask ngrok' or from https://ngrok.com"; exit 1; \
	fi
	@echo "Starting ngrok for port $(PORT)..."
	@nohup $(NGROK) http $(PORT) --log=stdout > ngrok.log 2>&1 & echo $$! > .ngrok.pid
	@sleep 1
	@echo "ngrok started (pid $$(cat .ngrok.pid)). Logs: ngrok.log"
	@$(MAKE) url

## Show public ngrok URL by querying local ngrok API
url:
	@python3 scripts/get_ngrok_url.py

## Tail logs for server and ngrok
logs:
	@printf "--- server.log ---\n"; tail -n 50 server.log || true; \
	printf "\n--- ngrok.log ---\n"; tail -n 50 ngrok.log || true

## Stop server and ngrok (if started by this Makefile)
stop:
	-@if [ -f .server.pid ]; then kill `cat .server.pid` 2>/dev/null || true; rm -f .server.pid; fi
	-@if [ -f .ngrok.pid ]; then kill `cat .ngrok.pid` 2>/dev/null || true; rm -f .ngrok.pid; fi
	-@rm -f server.log ngrok.log || true
	@echo "Stopped processes and removed logs/pids."
