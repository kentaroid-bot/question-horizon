
const $=s=>document.querySelector(s),src=$('#src'),original=src.value,btn=$('#copy'),msg=$('#msg'),initial=msg.textContent
function update(){
 const r=$('input:checked')
 src.value=original+'\n選択済みコース　'+r.value+'　'+r.parentNode.childNodes[1].textContent+'。このコースの第1問から開始してください。'
 btn.textContent=r.parentNode.childNodes[1].textContent+'のプロンプトをコピー';msg.textContent=initial
}
$('#choices').onchange=update;update()
btn.onclick=async()=>{const value=src.value;try{await navigator.clipboard.writeText(value);msg.textContent='コピーしました。新しいチャットに貼って送信！'}catch{
 $('#more').open=true;src.focus();src.select();src.setSelectionRange(0,src.value.length)
 let ok=false;try{ok=document.execCommand('copy')}catch{}
 msg.textContent=ok?'コピーしました。新しいチャットに貼って送信！':'下の本文を長押しし、すべてを選択してコピーしてください。'
}}
