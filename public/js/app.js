/* JSL Carreiras - Script do site público */

const API_BASE = '';
let apkUrl = null;

const vagas = [
  {
    titulo: 'Motorista de Carreta (CNH E)',
    meta: ['CLT', 'Escala 5x2', 'Todo o Brasil'],
    salario: 'R$ 7.000,00',
    requisitos: [
      'CNH categoria E com curso de transporte de cargas',
      'Experiência comprovada com carreta',
      'Disponibilidade para viagens'
    ]
  },
  {
    titulo: 'Auxiliar de Operações Logísticas',
    meta: ['CLT', 'Turnos revezados', 'Todo o Brasil'],
    salario: 'R$ 9.000,00',
    requisitos: [
      'Ensino médio completo',
      'Noções de conferência e movimentação de cargas',
      'Desejável experiência com coletor'
    ]
  },
  {
    titulo: 'Analista de Planejamento Logístico',
    meta: ['CLT', 'Híbrido', 'Todo o Brasil'],
    salario: 'R$ 12.000,00',
    requisitos: [
      'Superior completo em Engenharia, Logística ou Administração',
      'Excel avançado e leitura de indicadores',
      'Experiência com roteirização é diferencial'
    ]
  }
];

function renderVagas(){
  const grid = document.getElementById('jobsGrid');
  if(!grid) return;
  grid.innerHTML = vagas.map(v => `
    <article class="job-card">
      <div class="job-meta">${v.meta.map(m=>`<span class="tag">${m}</span>`).join('')}</div>
      <h3>${v.titulo}</h3>
      <div class="salary">${v.salario}</div>
      <ul>${v.requisitos.map(r=>`<li>${r}</li>`).join('')}</ul>
      <a href="#" class="btn btn-app btn-wide">Baixar e instalar o app</a>
    </article>
  `).join('');
}

async function carregarApk(){
  try{
    const res = await fetch(`${API_BASE}/api/apk`, { cache: 'no-store' });
    if(!res.ok) throw new Error('Sem APK disponível');
    const data = await res.json();
    if(data && data.url){
      apkUrl = data.url;
      aplicarBotoesDownload(data);
    }
  }catch(e){
    console.warn('Não foi possível carregar o APK:', e.message);
  }
}

function aplicarBotoesDownload(data){
  const botoes = document.querySelectorAll('a.btn-app, .job-card a.btn-app, #downloadBtn, #downloadBtn2');
  botoes.forEach(btn => {
    btn.href = apkUrl || '#';
    btn.target = '_blank';
    btn.rel = 'noopener';
    if(!apkUrl){
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('O instalador ainda não foi enviado pelo painel admin. Envie um APK primeiro.');
      });
    }
  });
  // Atualiza texto se houver versão
  const info = document.createElement('div');
  if(data.version){
    const badge = document.querySelector('.apk-version');
    if(badge) badge.textContent = `Versão ${data.version}`;
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderVagas();
  carregarApk();
  setInterval(carregarApk, 60000); // atualiza o link do APK a cada minuto
});
