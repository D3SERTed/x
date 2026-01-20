__d("polarisDeveloperSettings", ["PolarisDirectConstants", "PolarisWebStorage", "WebBloksVersioningID", "WebDriverConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        n === void 0 && (n = "session");
        var o = n === "session" ? r("PolarisWebStorage").getSessionStorage() : r("PolarisWebStorage").getLocalStorage();
        if (o == null) return t;
        var a = o.getItem(e);
        return a == null ? t : typeof t == "boolean" ? JSON.parse(a) : a
    }

    function s(e, t, n) {
        n === void 0 && (n = "session");
        var o = n === "session" ? r("PolarisWebStorage").getSessionStorage() : r("PolarisWebStorage").getLocalStorage();
        o != null && o.setItem(e, String(t))
    }

    function u() {
        return e("seen_state_debugger_enabled", !1)
    }

    function c(e) {
        return s("seen_state_debugger_enabled", e)
    }

    function d() {
        return e("show_error_overlay", !r("WebDriverConfig").isJestE2ETestRun, "local")
    }

    function m(e) {
        return s("show_error_overlay", e, "local")
    }

    function p() {
        return e("logger_can_log_to_console", !1)
    }

    function _(e) {
        return s("logger_can_log_to_console", e)
    }

    function f() {
        return e("logger_can_log_WWW_falco_to_console", !1)
    }

    function g(e) {
        return s("logger_can_log_WWW_falco_to_console", e)
    }

    function h() {
        return e("logger_console_log_filter", "")
    }

    function y(e) {
        return s("logger_console_log_filter", e)
    }

    function C() {
        return e("logger_can_log_ods_to_console", !1)
    }

    function b(e) {
        return s("logger_can_log_ods_to_console", e)
    }

    function v() {
        return e("logger_can_log_story_ad_injection", !1)
    }

    function S(e) {
        return s("logger_can_log_story_ad_injection", e)
    }

    function R() {
        return e("logger_console_log_ods_filter", "")
    }

    function L(e) {
        return s("logger_console_log_ods_filter", e)
    }

    function E() {
        return e("oz_debugger_enabled", !1)
    }

    function k() {
        return e("video_debugger_enabled", !1)
    }

    function I(e) {
        return s("oz_debugger_enabled", e)
    }

    function T(e) {
        return s("video_debugger_enabled", e)
    }

    function D() {
        return e("story_debugger_enabled", !1)
    }

    function x(e) {
        return s("story_debugger_enabled", e)
    }

    function $(e) {
        return s("sw_cache_enabled", e)
    }

    function P() {
        return e("sw_cache_enabled", !0)
    }

    function N(e) {
        return s("suh_enabled", e)
    }

    function M() {
        return e("suh_enabled", !1)
    }

    function w(t) {
        t === void 0 && (t = !1);
        var n = t ? "" : o("WebBloksVersioningID").versioningID,
            r = e("bloks_version_id", "", "local");
        return r === "" ? n : r
    }

    function A(e) {
        return s("bloks_version_id", e.trim(), "local")
    }

    function F() {
        return e("mqtt_gateway", o("PolarisDirectConstants").PROD_MQTT_GATEWAY, "local")
    }

    function O(e) {
        var t = e.trim();
        return t ? t.indexOf(".") === -1 && (t = t + ".sb.facebook.com:8085/chat") : t = o("PolarisDirectConstants").PROD_MQTT_GATEWAY, t.indexOf("wss://") !== 0 && (t = "wss://" + t), s("mqtt_gateway", t, "local")
    }

    function B() {
        return e("iris_devhost", "", "local")
    }

    function W(e) {
        var t = e.trim();
        return t && t.indexOf(".") === -1 && (t = "i." + e + ".sb.instagram.com:8086"), s("iris_devhost", t, "local")
    }

    function q() {
        var e, t = document.documentElement;
        return !!(t != null && (e = t.classList) != null && e.contains("IGCoreTextDebug"))
    }

    function U(e) {
        var t = document.documentElement;
        t && e ? t.classList.add("IGCoreTextDebug") : t && !e && t.classList.remove("IGCoreTextDebug")
    }

    function V() {
        return e("wbloks_debug_overlay_enabled", !1)
    }

    function H(e) {
        return s("wbloks_debug_overlay_enabled", e)
    }
    l.getItem = e, l.setItem = s, l.getSeenStateDebuggerEnabled = u, l.setSeenStateDebuggerEnabled = c, l.getShowErrorOverlay = d, l.setShowErrorOverlay = m, l.getCanLogToConsole = p, l.setCanLogToConsole = _, l.getCanLogWWWFalcoToConsole = f, l.setCanLogWWWFalcoToConsole = g, l.getConsoleLogFilter = h, l.setConsoleLogFilter = y, l.getCanLogODSToConsole = C, l.setCanLogODSToConsole = b, l.getCanLogStoryAdInjection = v, l.setCanLogStoryAdInjection = S, l.getConsoleLogODSFilter = R, l.setConsoleLogODSFilter = L, l.getOzDebuggerEnabled = E, l.getVideoDebuggerEnabled = k, l.setOzDebuggerEnabled = I, l.setVideoDebuggerEnabled = T, l.getStoryDebuggerEnabled = D, l.setStoryDebuggerEnabled = x, l.setSWCacheEnabled = $, l.getSWCacheEnabled = P, l.setSUHEnabled = N, l.getSUHEnabled = M, l.getBloksVersionId = w, l.setBloksVersionId = A, l.getMqttGateway = F, l.setMqttGateway = O, l.getIrisDevhost = B, l.setIrisDevhost = W, l.getIGCoreTextDebugEnabled = q, l.setIGCoreTextDebugEnabled = U, l.getWebBloksDebugOverlayEnabled = V, l.setWebBloksDebugOverlayEnabled = H
}), 98)