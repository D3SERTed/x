__d("PolarisServiceWorkerTranslations", ["PolarisServiceWorkerConstants", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null;

    function u(t) {
        return window && window.caches ? window.caches.open(o("PolarisServiceWorkerConstants").SW_CACHE_NAMES.swConfig).then(function(r) {
            return r ? r.put(o("PolarisServiceWorkerConstants").TRANSLATIONS, new Response(JSON.stringify(t))) : (e || (e = n("Promise"))).reject(new Error("Unable to store translations, cache storage unsupported"))
        }) : (e || (e = n("Promise"))).reject(new Error("Unable to store translations, cache storage unsupported"))
    }
    l.storeTranslations = u
}), 98)