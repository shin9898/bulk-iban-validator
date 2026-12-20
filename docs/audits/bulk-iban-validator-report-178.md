# bulk-iban-validator 構築レポート（チケット178）

- slug: u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9
- ブランチ: maint/bulk-iban-validator-build-178
- 状態: **完了**（構築・自作ケース検証まで。bundle 作成・kit check・submit は後続の提出チケットの担当）
- 構築コミット SHA: `900c1e32704d7a175b042001276467c1fb65e95a`（提出物 main.ts / iban.mjs / LICENSE / README.md の最終状態）。この後のコミットはこのレポートの更新だけで、提出物は変えていない。提出チケットはwatcherがpushしたブランチ先端を参照してよい。

## 段階記録

### 0. 前提確認
- setup177: `~/claude-queue/results/177.result.md` が status: done / pushed: yes。clone 先 `~/claude-queue/artifacts/bulk-iban-validator`（HEAD `3f17197`）。
- `/usr/local/bin/gh auth status`: `Logged in to github.com account shin9898 (keyring)`、Active account: true。
- `node --version`: v22.18.0（22.18 以上を満たす）。
- bundle 素材 `~/claude-queue/assets/makefun/prompt-free0.txt` と `redact.txt` の存在を確認（中身は開いていない）。

### 1. 資格情報
- `~/claude-queue/.makefun/credentials`: `test -e` で存在のみ確認 → exists。中身は開いていない。

### 2. requirements
- `GET https://make.fun/api/competitions/<slug>/requirements` → HTTP 200
- competition.status: `open`、harness: `program/v1`
- entry_fee: `null`（参加費 $0、統括確認と一致）
- deadlines.entries_close: `2026-12-21T04:00:00.000Z`（= 2026-12-21 13:00 JST、締切前）
- escrow.hashes.rules_sha256: `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5`
- Deliverables（repo_file）: `LICENSE`（必須、OSI 承認ライセンス）、`main.ts`（必須、リポジトリ直下、`node main.ts`）、`.makefun/owner.json`（任意: リポジトリ owner が make.fun アカウントの GitHub login と異なる場合のみ）
- checks: `repo_readme`（README に3つのライブバッジと make.fun へのリンクが必須）、`repo_about`（GitHub About に make.fun の website と topic `makefun`。177 で設定済み）

### 3. kit 再取得と bundle_sha256 照合
- `GET https://make.fun/c/<slug>/kit` → HTTP 200、application/gzip（kit.tgz の sha256: `5e91a75890b2232324bf736e2609333b6293412242ae48295ffa3fef14f75e82`）
- 展開先: `~/claude-queue/artifacts/bulk-iban-validator-178/kit/`

| 取得元 | bundle_sha256 |
|---|---|
| kit 側 `kit.json` | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側 `GET /api/competitions/<slug>/kit` | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |
| サイト側 requirements `escrow.hashes.rules_sha256` | `a32491a35518858b09b4a38a372db3a283e0cff3af3af25f6d075d474f465fa5` |

→ **3者一致**。受付中・締切前・entry_fee null のため続行した。

### 4. ブリーフと kit の食い違い（kit を正とした）
| 項目 | 公開ブリーフ | kit（competition.yaml rules） | 採用 |
|---|---|---|---|
| エントリポイント | `main.mjs` | **`main.ts`** を `node main.ts` で実行。main.mjs を残すなら `import './main.mjs';` の1行 main.ts でよい | kit: `main.ts`（1行 import）＋本体 `iban.mjs` |
| 入出力 | /input/<id>.in → /output/<id>.out（サンプル確認は stdin） | 採点は /input/<id>.in → /output/<id>.out、stdin は閉じている | kit どおりファイル入出力 |
| 空行・空白のみの行 | 記載なし | 1行ごとに1回答、空行も `XX INVALID` | kit どおり |
| 比較 | Exact output | 行単位比較（末尾の空白・CR・最後の LF は不問） | 余計な空白なしで出力 |

kit の starter（雛形コード）は同梱されていない（`program/scorer/` は採点側のコード）。

### 5. 実装
- `main.ts`: `import './iban.mjs';` の1行（SPDX 行つき）。
- `iban.mjs`: 入力を Buffer で読み、バイト単位で1パス走査。スペース除去と a-z の大文字化をその場で行い、5文字目以降の mod-97 剰余を流しながら積算（剰余が 2^24 以上のときだけ `%` を取る）。先頭4文字はローカル変数に持ち、行末で末尾に回す。回答は事前確保した出力 Buffer に直接書く。BigInt・正規表現・文字列生成は使わない。
- 非 ASCII バイト（≥0x80）は数字でも A-Z でもないので、その行は無効になる。kit は「A-Z 以外の文字の大文字化は A-Z にならない」と保証しているので、a-z だけの大文字化で `toUpperCase` と同じ答えになる。
- `LICENSE`: MIT（1行目 `SPDX-License-Identifier: MIT`）。
- `README.md`: requirements の `how_to_submit.readme_template` に従い、3つのライブバッジ（owner/repo = shin9898/bulk-iban-validator）、bounty ページへのリンク、make.fun へのリンクを入れた。referral code は make.fun API キーが要るため入れていない（任意項目）。

#### エントリポイントの書き方（R11 / 167 の教訓）
内容をツール結果に表示せず、Write/Edit で段階的に書いた。
1. Write: `main.ts` にヘッダ・パス解決・入力読み込みとプレースホルダ
2. Edit: 走査ループ（スペース除去・大文字化・mod-97 積算）
3. Edit: 行ごとの判定と回答の書き出し
4. 計測の結果を受けて `git mv main.ts iban.mjs` → Edit 3回（import を `process.getBuiltinModule` に、型注釈の削除、走査を関数に包む）→ Write で新しい1行の `main.ts`

#### 性能判断（計測、20回連続実行の user+sys 平均、p1-practice 95,189 行、ローカル Mac）
| 構成 | ms/run |
|---|---|
| null entry（空の .ts） | 54〜57 |
| 本体を main.ts に直接（ESM import、トップレベルループ） | 123.5 |
| 同上を CommonJS 風（getBuiltinModule）にした .ts | 86.5 |
| **1行 main.ts → iban.mjs（関数化＋getBuiltinModule）※採用** | 75〜76 |
| 同構成で入力 9 倍（約 86 万行） | 171.5 |

- .ts ファイルに置いたコードは型除去ローダーを通るため遅かった。本体を .mjs に分け、kit が明示する `import './x.mjs'` 形式にした。
- 走査を関数に入れ、カウンタをモジュールスコープの束縛ではなくローカル変数にした。
- null 比の純コストは約 20ms/run。隠しテスト（1件 9.5万〜11万行）の制限 1.9 秒には十分余裕がある。

### 6. 動作確認（実行記録）
作業ディレクトリ: `~/claude-queue/artifacts/bulk-iban-validator-178/test/`（リポジトリ外）。`node main.ts <in> <out>` で実行した。

| ケース | 入力 | 結果 |
|---|---|---|
| kit 公開例 ex1-brief（ブリーフのサンプル） | `GB82 WEST 1234 5698 7654 32` / `DE89 3704 0044 0532 0130 01` / `12345` | `GB VALID` / `DE INVALID` / `XX INVALID`、参照出力とバイト一致 |
| kit 公開例 ex2-edges | 32 行（小文字・余分な空白・15/20/34 文字・14/35 文字・検査数字 00/01/99・XX 始まり・非 ASCII・記号など） | 参照出力とバイト一致 |
| kit 公開例 p1-practice | 95,189 行 | 参照出力とバイト一致 |
| 空行のみ | `\n\n   \n\n`（空行・空白だけの行） | `XX INVALID` ×4 |
| 長さ不足 | `GB82WEST12345`(13) / `GB82 WEST 1234`(12) / `G` / `GB` / `DE89` / `AB12345678901`(13) | `GB INVALID` / `GB INVALID` / `XX INVALID` / `GB INVALID` / `DE INVALID` / `AB INVALID` |
| 最終行に LF なし | ブリーフのサンプル3行（末尾 LF なし） | `GB VALID` / `DE INVALID` / `XX INVALID` |
| 0 バイト入力 | 空ファイル | 0 バイト出力 |
| ランダム比較 ×3 | 各 20 万行（正しい検査数字の IBAN を 1 文字変異・4文字区切り・小文字化・前後空白、ランダムな記号・非 ASCII 文字を含むジャンク） | ブリーフの正規表現と BigInt で素直に書いた参照実装と3回とも全行一致（VALID は各回約 5 万行） |

- 参照実装は p1-practice で kit の参照出力とも一致することを確認した。
- 引数なしの採点時レイアウト（`/input` の唯一の `.in` を読み `/output/<id>.out` に書く）はローカルに `/input` を作れないため未実行。実地確認は提出チケットの kit check で行う。

### 7. 担当外（後続の提出チケットの担当）
- bundle 作成（`node cli/makefun.mjs bundle`、prompt-free0.txt / redact.txt を使う）、kit check、署名つき submit は行っていない。
- `.makefun/owner.json` の要否（shin9898 が make.fun アカウントの GitHub login と一致するか）は未確認。submit 前に確認が要る。
- README の referral code は未記入（任意）。

## ブランチの差分（main...HEAD、レポート最終化前の時点）
```
 LICENSE                                       |  23 ++++++
 README.md                                     |  40 +++++++++-
 docs/audits/bulk-iban-validator-report-178.md |  10 +++
 iban.mjs                                      | 103 ++++++++++++++++++++++++++
 main.ts                                       |   3 +
```
ファイル一覧（HEAD）: `LICENSE`, `README.md`, `docs/audits/bulk-iban-validator-report-178.md`, `iban.mjs`, `main.ts`（リポジトリ約 4 KB、上限 1 MiB）

## 資格情報の扱い
make.fun の credentials と gh トークンは存在確認だけで、値は読んでいない・出力していない・コピーしていない。
