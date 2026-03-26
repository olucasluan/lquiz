// LQuiz Embed Script - v1.0
// Modo de Uso: <script src="https://seu-dominio.com/embed.js" data-quiz="slug-do-quiz" data-mode="iframe"></script>

(function() {
  const currentScript = document.currentScript || (function() {
    const scripts = document.getElementsByTagName('script');
    return scripts[scripts.length - 1];
  })();

  const quizSlug = currentScript.getAttribute('data-quiz');
  const embedMode = currentScript.getAttribute('data-mode') || 'iframe'; // iframe | popup
  
  if (!quizSlug) {
    console.error('LQuiz: data-quiz attribute is missing.');
    return;
  }

  const hostUrl = window.location.origin; // Em produção, fixar para url do Vercel
  const quizUrl = `${hostUrl}/quiz/${quizSlug}`;

  if (embedMode === 'iframe') {
    const iframe = document.createElement('iframe');
    iframe.src = quizUrl;
    iframe.style.width = '100%';
    iframe.style.height = '650px';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '16px';
    iframe.style.background = 'transparent';
    iframe.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)';
    iframe.style.overflow = 'hidden';
    
    currentScript.parentNode.insertBefore(iframe, currentScript);
  } else if (embedMode === 'popup') {
    // Lógica do Modal/Popup Overlay abstrata
    const btn = document.createElement('button');
    btn.innerText = 'Iniciar Quiz';
    btn.style.padding = '12px 24px';
    btn.style.borderRadius = '999px';
    btn.style.background = '#7928ca';
    btn.style.color = '#fff';
    btn.style.border = 'none';
    btn.style.cursor = 'pointer';
    btn.style.fontWeight = 'bold';
    btn.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    
    btn.onclick = function() {
      window.open(quizUrl, 'LQuiz', 'width=600,height=700,border=0');
    };
    
    currentScript.parentNode.insertBefore(btn, currentScript);
  }
})();
