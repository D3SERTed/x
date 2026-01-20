__d("PolarisAccountRecoveryOptionsConfig", ["fbt", "PolarisAuthStrings", "isStringNullOrEmpty", "keyMirror", "react", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = r("keyMirror")({
            SEND_EMAIL: null,
            SEND_LOGIN_LINK_FOR_BOOST: null,
            SEND_PHONE: null,
            TRY_AGAIN: null,
            USE_FBC: null
        }),
        m = r("keyMirror")({
            EMAIL: null,
            EMAIL_BOOST: null,
            EMAIL_PHONE: null,
            FB_EMAIL: null,
            FB_PHONE: null,
            FBC: null,
            NOT_AVAILABLE: null,
            PHONE: null,
            PHONE_EMAIL: null,
            TRY_AGAIN_ONLY: null
        }),
        p = [d.TRY_AGAIN],
        _ = s._( /*BTDS*/ "Try Again"),
        f = s._( /*BTDS*/ "Use Facebook"),
        g = s._( /*BTDS*/ "Send email"),
        h = s._( /*BTDS*/ "Send login link"),
        y = s._( /*BTDS*/ "Send text message"),
        C = (e = {}, e[d.TRY_AGAIN] = {
            text: _
        }, e[d.USE_FBC] = {
            text: f
        }, e[d.SEND_EMAIL] = {
            text: g
        }, e[d.SEND_LOGIN_LINK_FOR_BOOST] = {
            text: h
        }, e[d.SEND_PHONE] = {
            text: y
        }, e);

    function b(e) {
        switch (e) {
            case m.TRY_AGAIN_ONLY:
                return [d.TRY_AGAIN];
            case m.FBC:
                return [d.USE_FBC, d.TRY_AGAIN];
            case m.EMAIL:
                return [d.SEND_EMAIL, d.TRY_AGAIN];
            case m.EMAIL_BOOST:
                return r("vulture")("Ft8TYANo0dQAUnWCrEi6yX8rJlk="), [d.SEND_LOGIN_LINK_FOR_BOOST, d.TRY_AGAIN];
            case m.PHONE:
                return [d.SEND_PHONE, d.TRY_AGAIN];
            case m.EMAIL_PHONE:
                return [d.SEND_EMAIL, d.SEND_PHONE, d.TRY_AGAIN];
            case m.PHONE_EMAIL:
                return [d.SEND_PHONE, d.SEND_EMAIL, d.TRY_AGAIN];
            case m.FB_PHONE:
                return [d.USE_FBC, d.SEND_PHONE, d.TRY_AGAIN];
            case m.FB_EMAIL:
                return [d.USE_FBC, d.SEND_EMAIL, d.TRY_AGAIN];
            default:
                return p
        }
    }

    function v(e, t, n, a, i) {
        var l = !r("isStringNullOrEmpty")(i) && i !== t ? s._( /*BTDS*/ "Username and password don't match") : r("isStringNullOrEmpty")(t) ? s._( /*BTDS*/ "Incorrect Password") : n === "username" ? s._( /*BTDS*/ "Forgot Password for {username}?", [s._param("username", t)]) : s._( /*BTDS*/ "Forgot Password?"),
            u = r("isStringNullOrEmpty")(i) ? a != null && a ? o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD_OCL_EMAIL_SENT : s._( /*BTDS*/ "The password you entered is incorrect. Please try again.") : s._( /*BTDS*/ "Try again or send a link to your email to help you log in.");
        switch (e) {
            case m.FBC:
                return {
                    description: s._( /*BTDS*/ "You can log in with your linked Facebook account."), title: l
                };
            case m.EMAIL:
                return {
                    description: s._( /*BTDS*/ "We can send you an email to help you get back into your account."), title: l
                };
            case m.PHONE:
                return {
                    description: s._( /*BTDS*/ "We can send you a text message to help you get back into your account."), title: l
                };
            case m.EMAIL_PHONE:
            case m.PHONE_EMAIL:
                return {
                    description: s._( /*BTDS*/ "We can send you a login link to help you get back into your account."), title: l
                };
            case m.NOT_AVAILABLE:
                return {
                    description: s._( /*BTDS*/ "We were unable to send you a login link. Visit the Instagram Help Center for more information on how to access your account."), title: s._( /*BTDS*/ "Get Access to Your Account")
                };
            default:
                return {
                    description: u, title: l
                }
        }
    }

    function S(e, t, n, r) {
        var o = m.TRY_AGAIN_ONLY;
        if (!e) return babelHelpers.extends({}, v(o, void 0, void 0, n), {
            optionsList: b(o)
        });
        var a = e.can_send_email,
            i = e.can_send_phone,
            l = e.can_use_facebook,
            s = e.is_boost_user_eligible_for_account_recovery,
            u = e.query_type;
        return l ? (a === !0 && i === !0 ? o = u === "email" ? m.FB_EMAIL : m.FB_PHONE : a === !0 ? o = m.FB_EMAIL : i === !0 ? o = m.FB_PHONE : o = m.FBC, babelHelpers.extends({}, v(o, t, u), {
            optionsList: b(o)
        })) : ((u === "username" || u === "email") && (a === !0 ? o = i === !0 ? m.EMAIL_PHONE : m.EMAIL : o = i === !0 ? m.PHONE : m.NOT_AVAILABLE), u === "phone" && (i === !0 ? o = a === !0 ? m.PHONE_EMAIL : m.PHONE : o = a === !0 ? m.EMAIL : m.NOT_AVAILABLE), s == !0 && (o = m.EMAIL_BOOST), babelHelpers.extends({}, v(o, t, u, n, r), {
            optionsList: b(o)
        }))
    }
    l.Option = d, l.ACCOUNT_RECOVERY_OPTIONS = C, l.getOptions = S
}), 226)