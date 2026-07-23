# 三島・沼津の住まいのノート

三島・沼津エリアで「家を買う・建てる・住み替える」人のための、記事主体のオウンドメディア（静的サイト）です。
デザインは[三島市移住ポータル](https://www.city.mishima.shizuoka.jp/site/iju/)の世界観に寄せています。

## 技術構成
- ビルドツールなしの **静的 HTML / CSS / JS**
- Vercel へ `framework: null` で静的配信（`vercel.json`）
- 記事などのコンテンツは `assets/js/data.js` に集約し、`assets/js/pages.js` がクエリ文字列に応じて動的描画

## ローカルでの確認
```bash
python3 -m http.server 8000
# → http://localhost:8000/
```

## ディレクトリ
```
.
├── index.html          # トップ
├── articles.html       # 記事一覧（?category= / ?area= / ?tag= / ?q= / ?page=）
├── article.html        # 記事詳細（?id=）
├── about.html          # 運営会社
├── contact.html        # お問い合わせ・無料相談
├── privacy.html        # プライバシーポリシー
├── sitemap.html        # HTMLサイトマップ
├── robots.txt / sitemap.xml / llms.txt
├── vercel.json
└── assets/
    ├── css/style.css   # デザインシステム
    ├── js/data.js      # コンテンツデータ
    ├── js/pages.js     # レンダリング・UI・SEO
    └── img/            # favicon.svg / ogp.png
```

## 記事を追加する
`assets/js/data.js` の `ARTICLES` 配列にオブジェクトを追加します。
```js
{
  id: "unique-slug",        // URLに使用（article.html?id=unique-slug）
  title: "記事タイトル",
  date: "2026-08-01",       // 新しい順で並ぶ
  category: "buy",          // CATEGORIES のキー
  area: "mishima",          // AREAS のキー
  tags: ["住宅ローン"],
  image: "hero",            // プレースホルダーの絵柄キー（KIND_ICON）
  excerpt: "一覧・OGP用の要約",
  pickup: true,             // トップのピックアップに出す場合
  body: "<p>...HTML本文...</p>",
  faq: [{ q: "質問", a: "回答" }]
}
```
記事を追加したら `sitemap.xml` と `llms.txt` の一覧も更新してください。

## 注意
サンプル値・仮ドメイン・差し替え項目は `NOTES.md` を参照。
