#!/usr/bin/env bash
# Run only on the production VPS as root after explicit owner approval.
# This script never sources the application .env file.
set -euo pipefail
set +x
umask 077

APP_NAME="${APP_NAME:-syllabus-synk}"
PM2_BIN="${PM2_BIN:-pm2}"
CURL_BIN="${CURL_BIN:-curl}"
NODE_BIN="${NODE_BIN:-node}"
SYSTEMCTL_BIN="${SYSTEMCTL_BIN:-systemctl}"
CHMOD_BIN="${CHMOD_BIN:-chmod}"
PROC_ROOT="${RECOVERY_PROC_ROOT:-/proc}"
PM2_HOME_PATH="${PM2_HOME_PATH:-/root/.pm2}"
DUMP="${PM2_DUMP_PATH:-$PM2_HOME_PATH/dump.pm2}"
BACKUP_DIR="${PM2_BACKUP_DIR:-$PM2_HOME_PATH/backups}"
APP_ENTRYPOINT="${APP_ENTRYPOINT:-/var/www/syllabus-sync/hostinger-server.mjs}"
APP_ENV_FILE="${APP_ENV_FILE:-/var/www/syllabus-sync/.env}"
PUBLIC_URL="${PUBLIC_URL:-https://syllabus-synk.in/}"
LOCAL_URL="${LOCAL_URL:-http://127.0.0.1:3100/}"

fail() {
  echo "STOP: $1"
  exit 1
}

restrictive_mode() {
  local path="$1" mode
  mode="$(stat -c '%a' "$path")" || return 1
  (( (8#$mode & 8#077) == 0 ))
}

validate_dump() {
  "$NODE_BIN" -e '
    const fs = require("fs");
    const data = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const app = Array.isArray(data) && data.length === 1
      ? data.find(p => p.name === "syllabus-synk")
      : null;
    if (!app || !app.pm_exec_path || !app.pm_cwd ||
        !fs.existsSync(app.pm_exec_path) || !fs.existsSync(app.pm_cwd)) {
      process.exit(1);
    }
  ' "$1"
}

pm2_snapshot() {
  "$PM2_BIN" jlist | RECOVERY_PROC_ROOT="$PROC_ROOT" "$NODE_BIN" -e '
    const fs = require("fs");
    let raw = "";
    process.stdin.on("data", c => raw += c);
    process.stdin.on("end", () => {
      const apps = JSON.parse(raw);
      const app = apps.find(p => p.name === "syllabus-synk");
      if (!app || apps.length !== 1 || !Number.isInteger(app.pm_id) || !Number.isInteger(app.pid)) {
        process.exit(2);
      }
      const findKey = (obj, key) => {
        if (!obj || typeof obj !== "object") return undefined;
        if (Object.prototype.hasOwnProperty.call(obj, key)) return obj[key];
        for (const value of Object.values(obj)) {
          const found = findKey(value, key);
          if (found !== undefined) return found;
        }
      };
      const equal = (a, b) => typeof a === "string" && typeof b === "string" &&
        a.length === b.length && require("crypto").timingSafeEqual(Buffer.from(a), Buffer.from(b));
      const configured = findKey(app.pm2_env, "ANTHROPIC_API_KEY");
      const entry = fs.readFileSync(`${process.env.RECOVERY_PROC_ROOT}/${app.pid}/environ`, "utf8")
        .split("\\0").find(value => value.startsWith("ANTHROPIC_API_KEY="));
      const running = entry?.slice("ANTHROPIC_API_KEY=".length);
      const supplied = process.env.ANTHROPIC_API_KEY;
      console.log([
        app.pm_id, app.pid, app.pm2_env.status,
        configured ? "configured" : "missing",
        running ? "running" : "missing",
        equal(configured, supplied) ? "configured-match" : "configured-mismatch",
        equal(running, supplied) ? "runtime-match" : "runtime-mismatch"
      ].join(" "));
    });
  '
}

endpoint_status() {
  "$CURL_BIN" -sS -o /dev/null -w '%{http_code}' --connect-timeout 5 --max-time 20 "$1" 2>/dev/null || printf '000'
}

verify_application_health() {
  local attempt snapshot pm_id pid status configured runtime configured_match runtime_match
  for attempt in $(seq 1 12); do
    if snapshot="$(pm2_snapshot)" &&
       read -r pm_id pid status configured runtime configured_match runtime_match <<< "$snapshot" &&
       [[ "$status" == "online" ]] &&
       [[ "$(endpoint_status "$LOCAL_URL")" == "200" ]] &&
       [[ "$(endpoint_status "$PUBLIC_URL")" == "200" ]]; then
      return 0
    fi
    sleep 5
  done
  return 1
}

verify_recovered_application() {
  local attempt snapshot pm_id pid status configured runtime configured_match runtime_match local_status public_status
  for attempt in $(seq 1 12); do
    snapshot="$(pm2_snapshot 2>/dev/null || true)"
    read -r pm_id pid status configured runtime configured_match runtime_match <<< "$snapshot"
    local_status="$(endpoint_status "$LOCAL_URL")"
    public_status="$(endpoint_status "$PUBLIC_URL")"
    if [[ -n "$snapshot" ]] &&
       [[ "$status" == "online" ]] &&
       [[ "$configured" == "configured" ]] &&
       [[ "$configured_match" == "configured-match" ]] &&
       environment_file_matches_key &&
       [[ "$local_status" == "200" ]] &&
       [[ "$public_status" == "200" ]]; then
      return 0
    fi
    echo "Recovery check $attempt/12: pm2=${status:-unavailable}; configured=${configured:-unavailable}; configured_key=${configured_match:-unavailable}; application_config=$(environment_file_matches_key && echo match || echo mismatch); localhost=$local_status; public=$public_status."
    sleep 5
  done
  return 1
}

environment_file_matches_key() {
  APP_ENV_FILE="$APP_ENV_FILE" ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" "$NODE_BIN" -e '
    const fs = require("fs");
    const crypto = require("crypto");
    const value = fs.readFileSync(process.env.APP_ENV_FILE, "utf8").split(/\r?\n/)
      .map(line => line.match(/^\s*ANTHROPIC_API_KEY\s*=\s*(.*)$/)?.[1])
      .find(Boolean);
    const normalized = value && ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("\x27") && value.endsWith("\x27"))) ? value.slice(1, -1) : value;
    const supplied = process.env.ANTHROPIC_API_KEY;
    process.exit(typeof normalized === "string" && normalized.length === supplied.length && crypto.timingSafeEqual(Buffer.from(normalized), Buffer.from(supplied)) ? 0 : 1);
  '
}

write_environment_key() {
  APP_ENV_FILE="$APP_ENV_FILE" ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" "$NODE_BIN" -e '
    const fs = require("fs");
    const path = require("path");
    const target = process.env.APP_ENV_FILE;
    const key = process.env.ANTHROPIC_API_KEY;
    const source = fs.readFileSync(target, "utf8");
    let replacements = 0;
    const updated = source.split(/\r?\n/).map(line => {
      if (/^\s*ANTHROPIC_API_KEY\s*=/.test(line)) { replacements += 1; return `ANTHROPIC_API_KEY=${key}`; }
      return line;
    }).join("\n");
    if (replacements !== 1) process.exit(2);
    const stat = fs.statSync(target);
    const temporary = path.join(path.dirname(target), `.env.anthropic-recovery-${process.pid}`);
    fs.writeFileSync(temporary, updated, { mode: stat.mode & 0o777 });
    fs.chownSync(temporary, stat.uid, stat.gid);
    fs.renameSync(temporary, target);
  '
}

report_rollback_failure() {
  local local_status public_status
  local_status="$(endpoint_status "$LOCAL_URL")"
  public_status="$(endpoint_status "$PUBLIC_URL")"
  echo "ROLLBACK FAILED: localhost HTTP $local_status; public website HTTP $public_status."
}

rollback_to_protected_dump() {
  echo "Post-restart verification failed; attempting protected rollback."
  unset ANTHROPIC_API_KEY

  if ! validate_dump "$backup"; then
    report_rollback_failure
    return 1
  fi
  if ! cp --preserve=mode,ownership,timestamps "$env_backup" "$APP_ENV_FILE" || ! "$CHMOD_BIN" 600 "$APP_ENV_FILE"; then
    report_rollback_failure
    return 1
  fi

  local current_dump candidate_dump
  current_dump="$BACKUP_DIR/syllabus-synk-failed-recovery-$(date -u +%Y%m%dT%H%M%SZ).dump.pm2"
  candidate_dump="$BACKUP_DIR/.restore-candidate-$$.dump.pm2"
  cp --preserve=mode,ownership,timestamps "$DUMP" "$current_dump" || { report_rollback_failure; return 1; }
  chmod 600 "$current_dump" || { report_rollback_failure; return 1; }
  cp --preserve=mode,ownership,timestamps "$backup" "$candidate_dump" || { report_rollback_failure; return 1; }
  chmod 600 "$candidate_dump" || { report_rollback_failure; return 1; }
  validate_dump "$candidate_dump" || { report_rollback_failure; return 1; }

  # PM2 7.0.3 resurrect has no dump-file argument and reads only $DUMP.
  mv -f "$candidate_dump" "$DUMP" || { report_rollback_failure; return 1; }
  chmod 600 "$DUMP" || { report_rollback_failure; return 1; }

  if ! "$PM2_BIN" delete "$APP_NAME" >/dev/null 2>&1; then
    report_rollback_failure
    return 1
  fi
  if ! "$PM2_BIN" resurrect >/dev/null; then
    report_rollback_failure
    return 1
  fi
  if ! verify_application_health; then
    report_rollback_failure
    return 1
  fi
  echo "Rollback restored syllabus-synk from the protected pre-recovery dump."
}

persist_new_key() {
  if ! "$PM2_BIN" save >/dev/null; then
    return 1
  fi
  chmod 600 "$DUMP" || return 1
  restrictive_mode "$DUMP" || return 1
  ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" "$NODE_BIN" -e '
    const fs = require("fs");
    const crypto = require("crypto");
    const data = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
    const app = Array.isArray(data) ? data.find(p => p.name === "syllabus-synk") : null;
    const candidates = [app?.ANTHROPIC_API_KEY, app?.env?.ANTHROPIC_API_KEY]
      .filter(value => typeof value === "string");
    const supplied = process.env.ANTHROPIC_API_KEY;
    const matches = candidates.some(value => value.length === supplied.length &&
      crypto.timingSafeEqual(Buffer.from(value), Buffer.from(supplied)));
    process.exit(matches ? 0 : 1);
  ' "$DUMP"
}

[[ "${RECOVERY_ALLOW_NONROOT:-}" == "1" || "$(id -un)" == "root" ]] || fail "Run this as root."
command -v "$PM2_BIN" >/dev/null || fail "PM2 is unavailable."
[[ -f "$DUMP" ]] || fail "PM2 dump file is missing."
[[ -f "$APP_ENV_FILE" ]] || fail "Application environment file is missing."
restrictive_mode "$DUMP" || fail "PM2 dump permissions are not restrictive."
"$SYSTEMCTL_BIN" is-enabled pm2-root >/dev/null 2>&1 || fail "PM2 startup service is not enabled."
grep -Fq 'process.env[key] == null' "$APP_ENTRYPOINT" || fail "Application environment precedence could not be verified."
validate_dump "$DUMP" || fail "PM2 dump does not contain exactly the expected application."

initial_snapshot="$(pm2_snapshot)" || fail "Cannot inspect PM2 process JSON."
read -r pm_id pid status configured runtime configured_match runtime_match <<< "$initial_snapshot"
[[ "$status" == "online" ]] || fail "syllabus-synk is not online before recovery."

install -d -m 700 "$BACKUP_DIR"
restrictive_mode "$BACKUP_DIR" || fail "PM2 backup directory permissions are not restrictive."
backup="$BACKUP_DIR/syllabus-synk-pre-anthropic-$(date -u +%Y%m%dT%H%M%SZ).dump.pm2"
env_backup="$BACKUP_DIR/syllabus-synk-pre-anthropic-$(date -u +%Y%m%dT%H%M%SZ).env"
cp --preserve=mode,ownership,timestamps "$DUMP" "$backup"
chmod 600 "$backup"
restrictive_mode "$backup" || fail "Protected backup permissions are not restrictive."
validate_dump "$backup" || fail "Protected backup validation failed."
cp --preserve=mode,ownership,timestamps "$APP_ENV_FILE" "$env_backup"
"$CHMOD_BIN" 600 "$env_backup"
restrictive_mode "$env_backup" || fail "Environment backup permissions are not restrictive."
"$PM2_BIN" show "$APP_NAME" > "$backup.process.txt"
chmod 600 "$backup.process.txt"

read -r -s -p "Paste new Anthropic API key: " ANTHROPIC_API_KEY
printf '\n'
[[ "$ANTHROPIC_API_KEY" =~ ^sk-ant-[A-Za-z0-9_-]{20,}$ ]] || fail "Malformed API key; no PM2 change was made."

curl_config="$(mktemp)"
curl_body="$(mktemp)"
trap 'rm -f "$curl_config" "$curl_body"; unset ANTHROPIC_API_KEY' EXIT
chmod 600 "$curl_config" "$curl_body"
printf '%s\n' \
  'silent' \
  'request = "POST"' \
  'url = "https://api.anthropic.com/v1/messages"' \
  'header = "anthropic-version: 2023-06-01"' \
  "header = \"x-api-key: $ANTHROPIC_API_KEY\"" \
  'header = "content-type: application/json"' \
  'data = "{\"model\":\"claude-haiku-4-5\",\"max_tokens\":1,\"messages\":[{\"role\":\"user\",\"content\":\"ping\"}]}"' \
  > "$curl_config"

http_status="$("$CURL_BIN" --config "$curl_config" --connect-timeout 10 --max-time 30 --output "$curl_body" --write-out '%{http_code}' 2>/dev/null || true)"
[[ "$http_status" == "200" ]] || fail "Anthropic credential validation failed (HTTP $http_status); no PM2 change was made."

if ! write_environment_key || ! environment_file_matches_key; then
  cp --preserve=mode,ownership,timestamps "$env_backup" "$APP_ENV_FILE"
  "$CHMOD_BIN" 600 "$APP_ENV_FILE"
  fail "Could not safely update the application environment file; no PM2 change was made."
fi

export ANTHROPIC_API_KEY
if ! "$PM2_BIN" restart "$APP_NAME" --update-env >/dev/null; then
  rollback_to_protected_dump || fail "PM2 restart failed and rollback failed."
  fail "PM2 restart failed; protected rollback completed."
fi

if ! verify_recovered_application; then
  rollback_to_protected_dump || fail "Post-restart verification and rollback both failed."
  fail "Post-restart verification failed; protected rollback completed."
fi

if ! persist_new_key; then
  rollback_to_protected_dump || fail "PM2 persistence verification and rollback both failed."
  fail "PM2 persistence verification failed; protected rollback completed."
fi

echo "Recovery passed: credential validation, PM2 configured-match, application configuration match, PM2 health, localhost HTTP 200, public HTTP 200, and secure PM2 persistence."
echo "Authenticated Ask Synk functional verification remains a separate required check."
