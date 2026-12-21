-include Makefile.local

INSTANCE_ID ?= $(ECS_INSTANCE_ID)
REMOTE_DIR  ?= /var/www/portfolio
SRC         ?= andy-xia-crayon/index.html
WORKBENCH   ?= workbench

.DEFAULT_GOAL := deploy
.PHONY: deploy upload check help

deploy: upload

upload:
	@test -n "$(INSTANCE_ID)" || { echo "ECS_INSTANCE_ID is not set (or pass INSTANCE_ID=...)" >&2; exit 1; }
	@test -f "$(SRC)" || { echo "missing $(SRC)" >&2; exit 1; }
	$(WORKBENCH) exec --instance-id $(INSTANCE_ID) --command "mkdir -p $(REMOTE_DIR)"
	$(WORKBENCH) upload "$(SRC)" "$(REMOTE_DIR)/" --instance-id $(INSTANCE_ID) --force
	$(WORKBENCH) exec --instance-id $(INSTANCE_ID) --command "chmod 644 $(REMOTE_DIR)/index.html && ls -lh $(REMOTE_DIR)/index.html"

check:
	@test -n "$(INSTANCE_ID)" || { echo "ECS_INSTANCE_ID is not set (or pass INSTANCE_ID=...)" >&2; exit 1; }
	$(WORKBENCH) exec --instance-id $(INSTANCE_ID) --command "ls -la $(REMOTE_DIR)"

help:
	@echo "Config: set ECS_INSTANCE_ID env var or put it in untracked Makefile.local"
	@echo "Targets:"
	@echo "  deploy (default)  Upload $(SRC) to <instance>:$(REMOTE_DIR)/index.html"
	@echo "  check             List files in $(REMOTE_DIR) on the ECS instance"
	@echo "  help              Show this help"
	@echo "Example: echo 'ECS_INSTANCE_ID ?= i-xxx' > Makefile.local"
