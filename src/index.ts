function registerEffect(name: string, effect: () => void | (() => void)) {
    console.log("registering effect:", name);
    const enabledKey = `effect_${name.replaceAll(" ", "_")}_enabled`;
    GM_setValue(enabledKey, GM_getValue(enabledKey, false));
    let enabled = GM_getValue(enabledKey, false);
    let menuCommand = -1;
    function createMenuCommand() {
        GM_setValue(enabledKey, enabled);
        GM_unregisterMenuCommand(menuCommand);
        if (enabled) {
            console.log("[effect] Enabling:", name);
            const effectResult = effect();
            menuCommand = GM_registerMenuCommand("✔️ " + name, function () {
                enabled = false;
                console.log("[effect] Disabling:", name);
                if (typeof effectResult === "function") {
                    effectResult();
                }
                createMenuCommand();
            });
        } else {
            menuCommand = GM_registerMenuCommand("❌ " + name, function () {
                enabled = true;
                createMenuCommand();
            });
        }
    }
    createMenuCommand();
    return {
        unregister() {
            GM_unregisterMenuCommand(menuCommand); // removes menu command without recreating it
        }
    };
}

globalThis.registerEffect = registerEffect;
