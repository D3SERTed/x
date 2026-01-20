__d("PolarisDismissEntry", ["PolarisIsSameCalendarDate", "PolarisWebStorage"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = 1e3,
        c = 60 * u,
        d = 60 * c,
        m = 24 * d,
        p = String(!0),
        _ = 365 * m,
        f = "ig_a2hs_dismiss",
        g = "ig_aib_du",
        h = "ig_follow_all_fb",
        y = "igl_rating_dismiss",
        C = "igl_rating_not_now_dismiss",
        b = "igw_instamadillo_dm_dismiss",
        v = "igw_instamadillo_automatic_preview_nux_dismiss",
        S = "igw_instamadillo_dm_first_time_admin_message_type",
        R = "ig_notifications_dismiss",
        L = "ig_notifications_sessions_dismiss",
        E = "ig_promoted_dismiss",
        k = "credential_manager_auto_login",
        I = "ig_uta_b",
        T = "ig_reels_creation_sessions_dismiss",
        D = "caa_spi_dialog_dismiss",
        x = "nido_enrollment_dismiss",
        $ = "nido_graduation_dismiss",
        P = "igd_voice_transcription_nux_dismiss",
        N = "ig_direct_icon_rebrand_nux",
        M = -1,
        w = new Set([5, 10, 30]),
        A = (e = {}, e[f] = 30 * m, e[g] = 14 * m, e[D] = null, e[k] = 1 * m, e[h] = 14 * m, e[C] = 90 * m, e[y] = _, e[x] = 1 * m, e[$] = 1 * m, e[R] = 5 * m, e[E] = 30 * m, e[I] = 1 * m, e),
        F = (s = {}, s[k] = !0, s),
        O = {};

    function B(e) {
        return F[e] ? r("PolarisWebStorage").getSessionStorage() : r("PolarisWebStorage").getLocalStorage()
    }

    function W(e) {
        var t = B(e);
        t && t.removeItem(e), Object.prototype.hasOwnProperty.call(O, e) && delete O[e]
    }
    var q = new Set;

    function U(e) {
        q.add(e)
    }

    function V(e) {
        return q.has(e)
    }

    function H(e) {
        var t = ee(e),
            n = B(e),
            o = t != null && t !== 0 ? Date.now() + t : p,
            a = String(o);
        n ? r("PolarisWebStorage").setItemGuarded(n, e, a) : O[e] = a
    }

    function G(e) {
        var t = Q(e),
            n = B(e),
            o;
        if (t == null) o = {
            currentSessionNumber: 0,
            lastDismissedDate: new Date().toString()
        };
        else {
            var a = JSON.parse(t);
            o = {
                currentSessionNumber: a.currentSessionNumber + 1,
                lastDismissedDate: new Date().toString()
            }
        }
        var i = JSON.stringify(o);
        n ? r("PolarisWebStorage").setItemGuarded(n, e, i) : O[e] = i
    }

    function z(e) {
        var t = Q(e);
        return t != null
    }

    function j(e) {
        return K(e, w)
    }

    function K(e, t) {
        var n = Q(e),
            o = B(e),
            a;
        if (n == null) a = {
            currentSessionNumber: 1,
            lastDismissedDate: new Date().toString()
        };
        else {
            var i = JSON.parse(n),
                l = i.currentSessionNumber;
            if (l === M) return;
            var s = Math.max.apply(Math, Array.from(t)),
                u = l >= s ? M : l + 1;
            a = {
                currentSessionNumber: u,
                lastDismissedDate: new Date().toString()
            }
        }
        var c = JSON.stringify(a);
        o ? r("PolarisWebStorage").setItemGuarded(o, e, c) : O[e] = c
    }

    function Q(e) {
        var t = B(e);
        return t ? t.getItem(e) : O[e]
    }

    function X(e) {
        return e === p
    }

    function Y(e) {
        var t = Q(e),
            n = parseInt(t, 10),
            r = Date.now();
        return X(t) || !(isNaN(n) || !isFinite(n) || r >= n)
    }

    function J(e) {
        return Z(e, w)
    }

    function Z(e, t) {
        var n = Q(e);
        if (n == null) return !1;
        var r = JSON.parse(n),
            a = r.currentSessionNumber,
            i = r.lastDismissedDate,
            l = new Date(i),
            s = new Date(Date.now());
        return a === M || o("PolarisIsSameCalendarDate").isSameCalendarDate(l, s) ? !0 : t.has(a) ? !1 : (K(e, t), !0)
    }

    function ee(e) {
        return A[e]
    }
    l.ADD_TO_HOMESCREEN_TYPE = f, l.APP_INSTALL_BANNER_TYPE = g, l.IGD_INSTAMADILLO_TYPE = b, l.IGD_INSTAMADILLO_AUTOMATIC_PREVIEW_NUX_TYPE = v, l.IGD_INSTAMADILLO_DM_FIRST_TIME_ADMIN_MESSAGE_TYPE = S, l.NOTIFICATIONS_TYPE = R, l.NOTIFICATIONS_SESSIONS_TYPE = L, l.PROMOTED_TRAFFIC_TYPE = E, l.CREDENTIAL_MANAGER_AUTO_LOGIN = k, l.USE_THE_APP_LI_BANNER = I, l.REELS_CREATION_SESSIONS_TYPE = T, l.CAA_SPI_DIALOG_TYPE = D, l.NIDO_ENROLLMENT_TYPE = x, l.NIDO_GRADUATION_TYPE = $, l.IGD_VOICE_TRANSCRIPTION_NUX_TYPE = P, l.IG_DIRECT_ICON_REBRAND_NUX_TYPE = N, l.ALWAYS_DISMISSED_SESSION = M, l.removeDismissEntry = W, l.setTransientDismissEntry = U, l.getTransientDismissEntry = V, l.setDismissEntry = H, l.setInstamadilloNuxSessionTimes = G, l.isInstamadilloNuxDismissed = z, l.setDismissSessionEntryHelper = j, l.setDismissSessionEntry = K, l.isDismissed = Y, l.isSessionDismissedHelper = J, l.isSessionDismissed = Z, l._DAY = m, l._DURATIONS = A, l._fallbackValues = O, l._getDismissDuration = ee, l._getStoredDismissedDuration = Q, l._USE_SESSION_KEYS = F
}), 98)