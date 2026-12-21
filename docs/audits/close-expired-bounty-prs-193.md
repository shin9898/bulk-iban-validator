# 期限切れバウンティ open PR 22件のクローズ（チケット193）

- 実施日: 2026-12-21
- 承認: 本人が 2026-12-21 メインチャットで「期限切れバウンティ22件を閉じて」
- 実行アカウント: `/usr/local/bin/gh auth status` → shin9898（keyring, active）
- 対象の根拠: 指示書に列挙された22件。仕分けの正本 `~/workspace/proactivity/2026-12-20-pr-triage/PR42件-仕分け-20261220.md` は実行環境に存在せず参照できなかったため、指示書の列挙を正とした

## 実行手順（冪等）

各対象について `gh pr view --json state` で状態を確認し、`OPEN` のものだけ `gh pr close` する。
`CLOSED` / `MERGED` は skip するので、途中で失敗しても同じ手順を再実行すれば最終状態は同じになる。

```bash
GH=/usr/local/bin/gh
for t in $TARGETS; do   # "repo:番号" を22件
  repo=${t%%:*}; n=${t##*:}
  st=$($GH pr view "$n" --repo "shin9898/$repo" --json state -q .state)
  if [ "$st" = "OPEN" ]; then $GH pr close "$n" --repo "shin9898/$repo"
  else echo "skip $repo#$n (state=$st)"; fi
done
```

- `--delete-branch` は使っていない（ブランチは残り、再オープン可能）。抜き取りで `divisor-sum-sprint` の `maint/divisor-sum-sprint-submit-176`、`workbench` の `docs/best-card-game-20261218-setup-149` が残っていることを `gh api repos/.../branches/...` で確認した
- `--comment` は付けていない。マージ・リポジトリ設定の変更もしていない
- 実行時点で22件すべてが OPEN だったため、skip は0件

## 実行コマンドの記録

```text
/usr/local/bin/gh pr close 1 --repo shin9898/news-image-20261122
/usr/local/bin/gh pr close 2 --repo shin9898/news-image-20261122
/usr/local/bin/gh pr close 612 --repo shin9898/workbench
/usr/local/bin/gh pr close 613 --repo shin9898/workbench
/usr/local/bin/gh pr close 614 --repo shin9898/workbench
/usr/local/bin/gh pr close 615 --repo shin9898/workbench
/usr/local/bin/gh pr close 619 --repo shin9898/workbench
/usr/local/bin/gh pr close 622 --repo shin9898/workbench
/usr/local/bin/gh pr close 1 --repo shin9898/sofa-fluff-denial-20261218
/usr/local/bin/gh pr close 2 --repo shin9898/sofa-fluff-denial-20261218
/usr/local/bin/gh pr close 3 --repo shin9898/sofa-fluff-denial-20261218
/usr/local/bin/gh pr close 4 --repo shin9898/sofa-fluff-denial-20261218
/usr/local/bin/gh pr close 1 --repo shin9898/crack-128-factorer
/usr/local/bin/gh pr close 2 --repo shin9898/crack-128-factorer
/usr/local/bin/gh pr close 3 --repo shin9898/crack-128-factorer
/usr/local/bin/gh pr close 1 --repo shin9898/nested-json-flattener
/usr/local/bin/gh pr close 2 --repo shin9898/nested-json-flattener
/usr/local/bin/gh pr close 3 --repo shin9898/nested-json-flattener
/usr/local/bin/gh pr close 1 --repo shin9898/json-cleanup-sprint
/usr/local/bin/gh pr close 2 --repo shin9898/json-cleanup-sprint
/usr/local/bin/gh pr close 1 --repo shin9898/divisor-sum-sprint
/usr/local/bin/gh pr close 2 --repo shin9898/divisor-sum-sprint
```

## 結果（実行後に `gh pr view --json state,headRefName` で確認）

| PR | state | head branch |
|---|---|---|
| shin9898/news-image-20261122#1 | CLOSED | `maint/news-image-20261122-056` |
| shin9898/news-image-20261122#2 | CLOSED | `maint/news-image-20261122-058` |
| shin9898/workbench#612 | CLOSED | `docs/best-card-game-20261218-setup-149` |
| shin9898/workbench#613 | CLOSED | `docs/sofa-fluff-denial-20261218-setup-152` |
| shin9898/workbench#614 | CLOSED | `docs/crack-128-factorer-setup-155` |
| shin9898/workbench#615 | CLOSED | `docs/nested-json-flattener-setup-158` |
| shin9898/workbench#619 | CLOSED | `docs/json-cleanup-sprint-setup-171` |
| shin9898/workbench#622 | CLOSED | `docs/divisor-sum-sprint-setup-173` |
| shin9898/sofa-fluff-denial-20261218#1 | CLOSED | `maint/sofa-fluff-denial-20261218-build-153` |
| shin9898/sofa-fluff-denial-20261218#2 | CLOSED | `maint/sofa-fluff-denial-20261218-submit-154` |
| shin9898/sofa-fluff-denial-20261218#3 | CLOSED | `maint/sofa-fluff-denial-20261218-submit-161` |
| shin9898/sofa-fluff-denial-20261218#4 | CLOSED | `maint/sofa-factorer-submit-standby-169` |
| shin9898/crack-128-factorer#1 | CLOSED | `maint/crack-128-factorer-build-156` |
| shin9898/crack-128-factorer#2 | CLOSED | `maint/crack-128-factorer-submit-157` |
| shin9898/crack-128-factorer#3 | CLOSED | `maint/crack-128-factorer-submit-165` |
| shin9898/nested-json-flattener#1 | CLOSED | `maint/nested-json-flattener-build-159` |
| shin9898/nested-json-flattener#2 | CLOSED | `maint/nested-json-flattener-rewrite-167` |
| shin9898/nested-json-flattener#3 | CLOSED | `maint/nested-json-flattener-submit-170` |
| shin9898/json-cleanup-sprint#1 | CLOSED | `maint/json-cleanup-sprint-build-172` |
| shin9898/json-cleanup-sprint#2 | CLOSED | `maint/json-cleanup-sprint-submit-175` |
| shin9898/divisor-sum-sprint#1 | CLOSED | `maint/divisor-sum-sprint-build-174` |
| shin9898/divisor-sum-sprint#2 | CLOSED | `maint/divisor-sum-sprint-submit-176` |

22/22 件が CLOSED。

## open PR 総数の変化（`gh search prs --owner shin9898 --state open`）

| 時点 | open PR 数 |
|---|---|
| 実行前 | 50 |
| 実行後 | 28 |

- 差分は 22 件で、減ったのは上の対象22件のみ。実行前後の間に増えた PR は 0 件
- 実行前の 50 件は仕分け時点の 42 件に、その後に作られた 8 件が加わった数。8 件を差し引くと 42 → 20 で、受け入れ基準と一致する
- 仕分けの正本を参照できなかったため、新規 8 件がどれかは個別に特定していない（総数で照合）

実行後に残っている open PR（対象外、未変更）:

ai-cockpit#112, ai-cockpit#115, ai-cockpit#128, bulk-iban-validator#1, bulk-iban-validator#2, bulk-iban-validator#3, bulk-iban-validator#4, log-timing-extractor#1, maze-shortest-path#1, maze-shortest-path#2, maze-shortest-path#3, maze-shortest-path#4, run-length-encoder#1, tiny-chess-4k#1, tiny-chess-4k#2, tiny-chess-4k#3, tiny-chess-4k#4, tiny-chess-4k#5, tiny-chess-4k#6, tiny-chess-4k#7, tiny-chess-4k#8, workbench#604, workbench#605, workbench#606, workbench#630, workbench#631, workbench#641, workbench#642
