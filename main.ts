// Neon Kart Grand Prix — entry point. The full single-file game lives in index.html.
document.documentElement.style.height = '100%';
document.body.style.cssText = 'margin:0;height:100%;overflow:hidden;background:#070816';
const frame = document.createElement('iframe');
frame.src = './index.html';
frame.title = 'Neon Kart Grand Prix';
frame.style.cssText = 'border:0;width:100vw;height:100vh;display:block';
document.body.replaceChildren(frame);
frame.focus();
