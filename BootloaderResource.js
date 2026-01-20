__d("BootloaderResource", ["ExecutionEnvironment", "suspendOrThrowIfUsedInSSR"], (function(t, n, r, o, a, i, l) {
    var e, s, u = {};

    function c(e) {
        e.load()
    }

    function d(t) {
        var n = t.getModuleIfRequireable();
        if (n == null) {
            !(e || (e = r("ExecutionEnvironment"))).isInBrowser && !t.isAvailableInSSR_DO_NOT_USE() && (s || (s = r("suspendOrThrowIfUsedInSSR")))("Loading of bootloaded and T3 components is disabled during SSR");
            var o = t.getModuleId();
            if (!u[o]) {
                var a = u[o] = t.load();
                a.finally(function() {
                    delete u[o]
                })
            }
            throw u[o]
        }
        return n
    }
    l.preload = c, l.read = d
}), 98)