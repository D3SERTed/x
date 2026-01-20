__d("CometSetKeyCommandWrapperDialogs.react", ["CometKeyCommandContext", "CometKeyCommandSettingsContext", "JSResourceForInteraction", "emptyFunction", "react", "useCometLazyDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect,
        d = r("JSResourceForInteraction")("CometModifiedKeyCommandWrapperDialog.react").__setRef("CometSetKeyCommandWrapperDialogs.react"),
        m = r("JSResourceForInteraction")("CometKeyCommandWrapperDialog.react").__setRef("CometSetKeyCommandWrapperDialogs.react");

    function p() {
        var e, t = u(r("CometKeyCommandSettingsContext")),
            n = (e = u(r("CometKeyCommandContext"))) != null ? e : {},
            o = n.setShowModifiedKeyCommandWrapperDialogRef,
            a = n.setShowSingleCharacterKeyCommandWrapperDialogRef,
            i = r("useCometLazyDialog")(d),
            l = i[0],
            s = r("useCometLazyDialog")(m),
            p = s[0];
        return c(function() {
            var e = r("emptyFunction");
            return o && (e = o(function(e, n) {
                l({
                    command: e,
                    setModifiedKeyboardShortcutsPreference: t.setModifiedKeyboardShortcutsPreference,
                    singleCharDescription: n
                }, r("emptyFunction"))
            })), e
        }, [o, l, t.setModifiedKeyboardShortcutsPreference]), c(function() {
            var e = r("emptyFunction");
            return a && (e = a(function(e, n) {
                p({
                    command: e,
                    setAreSingleKeysDisabled: t.setAreSingleKeysDisabled,
                    singleCharDescription: n
                }, r("emptyFunction"))
            })), e
        }, [a, p, t.setAreSingleKeysDisabled]), null
    }
    l.default = p
}), 98)