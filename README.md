# 問いの視野観測 ｜ Question Horizon

[![いつものAIと、放課後を。](public/card.png)](https://question-horizon.pages.dev/)

**[コースを選ぶ](https://question-horizon.pages.dev/)**　・　[配布セットをダウンロード（ZIP）](https://question-horizon.pages.dev/question-horizon-v4.zip)

最近、少し気になったけど通り過ぎたことはありませんか。いつもの対話AIと一緒に「もし、そこをちょっと変えたら？」と想像して遊ぶためのプロンプトです。

## 遊び方

1. コースを選び、プロンプトをコピーします。
2. 好きな対話AIで新しいチャットを開き、貼り付けて送信します。
3. 思い浮かんだことを一言。「パス」で次の問いへ、「ここまで」で発見メモを受け取れます。

| コース | 問数 | 時間の目安 |
| --- | ---: | --- |
| ちょっと寄り道 | 5問 | 3〜5分 |
| 放課後 | 10問 | 10〜15分 |
| 夏休み | 20問 | 20〜30分 |
| 無制限 | 自由 | 好きなだけ |

時間と進み方は、答えの長さや利用するAIによって変わります。思いついた案がゼロの日も歓迎です。

## 遊んだあとで

始める前に「今やってみたいこと」を一行書き留めて、終わったあとに見比べてみてください。新しく浮かんだことはある？　明日もやってみたい？　AIに合わせて答えたところはあった？　感想を誰かに伝えるときは、話したい部分だけで十分です。

## もっと知りたくなったら、どこでもアカデミーへ

**0時間目**　どんな学校がほしいか、まだわからないときは、[5問の「ちょっと寄り道」](https://question-horizon.pages.dev/#zero)から。「今日の発見メモ」で気になったことがあれば、同じチャットでこう頼めます。

> 今、一緒に考えたことをもっと知りたい。これを学べる学校を作って！

**放課後**　授業の途中で別の疑問が浮かんだら、[放課後の10問](https://question-horizon.pages.dev/#after-school)へ。最初の返事でその疑問を話してみましょう。元の授業に戻ったら、次に試したい一言だけを先生に伝えられます。

どちらも時間を選び直せます。今日は想像だけで終わっても大丈夫です。

[ぼくの学校をつくる](https://kentaroid-bot.github.io/Dokodemo-Academy/workshop/)　・　[開校メモ](https://kentaroid-bot.github.io/Dokodemo-Academy/workshop/start.html)　・　[学校づくりのガイド](https://github.com/kentaroid-bot/Dokodemo-Academy/blob/main/GUIDE.md)

## 配布版 4.1 と仕組み

[配布セット](public/question-horizon-v4.zip)には、ブラウザで開ける単体のHTML、プロンプト全文、遊び方、MITライセンスの全文が入っています。HTMLが開けないときはテキスト版を使えます。

このページはプロンプトを端末内で用意します。チャット機能は含まれません。AIに送信する内容は利用先のサービスに渡るので、個人情報や秘密は伏せてください。

## 手元で動かす

リポジトリ直下で次を実行し、[ローカル版](http://127.0.0.1:8000/) を開きます。ビルドやAPIキーは不要です。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

[ページとプロンプト本文](public/index.html)と[コース選択・コピー処理](public/copy.js)が主なソースです。

## ライセンス

[MIT License](LICENSE) © 2026 kentaroid-bot
