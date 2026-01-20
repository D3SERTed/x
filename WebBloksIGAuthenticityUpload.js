__d("WebBloksIGAuthenticityUpload", ["PolarisConfig", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return "https://graph.facebook.com/authenticity_uploads"
    }

    function s(e) {
        return u.apply(this, arguments)
    }

    function u() {
        return u = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            try {
                var t = yield window.fetch(e);
                return t.ok ? {
                    errorMessage: null,
                    fileBlob: yield t.blob()
                } : {
                    errorMessage: "HTTP error! status: " + t.status,
                    fileBlob: null
                }
            } catch (e) {
                return {
                    errorMessage: e instanceof Error ? e.message : "Failed to create a blob",
                    fileBlob: null
                }
            }
        }), u.apply(this, arguments)
    }

    function c(e, t, n, r, o) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, a, i, l) {
            var u = e(),
                c = o("PolarisConfig").getGraphTokenForApp(),
                d = yield s(t), m = d.errorMessage, p = d.fileBlob;
            if (m != null || p == null) return {
                error_message: m != null ? m : "Failed to convert file URI to blob",
                success: !1
            };
            var _ = null;
            if (n != null) {
                var f = yield s(n), g = f.errorMessage, h = f.fileBlob;
                if (g != null || h == null) return {
                    error_message: g != null ? g : "Failed to convert second file URI to blob",
                    success: !1
                };
                _ = h
            }
            var y = new FormData;
            y.append("access_token", c), y.append("device_id", r("uuidv4")()), y.append("format", "json"), y.append("id_or_cuid", r("uuidv4")()), y.append("machine_id", r("uuidv4")()), y.append("product", a), y.append("return_file_handles", "true"), y.append("session_id", r("uuidv4")()), y.append("submission_id", l.toString()), y.append("submit_to_authenticity_platform", "true"), y.append("upload1", p, "upload.jpg"), _ != null && y.append("upload2", _, "upload.jpg"), y.append("upload_medium", i);
            try {
                var C = yield window.fetch(u, {
                    body: y,
                    method: "POST"
                });
                if (!C.ok) return {
                    error_message: "HTTP error! status: " + C.status,
                    success: !1
                };
                var b = yield C.json();
                return b
            } catch (e) {
                var v = e instanceof Error ? e.message : "Unknown error";
                return {
                    error_message: v,
                    success: !1
                }
            }
        }), d.apply(this, arguments)
    }

    function m(e, t, n, r, o, a, i, l) {
        var s = Object.keys(n);
        if (s.length === 0) {
            e.executeCatch(a, ["No files provided for upload"]);
            return
        }
        var u = n[s[0]],
            d = s.length > 1 ? n[s[1]] : null,
            m = Object.keys(r),
            p = m.length > 0 ? r[m[0]] : "FILE_PICKER",
            _ = l.get("submission_id");
        if (_ == null) {
            e.executeCatch(a, ["No submission ID provided for upload"]);
            return
        }
        var f = parseInt(_, 10);
        c(u, d, i, p, f).then(function(t) {
            if (t.success === !1) {
                var n, r = (n = t.error_message) != null ? n : "Failed to upload to authenticity api";
                e.executeCatch(a, [r]);
                return
            }
            var i = {};
            t.file_handle1 != null && (i[u] = t.file_handle1), t.file_handle2 != null && d != null && (i[d] = t.file_handle2), e.executeCatch(o, [e, i])
        }).catch(function(t) {
            var n = t instanceof Error ? t.message : "Unknown error";
            e.executeCatch(a, [n])
        })
    }
    l.default = m
}), 98)