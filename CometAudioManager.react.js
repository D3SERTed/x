__d("CometAudioManager.react", ["CometAudioLocalScopeProvider.react", "CometAudioManagerContexts", "CometAudioManagerUtils", "CometAudioPreferencesStorage", "gkx", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useMemo,
        p = u.useRef,
        _ = u.useState,
        f = new Map([
            ["user_initiated", 0],
            ["tahoe_transition_phase_initiated", 1],
            ["watch_and_scroll_transition_phase_initiated", 2],
            ["audio_manager_initiated", 3],
            ["warning_screen_uncover", 4],
            ["warning_screen_cover", 5],
            ["autoplay_initiated", 6],
            ["raid_initiated", 7],
            ["loop_initiated", 8],
            ["product_initiated", 9],
            ["commercial_break", 10],
            ["other_user_initiated", 11],
            ["costreaming_switch_stream_initiated", 12],
            ["huddle_speaker_experience_initiated", 13],
            ["fblivewith_joiner_experience_initiated", 14]
        ]);

    function g(e) {
        var t = e.children,
            n = p(new Map),
            a = p(new Map),
            i = p(new Map),
            l = p(new Set),
            u = p(new Set),
            g = p([]),
            h = p([]),
            y = c(function(e, t) {
                o("CometAudioManagerUtils").CometAudioManagerUtils.register(e, t, n.current, a.current, i.current)
            }, []),
            C = c(function(e, t) {
                o("CometAudioManagerUtils").CometAudioManagerUtils.unregister(e, l.current, t, a.current, n.current, i.current, u.current)
            }, []),
            b = c(function(e) {
                if (o("CometAudioManagerUtils").CometAudioManagerUtils.updateRegisteredAudio(e, n.current), r("gkx")("24329")) {
                    o("CometAudioManagerUtils").CometAudioManagerUtils.updateCurrentPlayingAudio(e, n.current, l.current), o("CometAudioManagerUtils").CometAudioManagerUtils.updateAudioContext(e, l.current);
                    var t = e.audioLocalScope.customAudioSettingFunc;
                    t && r("gkx")("24329") && t(e, n.current, g.current, h.current), o("CometAudioManagerUtils").CometAudioManagerUtils.consumeAndExecuteAudioActions(f, g.current), o("CometAudioManagerUtils").CometAudioManagerUtils.consumeAndExecuteAudioActions(f, h.current)
                }
            }, []),
            v = m(function() {
                return {
                    register: y,
                    unregister: C,
                    update: b
                }
            }, [y, C, b]),
            S = _(!0),
            R = S[0],
            L = S[1],
            E = _(1),
            k = E[0],
            I = E[1],
            T = r("gkx")("13020"),
            D = p(!1);
        return d(function() {
            if (T && !D.current) {
                D.current = !0;
                var e = o("CometAudioPreferencesStorage").getMediaVolumeSettings(),
                    t = e.muted,
                    n = e.volume;
                L(t), I(n)
            }
        }, [T]), s.jsx(r("CometAudioLocalScopeProvider.react"), {
            muted: R,
            setMuted: L,
            setVolume: I,
            volume: k,
            children: s.jsx(o("CometAudioManagerContexts").AudioApiContext.Provider, {
                value: v,
                children: t
            })
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)