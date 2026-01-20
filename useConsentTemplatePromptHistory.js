__d("useConsentTemplatePromptHistory", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useState;

    function u(e) {
        var t = s([e]),
            n = t[0],
            r = t[1],
            o = function(t) {
                r(function(e) {
                    return [].concat(e, [t])
                })
            },
            a = function() {
                var e = n[n.length - 1];
                return r(function(e) {
                    return e.slice(0, -1)
                }), e
            },
            i = n[n.length - 1];
        return {
            currentConsentPrompt: i,
            popConsentPrompt: a,
            pushConsentPrompt: o
        }
    }
    l.default = u
}), 98)