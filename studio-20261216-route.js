
(function(){
const app=document.getElementById('app'),T=document.title;
function route(){if(app)app.hidden=false;document.title='Priscila Almeida Studios — Painel';window.scrollTo(0,0);if(typeof render==='function')render()}
addEventListener('hashchange',route);route();
})();
