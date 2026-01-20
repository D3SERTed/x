__d("CometAudioLocalScopeProvider.react", ["CometAudioManagerContexts", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = e.customAudioSettingFunc,
            n = e.muted,
            r = e.setMuted,
            a = e.setVolume,
            i = e.volume,
            l = u(function() {
                return {
                    customAudioSettingFunc: t,
                    muted: n,
                    setMuted: r,
                    setVolume: a,
                    volume: i
                }
            }, [t, n, r, a, i]);
        return s.jsx(o("CometAudioManagerContexts").CometAudioLocalScopeContext.Provider, {
            value: l,
            children: e.children
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)