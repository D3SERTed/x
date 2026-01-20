__d("PolarisEntrypointHelper", ["ErrorTransport", "InstagramWebPushInfo", "PolarisConfig", "PolarisMonitorErrors", "PolarisServiceWorkerConstants", "Promise", "fb-error"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = !1;

    function u() {
        var t;
        return s = !1, (t = window) != null && t.caches ? window.caches.open(o("PolarisServiceWorkerConstants").SW_CACHE_NAMES.sharedData).then(function(t) {
            return t ? t.delete(o("PolarisServiceWorkerConstants").SHARED_DATA_PATH) : (e || (e = n("Promise"))).resolve()
        }) : (e || (e = n("Promise"))).resolve()
    }

    function c(e, t) {
        if (!s) {
            var n;
            o("PolarisConfig").setRawConfig(t), r("fb-error").ErrorSetup.preSetup(), r("fb-error").ErrorSetup.setup({
                appId: Number(o("PolarisConfig").getIGAppID()),
                bundle_variant: (n = r("InstagramWebPushInfo")).bundle_variant,
                frontend_env: n.frontend_env,
                loggingFramework: "ig_web",
                push_phase: n.deployment_stage,
                rollout_hash: n.rollout_hash,
                sample_weight: 1
            }, o("ErrorTransport").log), o("PolarisMonitorErrors").monitorErrors(), s = !0
        }
        return {
            entrypoint: e != null ? e : "",
            initialData: {}
        }
    }

    function d(t) {
        if (window.__initialData.pending) {
            var r = {};
            return window.__initialData.waiting.push(r), new(e || (e = n("Promise")))(function(e, n) {
                r.resolve = function(n) {
                    e(c(t, n))
                }, r.reject = n
            })
        } else if (Object.prototype.hasOwnProperty.call(window.__initialData, "data")) return (e || (e = n("Promise"))).resolve(c(t, window.__initialData.data));
        return (e || (e = n("Promise"))).reject(window.__initialData.error)
    }

    function m(e) {
        return window.__additionalData && window.__additionalData[e] != null
    }

    function p(t) {
        var r = window.__additionalData[t];
        if (r) {
            if (r.pending) {
                var o = {};
                return r.waiting.push(o), new(e || (e = n("Promise")))(function(e, t) {
                    o.resolve = e, o.reject = t
                })
            } else if (Object.prototype.hasOwnProperty.call(r, "data")) return (e || (e = n("Promise"))).resolve(r.data)
        } else return (e || (e = n("Promise"))).reject(new Error("No data queued for " + t));
        return (e || (e = n("Promise"))).reject(r.error)
    }

    function _(e) {
        var t = window.__additionalData && window.__additionalData[e];
        return t != null && Object.prototype.hasOwnProperty.call(t, "data")
    }
    l.clearSharedDataCache = u, l.entrypointReady = d, l.hasAdditionalData = m, l.additionalDataReady = p, l.isAdditionalDataReady = _
}), 98)