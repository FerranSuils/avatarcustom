#!/usr/bin/env bash
# Reintenta la generación de piezas hasta completar 24/24 por categoría.
# Diseñado para sobrevivir al cierre del shell: lánzalo con setsid nohup.
# Uso: setsid nohup bash scripts/retry_generation.sh > /tmp/gen_retry.log 2>&1 &
set -u
cd "$(dirname "$0")/.."
export AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1
export PATH="$HOME/.local/bin:$PATH"

CATEGORIES=(eyebrows nose mouth ears hair skin face_shape facial_hair gender)
MAX_ROUNDS=40          # hasta 40 rondas
SLEEP_BETWEEN_ROUNDS=300  # 5 min entre rondas si no está completo

for round in $(seq 1 "$MAX_ROUNDS"); do
  incomplete=()
  for cat in "${CATEGORIES[@]}"; do
    n=$(find "assets/parts/$cat" -maxdepth 1 -name 'variant-*.png' 2>/dev/null | wc -l)
    [ "$n" -lt 24 ] && incomplete+=("$cat")
  done
  if [ ${#incomplete[@]} -eq 0 ]; then
    echo "[done] todas las categorias completas (ronda $round)"
    break
  fi
  echo "[round $round] faltan: ${incomplete[*]}"
  for cat in "${incomplete[@]}"; do
    echo ">>> lanzando $cat"
    python3 scripts/gen_parts.py "$cat" >> "/tmp/gen_${cat}.log" 2>&1
  done
  # regenerar manifests tras cada ronda
  .venv/bin/python scripts/make_manifests.py >/dev/null 2>&1
  echo "[round $round] estado actual:"
  for cat in "${CATEGORIES[@]}"; do
    n=$(find "assets/parts/$cat" -maxdepth 1 -name 'variant-*.png' 2>/dev/null | wc -l)
    echo "    $cat: $n/24"
  done
  sleep "$SLEEP_BETWEEN_ROUNDS"
done
echo "[exit] bucle terminado tras $MAX_ROUNDS rondas"