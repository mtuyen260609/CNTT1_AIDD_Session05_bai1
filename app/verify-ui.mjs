import fs from 'node:fs/promises';
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const targets = await (await fetch('http://127.0.0.1:9223/json/list')).json();
const target = targets.find(item => item.type === 'page');
if (!target) throw new Error('No page target found');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let nextId = 0;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++nextId;
  pending.set(id, {resolve, reject});
  ws.send(JSON.stringify({id, method, params}));
});
ws.onmessage = async (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const slot = pending.get(message.id); pending.delete(message.id);
    message.error ? slot.reject(new Error(message.error.message)) : slot.resolve(message.result);
  }
  if (message.method === 'Fetch.requestPaused') {
    await send('Fetch.fulfillRequest', {requestId: message.params.requestId, responseCode: 200, responseHeaders: [{name:'content-type',value:'application/json'}], body: Buffer.from('{"ok":true}').toString('base64')});
  }
};
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
};
await send('Page.enable');
await send('Runtime.enable');
await send('Page.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
await send('Page.navigate', {url:'http://localhost:5190'});
await sleep(1200);
await evaluate(`document.querySelectorAll('.app-nav button')[2].click(); window.confirm=()=>{window.__nativeConfirmCalled=true;return true}; window.__nativeConfirmCalled=false`);
for(let i=0;i<30 && (await evaluate(`document.querySelectorAll('.booking-card').length`)) !== 2;i++) await sleep(150);
const initial = await evaluate(`({heading:document.querySelector('h1')?.innerText, cards:[...document.querySelectorAll('.booking-card')].map(c=>c.innerText), dateTime:document.querySelector('.booking-time')?.innerText, primaryColor:getComputedStyle(document.querySelector('.booking-card .btn-primary')).backgroundColor, radius:getComputedStyle(document.querySelector('.booking-card .btn-primary')).borderRadius})`);
if (initial.cards.length !== 2) throw new Error('Expected 2 initial bookings: '+JSON.stringify(initial));
await fs.mkdir('evidence',{recursive:true});
const shot = async (name) => { const result = await send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false}); await fs.writeFile('evidence/'+name+'.png',Buffer.from(result.data,'base64')); };
await shot('01-my-bookings-after-fix');
await evaluate(`document.querySelector('.booking-card button').click()`);
await sleep(100);
const confirmation = await evaluate(`({text:document.querySelector('.booking-cancel-confirm')?.innerText, button:document.querySelector('.booking-cancel-confirm .btn-primary')?.innerText, nativeConfirm:window.__nativeConfirmCalled})`);
if(!confirmation.text || !confirmation.button.includes('Chắc chắn hủy')) throw new Error('Inline confirmation not shown: '+JSON.stringify(confirmation));
await shot('02-cancel-confirmation-after-fix');
await evaluate(`document.querySelector('.booking-cancel-confirm .btn-secondary').click(); document.querySelector('.booking-card button').click()`);
await evaluate(`document.querySelector('.booking-cancel-confirm .btn-primary').click()`);
await sleep(300);
const afterFirstCancel = await evaluate(`({count:document.querySelectorAll('.booking-card').length, empty:!!document.querySelector('.empty-state'), nativeConfirm:window.__nativeConfirmCalled})`);
if(afterFirstCancel.count !== 1 || afterFirstCancel.nativeConfirm) throw new Error('Cancel flow failed or used native confirmation: '+JSON.stringify(afterFirstCancel));
await send('Fetch.enable',{patterns:[{urlPattern:'*://localhost:5191/api/bookings/*/cancel',requestStage:'Request'}]});
await evaluate(`document.querySelector('.booking-card button').click(); document.querySelector('.booking-cancel-confirm .btn-primary').click()`);
await sleep(400);
const empty = await evaluate(`({count:document.querySelectorAll('.booking-card').length, text:document.querySelector('.empty-state')?.innerText, action:document.querySelector('.empty-state button')?.innerText})`);
if(empty.count !== 0 || !empty.text?.includes('Bạn chưa có lịch') || empty.action !== 'Đặt phòng') throw new Error('Empty state did not meet decision: '+JSON.stringify(empty));
await shot('03-empty-state-after-fix');
await evaluate(`document.querySelector('.empty-state button').click()`);
await sleep(150);
const actionResult = await evaluate(`({heading:document.querySelector('h1')?.innerText, bookingForm:!!document.querySelector('form')})`);
ws.close();
console.log(JSON.stringify({initial,confirmation,afterFirstCancel,empty,actionResult,screenshots:['evidence/01-my-bookings-after-fix.png','evidence/02-cancel-confirmation-after-fix.png','evidence/03-empty-state-after-fix.png']},null,2));
