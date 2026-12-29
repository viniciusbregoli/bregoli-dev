/**
 * Runs before first paint. The server always renders the classic view, so a
 * visitor who saved another view would otherwise look at the wrong site until
 * the JS arrives (about 4s on 3G). Flagging <html> lets CSS hide it until then.
 * The timeout is a safety net: if the JS never arrives, show the classic view.
 */
export const PENDING_VIEW_SCRIPT = `try{var v=localStorage.getItem('viewMode');if(v==='terminal'||v==='retro'){var d=document.documentElement;d.setAttribute('data-pending-view',v);setTimeout(function(){d.removeAttribute('data-pending-view')},12000)}}catch(e){}`;
