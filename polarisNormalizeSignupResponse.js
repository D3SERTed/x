__d("polarisNormalizeSignupResponse", ["PolarisAuthStrings", "isStringNullOrEmpty", "polarisIsPhoneNumber"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        error: void 0,
        errorCode: void 0,
        validated: !1,
        value: void 0
    };

    function s(e, t, n) {
        var o = typeof e == "object" && (!e.errors || typeof e.errors == "object" && (!e.errors[n] || Array.isArray(e.errors[n]))),
            a;
        n === "password" && e.errors && e.errors.__all__ && e.errors.__all__[0].code.includes("password") ? a = o && e.errors && e.errors.__all__ && e.errors.__all__[0] : a = o && e.errors && e.errors[n] && e.errors[n][0];
        var i, l;
        return a != null && a !== !1 && (i = String(a.message), l = String(a.code)), {
            error: r("isStringNullOrEmpty")(i) ? void 0 : i,
            errorCode: r("isStringNullOrEmpty")(l) ? void 0 : l,
            validated: o && t !== "" && !a,
            value: t
        }
    }

    function u(e, t, n) {
        n === void 0 && (n = !1);
        var a = {
            fields: {
                fullName: s(e, t.fullName, "first_name"),
                username: s(e, t.username, "username")
            },
            otherError: null,
            wasDryRun: n
        };
        if (t.emailOrPhone != null) {
            var i;
            "email" in (e.errors || {}) || !r("polarisIsPhoneNumber")(t.emailOrPhone) ? (i = "email", a.fields.email = s(e, t.email, "email")) : (i = "phone_number", a.fields.phone = s(e, t.phone, "phone_number")), a.fields.emailOrPhone = s(e, t.emailOrPhone, i)
        }
        t.password != null && (a.fields.password = s(e, t.password, "password")), t.birthday != null && (a.fields.birthday = s(e, t.birthday, "birthday"));
        var l = Object.keys(t).some(function(e) {
            return a.fields[e] && a.fields[e].error
        });
        if (!n && !l) {
            var u, c;
            if (e.errors)
                for (var d of Object.keys(e.errors)) {
                    var m = e.errors[d][0];
                    typeof m == "object" ? (u = String(m.message), c = String(m.code), a.fields.twofac = s(e, t.twofac, "sms_code")) : u = m;
                    break
                } else
                    for (var p of ["client_id", "sms_code"])
                        if (e.errors && e.errors[p] && e.errors[p].length > 0) {
                            var _ = e.errors[p][0];
                            typeof _ == "object" ? (u = String(_.message), c = String(_.code), a.fields.twofac = s(e, t.twofac, "sms_code")) : u = _;
                            break
                        } a.otherError = r("isStringNullOrEmpty")(u) ? o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN : u, a.otherErrorCode = r("isStringNullOrEmpty")(c) ? void 0 : c
        }
        return a
    }
    l.emptyFieldResult = e, l.normalizeSignupResponse = u
}), 98)