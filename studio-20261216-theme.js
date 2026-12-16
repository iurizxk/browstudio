
const STUDIO_THEME_KEY='priscila-studio.theme';
const STUDIO_THEMES=[['auto','Sistema'],['light','Claro'],['dark','Escuro'],['pink','Rosa']];
const studioThemeMedia=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null;
let studioTheme='auto';
try{const saved=localStorage.getItem(STUDIO_THEME_KEY);if(STUDIO_THEMES.some(([key])=>key===saved))studioTheme=saved}catch(e){}
function applyStudioTheme(){
 const root=document.getElementById('app'),meta=document.querySelector('meta[name="theme-color"]');
 if(studioTheme==='auto')root.removeAttribute('data-theme');else root.setAttribute('data-theme',studioTheme);
 if(meta)meta.content=studioTheme==='pink'?'#f8e2eb':studioTheme==='dark'||(studioTheme==='auto'&&studioThemeMedia?.matches)?'#1c1617':'#fcf8f6';
}
function setStudioTheme(next){
 if(!STUDIO_THEMES.some(([key])=>key===next))return;
 studioTheme=next;let persisted=true;try{localStorage.setItem(STUDIO_THEME_KEY,next)}catch(e){persisted=false}
 applyStudioTheme();
 const status=document.getElementById('theme_status');if(status)status.textContent=persisted?'Tema salvo neste aparelho.':'Tema aplicado nesta aba. O navegador não conseguiu guardar a escolha.';
}
applyStudioTheme();studioThemeMedia?.addEventListener?.('change',()=>{if(studioTheme==='auto')applyStudioTheme()});
