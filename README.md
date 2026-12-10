# MARINE ROAD GARAGE サイト — 保守・移行メモ

## 構成
```
site/
├─ index.html      … ページ本体（セクションごとにコメントあり）
├─ css/style.css   … デザイン（色は :root の変数で一元管理）
├─ js/script.js    … ヘッダーの背景切替
└─ images/         … 写真（完成イメージ）
    ├─ exterior.jpg    建物外観
    ├─ garage.jpg      バイクガレージ
    ├─ lounge.jpg      コミュニティラウンジ
    ├─ surf-shop.jpg   SPLASHサーフショップ
    ├─ biker-lounge.jpg バイカー会員専用休憩ラウンジ
    └─ line-qr.png     LINE公式アカウント QRコード
```

## よくある修正
- 文言・料金の変更：index.html の該当セクションを直接編集
- 色の変更：css/style.css の :root 変数（--bg / --ink / --gold など）
- 写真の差し替え：images/ の同名ファイルを置き換える

## 公開・移行
- 現在：GitHub Pages で無料公開（依頼者確認・修正用）
- 依頼者OK後：有料ドメイン・サーバーへ移行。site/ の中身をそのままアップロードすれば移行完了
- ドメイン・サーバーは依頼者名義での契約を推奨

## 元資料
- パンフレットPDFと抽出テキストは ../source/ に保管
- 仕様書は ../仕様書.md
