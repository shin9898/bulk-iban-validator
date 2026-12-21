# bulk-iban-validator 署名つき提出（186）

- slug: `u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`
- 報酬 $2.00、締切 2026-12-21 13:00 JST（`deadlines.entries_close` = `2026-12-21T04:00:00.000Z`）、entry_fee null
- 作業 worktree: `/Users/apple/claude-queue/worktrees/186`、ブランチ `maint/bulk-iban-validator-submit-186`
- 作業ファイル（リポジトリ外・mode 700）: `/Users/apple/claude-queue/artifacts/bulk-iban-validator-186/`

## 結論: 署名つき提出 1 回・accepted・checks passed

submission id `01a29634-fffe-7319-91f2-694a8e528d7f`（HTTP 202 accepted、2026-12-21T01:26:25Z = 10:26 JST）。サイト側の validity check は全項目 pass（skip 2）。採点は dev phase のキュー待ちで、結果は未確定。submit は 1 回だけ実行し、再提出はしていない。

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: v24.22.1 を使用（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（`shin9898`、credentials あり） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. 提出対象コミット | `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（origin に存在） |
| 4. requirements / kit 照合 | open・entry_fee null・bundle_sha256 3 者一致 |
| 5. bundle（R11 レシピ） | 作成済み（sha256 `9348542b…4517`） |
| 6. kit check | 17 pass / 0 fail / 5 skip / 5 checked at submission |
| 7. submit | **1 回**・accepted・checked（全 check pass） |

## 1. 環境ゲート: 通信できる Node の用意

183 は sandbox 内の Node v22.18.0 が proxy を使えず止まった。今回は先に Mac 上の Node を探した（インストール・バージョン変更はしていない）。

探した場所: `which -a node`、`~/.nvm/versions/node/*`、`/opt/homebrew/{bin,opt/node*,Cellar/node*}`、`/usr/local/{opt/node*,Cellar/node*,n}`、`~/.volta`、`~/.fnm`、`~/.asdf`、`~/.local/share/mise`、および `/Applications` `/usr/local` `/opt/homebrew` `~/Library/Application Support` 配下の `node` 実行ファイル（深さ 7 まで）。

| パス | バージョン | 適格 |
|---|---|---|
| `/usr/local/bin/node`（`which -a node` の唯一の結果） | v22.18.0 | × |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | v24.22.1 | ○（**使用**） |
| `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node` | v24.22.1 | ○ |
| `~/Library/Application Support/Codex/artifact-sessions/runtime-generations/generation-pAh0QV/runtime-0/bin/node` | v24.22.3 | ○ |
| `/usr/local/Cellar/heroku/10.10.0/libexec/bin/node` | v20.19.1 | × |
| `~/Library/Application Support/com.raycast.macos/NodeJS/runtime/22.14.0/bin/node` | v22.14.0 | × |

nvm・Homebrew の node はなかった。適格な Node はアプリ同梱のものだけだった。Cursor 同梱の v24.22.1 を選んだ理由は、アプリ本体に固定で入っているためである（Codex のものはセッション単位の生成物のパスで、消える可能性がある）。以降の make.fun 通信はすべて `NODE_USE_ENV_PROXY=1 <Cursor の node> cli/makefun.mjs …` で、sandbox 内で実行した。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la` で存在・mode・サイズ・更新時刻だけを確認した。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |
| `~/claude-queue/.makefun/owner.json` | — | — | 存在しない |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-21T01:23:59Z（10:23 JST）
- 判定方法: 本バウンティ向けに再取得した kit の CLI（`cli/makefun.mjs` sha256 `cc30c1c6642ee35d8705fc948a298c8cb3cd5fc8559c06bf027f88f794cb72b1`）で、読み取り専用の `status --competition <slug>` を実行した。181 の DEBT に従い、別バウンティ向け kit の CLI は使っていない。`HOME=/Users/apple/claude-queue` を付けて CLI に保存済みの credentials を読ませた。キーの値は扱っていない
- 結果: **有効**（rc=0）。認証が必要な quota 情報が返った:
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`can submit now yes`
  - 「この版への提出はまだない」という前提とも一致した

## 4. 提出対象（受け入れ基準 1）

- ブランチ: `maint/bulk-iban-validator-build-178`
- `git ls-remote origin refs/heads/maint/bulk-iban-validator-build-178` → `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（origin に存在。10:24 JST と submit 直前 10:26 JST の 2 回確認し、同じ値）
- 先端: `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（docs: finalize build report for ticket 178）
- 親: `900c1e32704d7a175b042001276467c1fb65e95a`（178 結果ファイルの構築コミット `900c1e3…`）
- 先端はレポート最終化コミットなので、指示書どおり bundle と kit check は先端 `c50e060…` で実行した
- tree: `LICENSE`、`README.md`、`docs/audits/bulk-iban-validator-report-178.md`、`iban.mjs`、`main.ts`（`.makefun/owner.json` は含まない）

### repo_owner と `.makefun/owner.json` の要否

- 事前確認: 読み取り専用の `profile`（GET /api/me）を実行したが、応答に GitHub login の項目がなく、事前には確かめられなかった
- kit check: `repo_owner` は「at submission」（サイト側だけが判定する項目）で、fail ではなかった
- submit 後のサイト判定: `pass repo_owner: shin9898/bulk-iban-validator is owned by your GitHub login shin9898`
- 結論: make.fun アカウントの GitHub login が `shin9898` と一致するので、`.makefun/owner.json` は**不要**だった

## 5. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-21T01:23:40Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-21T04:00:00.000Z`。確認時点で締切前
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、10,860,432 bytes（kit.tgz sha256 `ba675f71d91cf8a4012d8ad73f8363bf1bb95fa47ba5db48af59828d87815784`）。183 の kit.tgz（10,858,998 bytes）から tgz は変わったが、bundle_sha256 は同じ

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |

**3 者一致**。178・183 の記録（a32491a3…5fa5）とも同じ。

## 6. bundle（受け入れ基準 4、正典 R11 レシピ）

構築セッションは discovery で見つからない（worktree 178 は削除済み）ため、`~/.claude/projects/-Users-apple-claude-queue-worktrees-178/` の 2 本を `--session` で指定した。`--parent-session` は付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo /Users/apple/claude-queue/worktrees/186 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-178/24d13fcf-4134-400a-bd7e-267e9b303d5a.jsonl \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-178/b7b918d5-c19c-445b-aa97-0d55622c6088.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/bulk-iban-validator-186/bundle.tar.gz   # 先に --dry-run（--no-warp-local なし）で確認
```

- dry-run（01:24Z）: rc=0、sessions 3 本・instruction files 55。warning は 1 件だけで、Warp の検索が 20 秒で終わらず除外されたというもの。構築に Warp は使っていないので、本番では `--no-warp-local` を付けた
- 本番（01:25:20Z）: rc=0、`wrote bundle.tar.gz (902889 bytes, sha256 9348542b0112b91b220ea654009461b9da884d3931b8d1118f2b85ee78e24517)`
- sessions 3 本: `--session` の 2 本（4 turns・40 turns、whole file）と、discovery で見つかった本セッション（`b6ec8d63…`、28 turns）
- 自動除去: email 11、home path 1697、username 720、credential 34、`--redact` の個人情報 20
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (55)、MCP none

## 7. kit check（受け入れ基準 4）

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit <kit> \
  --repo /Users/apple/claude-queue/worktrees/186 --commit c50e0602ae627c162f24cdbb7cef78db6ba1b74a \
  --transcripts ~/claude-queue/artifacts/bulk-iban-validator-186/bundle.tar.gz
```

実行時刻 2026-12-21T01:25:32Z、rc=0。最終行: `17 passed, 0 failed, 5 skipped, 5 checked at submission` / `ok: every check run here passes; the rest are the site's at submission`

| 結果 | 項目 | 要旨 |
|---|---|---|
| pass | competition_open | 開始 2026-12-17T10:59:15Z と締切の間 |
| pass | snapshot | 5 files, 16,833 bytes |
| pass | license_osi | MIT |
| pass | entrypoint | main.ts → node22 |
| skip | strategy_note | 求められていない |
| pass | repo_readme | badge 3 つと make.fun へのリンクあり |
| pass | entry_size | 16833 bytes ≤ 1 MiB |
| pass | entry_source | 5 files すべて source text |
| skip | committed_secret | `--dotenv` なし |
| pass | transcripts_present | 3 sessions |
| pass | transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 155 messages |
| pass | thinking_in_window | 205 timestamps が窓内 |
| skip | thinking_committed | check 時点では未署名（submit で署名） |
| pass | thinking_reproduces | 182/196 行（92.8%） |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 22 turns |
| pass | thinking_priced | 69 usage records |
| pass | thinking_revised | main.ts を 2 messages が書いた |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致 |
| pass | thinking_own_work | 182/196 行が agent 自身の記述 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で判定（§8 ですべて pass） |

### CRLF 入力の扱い（178 の DEBT）

- kit check は提出物のファイル・transcripts を検査するもので、入力データを流して採点する項目はない。このため、check の実行では入力側 CR の挙動を直接は確かめられなかった
- 代わりに kit の `RULES.txt` 7 行目で、入力の仕様を確かめた: 「The input is UTF-8 and every line ends with an LF, the last one too … there are no tabs, CRs or other spaces.」
- kit の `examples/`（input 3 本・reference）と `harness/` に CR を含むファイルはない（`grep -rlI $'\r'` で 0 件）
- 結論: テスト入力に CR は現れない仕様なので、入力側 CR で行が INVALID になる挙動は採点に影響しない。実装側で CRLF 入力を流す検証はしていない（コード変更は範囲外。別経路での確認もしていない）

## 8. 署名つき submit（受け入れ基準 5）

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9 \
  --repo-url https://github.com/shin9898/bulk-iban-validator \
  --commit c50e0602ae627c162f24cdbb7cef78db6ba1b74a \
  --bundle ~/claude-queue/artifacts/bulk-iban-validator-186/bundle.tar.gz --kit <kit> \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-21T01:26:16Z 開始 → 01:26:44Z 終了、rc=0、**1 回のみ**
- 出力（要旨。claim code は本人専用の値なので記載しない）:
  - `accepted (HTTP 202): submission 01a29634-fffe-7319-91f2-694a8e528d7f`
  - サイトが付けた名前: `Merry Eclipse BXD14`
  - `signed by wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, the entry's payout wallet`
  - receipt: `server_time 2026-12-21T01:26:25.136Z`、commit `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`
  - `checked: entry 01a29634-fffe-7319-91f2-694a8e528d7f passed its checks (stage checked)`
- 状態（01:26:49Z、読み取り専用の `status --submission` を 1 回実行）:
  - `checked, outcome not decided yet`（entry 1）。採点はキュー待ちで「do not resubmit」と表示された
  - サイト側 check: account_wallet、competition_open、quota、form、entry_signature、**repo_owner**（GitHub login shin9898）、repo_public、license_osi、repo_created_after_open（2026-12-20T02:43:02Z 作成）、commit_in_repo、duplicate_snapshot、sponsor_self_entry、entry_size、entry_source、committed_secret、security_audit、repo_readme、repo_about、transcripts_*、thinking_*（thinking_committed は bundle sha256 `9348542b…4517` が署名メッセージと一致）がすべて pass。skip は thinking_on_task と thinking_fresh の 2 件
  - repo_about の推奨: About の topics に `ai-agents`、`bounties` を足すとよい（pass 済み。推奨のみ）

| 項目 | 値 |
|---|---|
| submission id | `01a29634-fffe-7319-91f2-694a8e528d7f` |
| 提出時刻 | 2026-12-21T01:26:25.136Z（10:26 JST） |
| ステータス | checked（validity check 全 pass）、採点結果は未確定 |
| 結果の期限 | `result_due` 2027-01-12T08:00:00.000Z |

## 9. 178 から引き継いだ DEBT の扱い

1. 178 レポートの「ブランチの差分」節の数値ずれ（10 行と書かれているが実際は 110 行）は記録上のずれで、提出には影響しない。そのまま残した
2. CRLF 入力: §7 のとおり、RULES.txt の仕様で入力に CR は現れない
3. `.makefun/owner.json`: §4 のとおり不要（repo_owner は GitHub login で pass）

## 10. 指示書との食い違い・気づき

- 指示書は Node を「nvm・Homebrew 等」で探す想定だったが、実際にはそこにはなく、適格な Node はアプリ同梱（Cursor・ChatGPT・Codex）のものだけだった。インストールではなく既存の実行ファイルを使うので指示書の範囲内と判断し、Cursor 同梱のものを使った。キューの環境要件として「どの Node を使うか」を統括側で固定しておくとよい
- 署名した wallet（`BKDWMz…5nz8`）は、181・164 のエラー文に出ていた wallet（`6Rtms…Nnzc`）とは別だった。サイトは「account's entry wallets (2 in all)」の 1 つとして受け付けた（account_wallet pass）。`keypair.json` がどちらの wallet かは、ファイルを読まない方針なので submit の表示で初めて分かった
- 183 の DEBT（Node と proxy の非互換）は、`NODE_USE_ENV_PROXY=1` と v24 で解消することを確かめた

## 11. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI にはパス（`HOME` と `--keypair`）だけを渡した。本レポートに API キー・鍵・claim code の値は含めていない。64 桁の hex は sha256、40 桁の hex はコミット SHA、base58 の文字列は公開の wallet・escrow アドレス。`profile` の応答は GitHub 関連の項目名だけを表示し、値は残していない。
