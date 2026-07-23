# 変更履歴・運用メモ

## 概要
- サイト名：**三島・沼津の住まいのノート**（記事主体のオウンドメディア）
- テーマ：三島・沼津エリアの住まい（購入・注文住宅・中古リノベ・住宅ローン・エリアガイド・住み替え）
- デザイン方針：**三島市移住ポータル**（https://www.city.mishima.shizuoka.jp/site/iju/ ）の世界観に全面的に寄せる。
  - プライマリ＝ティール／シアン（`#10789f` `#28acc0` `#8bdeea` `#e8f8fb`）
  - アクセント＝ライム（`#acca24`）／ピンク（`#f283a5`）／オレンジ（`#f8b74d`）
  - 角丸カード（10px）、ピル型ボタン、波形ディバイダ、明るく親しみやすいトーン
  - ゴシック体（Hiragino Kaku Gothic / BIZ UDPGothic 系）、base `font-size:62.5%`（1rem=10px）
- 技術：ビルドツールなしの静的HTML/CSS/JS。Vercelに `framework:null` で静的配信。

## 構成
- `index.html` … トップ（ヒーロー／カテゴリナビ／ピックアップ／新着／数字／声／CTA）
- `articles.html` … 記事一覧（`?category=` `?area=` `?tag=` `?q=` `?page=` 対応・サイドバー・検索）
- `article.html` … 記事詳細（`?id=`・目次自動生成・FAQアコーディオン・関連記事・動的SEO/JSON-LD）
- `about.html` / `contact.html` / `privacy.html` / `sitemap.html`
- `assets/css/style.css` … デザインシステム
- `assets/js/data.js` … コンテンツ（カテゴリ・エリア・タグ・記事・声・統計）
- `assets/js/pages.js` … レンダリング・UI・SEO
- `robots.txt` / `sitemap.xml` / `llms.txt` / `vercel.json`

## 仮置き（本番公開前に要差し替え）
- **ドメイン**：`https://zero-ownd.vercel.app` を仮使用。静的タグ側（各HTMLの canonical / OGP、`robots.txt`、`sitemap.xml`、`llms.txt`）に記載。動的JS側（`pages.js`）は `location.origin` を使うため自動追従。→ 本番ドメイン確定後に静的タグを一括置換。
- **記事本文・タイトル・抜粋・日付**：サンプル（`data.js`）。
- **写真**：全画像はテーマ配色のSVGプレースホルダー（`pages.js` の `placeholder()` が生成）。本番では `assets/img/` に実写を置き、`articleImage()` を差し替える想定。
- **会社情報**（`about.html`）・**プライバシーポリシー**（`privacy.html`）：サンプル文面。
- **監修者**（記事下 author-box）：サンプル。
- **お問い合わせフォーム**（`contact.html`）：送信先未設定のデモ。自社フォーム／メール配信サービス等へ接続が必要。
- **OGP画像**：`assets/img/ogp.png`（1200×630, 自動生成）。ロゴ確定後に差し替え可。

## デザイン方針メモ
- ホバーアニメーション：**あり**。カードは `translateY` ＋ サムネ `scale(1.06)`、ボタン/チップは色・影の変化。
- ブレークポイント：980px（ナビ→ハンバーガー）、680px（SPレイアウト）、380px（極小調整）。

## JavaScript無効時の挙動
- 一覧・詳細・サイドバー・ホームの記事セクションはJSで描画するため、JS無効環境では表示されない（了承前提）。

## 変更履歴
- 2026-07-23: 初版。三島市移住ポータル準拠のデザインで記事主体オウンドメディアを新規構築。
