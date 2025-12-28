# P-SiZK's Library

C++23 を対象とした競技プログラミング用ライブラリと、そのドキュメントビューアです。

## How to Start Development

```bash
cd cp-library
uv run competitive-verifier oj-resolve \
    --config .competitive-verifier/config.toml \
    > competitive-verifier-result/verify_files.json
uv run competitive-verifier verify \
    --verify-json competitive-verifier-result/verify_files.json \
    -o competitive-verifier-result/result.json
uv run python scripts/generate_data.py

cd ../library-viewer
bun install
bun run dev
```

## Directory Structure

- [cp-library/](./cp-library/): 競技プログラミング用のライブラリ本体
- [library-viewer/](./library-viewer/): ライブラリのビューア
