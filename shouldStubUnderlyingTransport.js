__d("shouldStubUnderlyingTransport", ["ExecutionEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return !(e || (e = r("ExecutionEnvironment"))).canUseDOM && !(e || (e = r("ExecutionEnvironment"))).isInWorker
    }
    l.default = s
}), 98)