// ==UserScript==
// @name Effects Manager
// @description library to manage effects
// @version 1.0.0
// @author moojor224
// @match *://*/*
// @grant GM_setValue
// @grant GM_getValue
// @grant GM_registerMenuCommand
// @grant GM_unregisterMenuCommand
// @noframes 
// ==/UserScript==

globalThis.registerEffect=function(e,n){console.log("registering effect:",e);const t=`effect_${e.replaceAll(" ","_")}_enabled`;GM_setValue(t,GM_getValue(t,!1));let o=GM_getValue(t,!1),l=-1;return function i(){if(GM_setValue(t,o),GM_unregisterMenuCommand(l),o){console.log("[effect] Enabling:",e);const t=n();l=GM_registerMenuCommand("✔️ "+e,function(){o=!1,console.log("[effect] Disabling:",e),"function"==typeof t&&t(),i()})}else l=GM_registerMenuCommand("❌ "+e,function(){o=!0,i()})}(),{unregister(){GM_unregisterMenuCommand(l)}}};