# bulk-iban-validator 署名つき提出（183）

- slug: `u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`
- 報酬 $2.00、締切 2026-12-21 13:00 JST（`deadlines.entries_close` = `2026-12-21T04:00:00.000Z`）、entry_fee null
- 作業 worktree: `/Users/apple/claude-queue/worktrees/183`、ブランチ `maint/bulk-iban-validator-submit-183`
- 作業ファイル（リポジトリ外・mode 700）: `/Users/apple/claude-queue/artifacts/bulk-iban-validator-183/`

## 結論: 判定不能のため submit 0 回（キー更新待ち扱い）

キー有効性ゲートの結果は **判定不能**。指示書の冒頭条件に従い、submit は実行していない（submit 0 回、submission id なし）。再試行・register・対話的 login もしていない。この版への提出枠は未使用のまま残っている。

ただし判定不能の原因はキーではなく実行環境にある。本バウンティ向けに再取得した kit の CLI は、ローカルの失効チェックを通過した後、make.fun への通信で止まった。このセッションの sandbox は通信を proxy（`127.0.0.1:<port>`）経由に制限している。一方、マシンにある Node は v22.18.0 だけで、この版は環境変数の proxy を使えない。CLI 自身のエラー文が「Node 22.21.0 / 24.0.0 以上に上げて `NODE_USE_ENV_PROXY=1` で実行」と求めている（§2）。

指示書はゲートが失効・判定不能のとき「キー更新待ち」と記録するよう定めているので、その規則どおり submit を止めた。ただし、本人がキーをもう一度更新しても解決しない可能性が高い。必要なのは実行環境の手当て（§5）である。

bundle 作成・kit check・CRLF 入力の確認・`.makefun/owner.json` の確認は、ゲートで止めたので実行していない。キーを使わない読み取り専用の記録（提出対象の先端 SHA、bundle_sha256 の照合）だけは参考として残した（§3・§4）。

| 段階 | 結果 |
|---|---|
| 0. gh auth / 資格情報の存在確認 | OK（`shin9898`、credentials あり） |
| 1. キー有効性ゲート | **判定不能**（CLI が make.fun に届かない。原因は Node v22.18.0 と sandbox proxy） |
| 2. 提出対象コミット（参考） | `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（origin に存在） |
| 3. requirements / kit 照合（参考） | open・entry_fee null・bundle_sha256 3 者一致 |
| 4. bundle / kit check / CRLF / owner.json | 未実行（ゲート停止） |
| 5. submit | **0 回** |

## 1. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la ~/claude-queue/.makefun/` で存在・mode・サイズ・更新時刻だけを確認した。中身は開いていない。

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

credentials は 181 時点（458 bytes、Nov 29 21:31）から変わっている。本人の「2026-12-21 09:02 JST に更新完了」という連絡と時刻が一致する。

## 2. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-21T00:04:37Z（2026-12-21 09:04 JST）
- 判定方法: kit CLI の読み取り専用コマンド `status --competition <slug>`（自分の quota・提出一覧の取得。書き込みも署名もしない）。181 と同じく `HOME=/Users/apple/claude-queue` を付け、CLI に `~/claude-queue/.makefun/credentials` を読ませた。キーの値は扱っていない
- CLI: 本チケットで再取得した本バウンティ向け kit の `cli/makefun.mjs`（sha256 `ec599a6ca773749d61c36ac01463bf0d76cb101f375d273c54d2aff3dc565c8b`）。181 の DEBT のとおり、別バウンティ向け kit の CLI は使っていない
- コマンド（kit ディレクトリから）: `HOME=/Users/apple/claude-queue node cli/makefun.mjs status --competition u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`
- 結果: **判定不能**（rc=1）
- 出力（node の ExperimentalWarning を除く全文。キーの値は含まれていない）:

> makefun status: cannot reach https://make.fun/api/competitions/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/quota: fetch failed (getaddrinfo ENOTFOUND make.fun); the environment names a proxy (127.0.0.1:61469), which Node v22.18.0 does not take: upgrade to Node 22.21.0 or 24.0.0 or newer, then run with NODE_USE_ENV_PROXY=1

181 の同じコマンドは通信の前に「expired at 2026-12-17T06:03:46.818Z」で止まっていた。今回はその失効メッセージが出ずに通信段階まで進んだので、保存済みキーの期限は少なくともローカルの記録上は切れていない。ただしサーバー側でキーが有効かは確かめられていない。このため、判定は「有効」ではなく「判定不能」とした。

`which -a node` で見つかる Node は `/usr/local/bin/node`（v22.18.0）だけだった。Node を入れ替えたり、proxy agent を差し込んだりして通信を通すのは、指示書の「別経路で回避しない」「sandbox 設定の変更をしない」に当たるため、どれもしていない。

## 3. 提出対象（受け入れ基準 1、参考記録）

- ブランチ: `maint/bulk-iban-validator-build-178`
- `git ls-remote origin refs/heads/maint/bulk-iban-validator-build-178` → `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（origin に存在。2026-12-21 09:05 JST 確認）
- 先端: `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（docs: finalize build report for ticket 178）
- 親: `900c1e32704d7a175b042001276467c1fb65e95a`（perf: move validator into iban.mjs behind a one-line main.ts）= 178 結果ファイルの構築コミット `900c1e3…`
- 181 の記録から先端は動いていない。submit 時は先端 `c50e060…` で bundle と kit check をやり直すこと（指示書どおり）

## 4. requirements と kit（受け入れ基準 3、参考記録）

- 取得時刻: 2026-12-21T00:04:25Z
- `GET https://make.fun/api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-21T04:00:00.000Z`（13:00 JST）。確認時点で締切前
  - トップレベルの `bundle_sha256` は無い。165 と同じく `escrow.hashes.rules_sha256` を照合に使った
- `GET https://make.fun/api/competitions/<slug>/kit` → HTTP 200
- `GET https://make.fun/c/<slug>/kit` → HTTP 200、application/gzip、10,858,998 bytes（kit.tgz の sha256 `5483d3e790fc57259d7ca53a9601bee8b3a38adeb4a6223cf66ff668c08cf74a`）

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |

**3 者一致**。178 の記録（a32491a3…5fa5）とも同じ。

curl は sandbox の proxy を通るので届いた。届かないのは Node の `fetch` だけである。

## 5. 実行しなかった段階と次の手

| 段階 | 状態 | 理由 |
|---|---|---|
| bundle 作成（R11 レシピ）・kit check・CRLF 入力確認（基準 4） | 未実行 | ゲート判定不能で停止 |
| `.makefun/owner.json` の要否確認・repo_owner 確認 | 未実行 | 同上 |
| 署名つき submit（基準 5） | **0 回** | 同上。判定不能のときの submit は禁止事項 |

再投入する場合の前提:

1. **実行環境の手当てが必要**。bundle・check・submit も同じ CLI が make.fun と通信するので、今の環境では status 以外も同じエラーで止まる見込み。次のどちらかが要る（いずれも本人か統括の判断。このセッションでは変えていない）
   - Node を 22.21.0 以上（または 24.0.0 以上）にし、`NODE_USE_ENV_PROXY=1` を付けて実行する
   - sandbox の外で CLI を実行する
2. 最初に §2 と同じ `status --competition <slug>` を流し、キーが有効か確かめる
3. 締切は 2026-12-21 13:00 JST（04:00Z）。これを過ぎたら提出しない
4. 提出対象は §3 の先端 `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`。再投入時に origin で先端が変わっていないか確かめ直す
5. 178 の DEBT（CRLF 入力の扱い、`.makefun/owner.json` の要否）は未検証のまま引き継ぐ。178 レポートの「ブランチの差分」節の数値ずれ（10 行 / 実際 110 行）は記録上のずれで、提出には影響しない

## 6. 指示書との食い違い

- 指示書は「失効・判定不能なら『キー更新待ち』」と定めているが、今回の判定不能の原因はキーではなく Node のバージョンと sandbox proxy の組み合わせ。記録上は規則どおりキー更新待ちの扱いにしたが、本人がキーを更新しても解決しない。
- 165・181 で「キー失効」と出たのは、CLI が通信の前にローカルで期限切れを検出したため。通信段階まで進んだのは今回が初めてで、この環境の Node が make.fun に届かない問題は今回初めて表に出た。

## 7. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。本レポートに API キーや鍵の値は含まない。64 桁の hex は sha256、40 桁の hex はコミット SHA。
