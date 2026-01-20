__d("normalizeError", ["sdk.UA"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = {
            line: e.lineNumber || e.line,
            message: e.message,
            name: e.name,
            script: e.fileName || e.sourceURL || e.script,
            stack: e.stackTrace || e.stack
        };
        t._originalError = e, e = /([\w:\.\/]+\.js):(\d+)/.exec(e.stack), n("sdk.UA").chrome() && e && (t.script = e[1], t.line = parseInt(e[2], 10));
        for (e in t) t[e] == null && delete t[e];
        return t
    }
    i.default = e
}, 98)