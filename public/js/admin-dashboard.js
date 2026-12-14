/* Painel de upload de APK */
const form = document.getElementById('uploadForm');
const btnUpload = document.getElementById('btnUpload');
const uploadMsg = document.getElementById('uploadMsg');
const apkStatus = document.getElementById('apkStatus');
const apkActions = document.getElementById('apkActions');
const apkLink = document.getElementById('apkLink');

function showMsg(el, text, type){
  el.textContent = text;
  el.className = 'msg ' + (type === 'ok' ? 'ok' : 'err');
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 6000);
}

async function carregarStatus(){
  try{
    const res = await fetch('/admin/status', { cache: 'no-store' });
    if(!res.ok) throw new Error('Sem sessão');
    const data = await res.json();
    if(data && data.filename){
      apkStatus.className = 'status-loaded';
      apkStatus.innerHTML = `
        <div class="row"><b>Arquivo:</b> ${escapeHtml(data.originalName)}</div>
        <div class="row"><b>Versão:</b> ${data.version || '—'}</div>
        <div class="row"><b>Tamanho:</b> ${(data.size/1024/1024).toFixed(2)} MB</div>
        <div class="row"><b>Atualizado:</b> ${new Date(data.updatedAt).toLocaleString('pt-BR')}</div>
        <div class="row url">${data.url}</div>
      `;
      apkLink.href = data.url;
      apkActions.style.display = 'block';
    } else {
      apkStatus.textContent = 'Nenhum APK enviado ainda.';
    }
  }catch(e){
    apkStatus.textContent = 'Não foi possível carregar o status.';
  }
}

function escapeHtml(t){
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

document.getElementById('apkCopy').addEventListener('click', (e) => {
  e.preventDefault();
  navigator.clipboard.writeText(apkLink.href).then(() => {
    const old = document.getElementById('apkCopy').textContent;
    document.getElementById('apkCopy').textContent = 'Copiado!';
    setTimeout(() => { document.getElementById('apkCopy').textContent = old; }, 1500);
  });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  uploadMsg.style.display = 'none';
  btnUpload.disabled = true;
  btnUpload.textContent = 'Enviando…';

  const fd = new FormData(form);
  try{
    const res = await fetch('/admin/upload', { method: 'POST', body: fd });
    if(!res.ok){
      const txt = await res.text().catch(() => 'Erro ao enviar.');
      throw new Error(txt);
    }
    showMsg(uploadMsg, 'APK enviado com sucesso! O link do site foi atualizado.', 'ok');
    form.reset();
    carregarStatus();
  }catch(err){
    showMsg(uploadMsg, err.message || 'Falha no upload.', 'err');
  } finally {
    btnUpload.disabled = false;
    btnUpload.textContent = 'Enviar APK';
  }
});

carregarStatus();
setInterval(carregarStatus, 30000);
