# Makefile

# Service name (must match the one in sudo docker compose.yml)
SERVICE=node-app

.PHONY: help up down build pull logs restart bash redeploy

help:
	@echo "Usage:"
	@echo "  make up         - Build and start the app"
	@echo "  make down       - Stop and remove containers"
	@echo "  make build      - Build the sudo docker image"
	@echo "  make pull       - Pull latest changes from git"
	@echo "  make logs       - Show container logs"
	@echo "  make restart    - Restart the container"
	@echo "  make bash       - Open shell inside the container"
	@echo "  make redeploy   - Kill, update, rebuild, and start containers"

up:
	sudo docker compose up --build -d

down:
	sudo docker compose down

build:
	sudo docker compose build

pull:
	git pull origin main

logs:
	sudo docker compose logs -f

restart:
	sudo docker compose restart

bash:
	sudo docker exec -it $(SERVICE)_container sh

redeploy: down pull build up
