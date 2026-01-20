__d("MAWIndexedDbMetadata", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = "v1",
        l = "v1",
        s = "v1",
        u = "v1",
        c = "v1",
        d = "v1",
        m = "v11",
        p = "v1",
        _ = "messenger_web_" + e,
        f = "messenger_web_v3",
        g = "messenger_web_encryption_" + l,
        h = "messenger_web_signal_" + s,
        y = "messenger_web_signal_v3",
        C = "messenger_web_log_" + u,
        b = "messenger_web_ebdb_" + d,
        v = "messenger_web_eb_minos_db_" + m,
        S = "messenger_web_fts_" + c,
        R = "wmi_rate_limit_" + p;

    function L(e) {
        return _ + "_" + e
    }

    function E(e) {
        return S + "_" + e
    }

    function k(e) {
        return f + "_" + e
    }

    function I(e) {
        return g + "_" + e
    }

    function T(e) {
        return h + "_" + e
    }

    function D(e) {
        return y + "_" + e
    }

    function x(e) {
        return "reverb_v1_" + e
    }

    function $(e) {
        return "wmi_media_service_v1_" + e
    }

    function P(e) {
        return "persisted_queue_" + e + "_v1"
    }

    function N(e) {
        return "worm_persisted_queue_" + e + "_v1"
    }

    function M(e) {
        return "db_maintenance_" + e + "_v1"
    }

    function w(e) {
        return C + "_" + e
    }

    function A(e) {
        return b + "_" + e
    }

    function F(e) {
        return v + "_" + e
    }

    function O(e) {
        return "cache_service_" + e + "_v3"
    }

    function B(e) {
        return "debug_info_v1_" + e
    }

    function W(e) {
        return "recovery_code_v1_" + e
    }

    function q(e) {
        return R + "_" + e
    }
    i.dbName = L, i.ftsDbName = E, i.restoreDbName2 = k, i.encryptionDbName = I, i.jobsDbName = T, i.signalWorm = D, i.webReverDbbName = x, i.wmiMediaServiceName = $, i.persistedQueueDbName = P, i.wormPersistedQueueDbName = N, i.wormMaintenanceDbName = M, i.logDbName = w, i.ebdbName = A, i.ebMinosDbName = F, i.MAWcacheServiceDbName = O, i.MAWDebugInfoDBName = B, i.ebRecoveryCodeDBName = W, i.wmiRateLimitDbName = q
}), 66)