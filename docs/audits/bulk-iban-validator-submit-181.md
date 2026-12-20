# bulk-iban-validator 署名つき提出（181）

## 結論: キー更新待ち（submit 0 回）

make.fun API キーの有効性ゲートで「失効」と判定した。指示書の冒頭条件に従い、submit は実行していない（submit 0 回、submission id なし）。再試行・register・対話的 login もしていない。この版（slug `u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`）への提出枠は未使用のまま残っている。

kit の再取得、bundle 作成、kit check、CRLF 入力の確認、`.makefun/owner.json` の確認は、ゲートで止めたため実行していない（下の §5 に引き継ぐ）。

## 1. 資格情報の存在確認（値は読んでいない）

`ls -la ~/claude-queue/.makefun/` で存在・mode・サイズ・更新時刻だけを見た。中身は開いていない。

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 458 | Nov 29 21:31 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

credentials は 2026-11-29 から更新されていない。169 時点から変わっていない。

## 2. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-20T03:09:17Z（2026-12-20 12:09 JST）
- 判定方法: kit CLI の読み取り専用コマンド `status --competition <slug>`（自分の提出一覧の取得。書き込みも署名もしない）。169 と同じく `HOME=/Users/apple/claude-queue` を付け、`~/claude-queue/.makefun/credentials` を CLI に読ませた。キーの値は扱っていない
- CLI: `~/claude-queue/artifacts/crack-128-factorer-165/kit/u-bryanphan-crack-128-big-numbers-fastest-python-7c7273eb-kit/cli/makefun.mjs`（169 と同じ kit）
- コマンド: `HOME=/Users/apple/claude-queue node <CLI> status --competition u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9`
- 結果: **失効**（rc=2）
- 出力（node の ExperimentalWarning を除く全文。キーの値は含まれていない）:

> makefun status: the API key stored for https://make.fun (wallet 6RtmsjKh9DBk7KTeT21gc5xiVPXetKQwBZCAoEYoNnzc) expired at 2026-12-17T06:03:46.818Z: run register --keypair <file> again, or login if it came from a person's account
> (makefun status --help for usage)

期限 2026-12-17T06:03:46.818Z は 169 の記録と同じ。キーは更新されていない。

## 3. 提出対象（受け入れ基準 1、参考記録）

ゲートで止めたので提出はしていないが、次の submit チケット用に先端を記録した。

- ブランチ: `maint/bulk-iban-validator-build-178`
- origin の先端 SHA（`git ls-remote origin`、2026-12-20 12:09 JST）: `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`（docs: finalize build report for ticket 178）
- その親: `900c1e32704d7a175b042001276467c1fb65e95a`（perf: move validator into iban.mjs behind a one-line main.ts）= 178 結果ファイルの構築コミット `900c1e3…`
- 先端はレポート最終化コミット（178 の構築コミットの子）なので、submit 時は先端 `c50e060…` で bundle と kit check をやり直す必要がある（指示書どおり）
- `/usr/local/bin/gh auth status`: `Logged in to github.com account shin9898 (keyring)`、Active account: true

## 4. 実行しなかった段階

| 段階 | 状態 | 理由 |
|---|---|---|
| requirements 確認・kit 再取得・bundle_sha256 照合（基準 3） | 未実行 | キー失効でゲート停止 |
| bundle 作成（R11 レシピ）・kit check・CRLF 入力確認（基準 4） | 未実行 | 同上 |
| `.makefun/owner.json` の要否確認・repo_owner 確認 | 未実行 | 同上 |
| 署名つき submit（基準 5） | **0 回** | 同上。キー失効後の submit は禁止事項 |

## 5. キー更新後の引き継ぎ

1. 本人が make.fun キーを更新する（`~/claude-queue/.makefun/credentials` の更新日時が変わる）
2. 統括が submit チケットを再投入する。最初に §2 と同じ `status --competition <slug>` でキーが有効であることを確かめる
3. 締切は 2026-12-21 13:00 JST。これを過ぎたら提出しない
4. 提出対象は §3 の先端 `c50e0602ae627c162f24cdbb7cef78db6ba1b74a`。再投入時に origin で先端が変わっていないか確かめ直す
5. 178 の DEBT（CRLF 入力の扱い、`.makefun/owner.json` の要否）は未検証のまま引き継ぐ。178 レポートの「ブランチの差分」節の数値ずれ（10 行 / 実際 110 行）は記録上のずれで、提出には影響しない

## 6. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。出力に出たウォレットアドレスは公開鍵（公開情報）。本レポートに API キーや鍵の値は含まない。40 桁の hex はコミット SHA。
