__d("PolarisResponsibleContent.react", ["fbt", "IGDSBox.react", "InstagramStringUtils", "PolarisContentChallengeConstants", "PolarisDeletedContentIcon.react", "PolarisEscalationDeletedImage.react", "PolarisIGCoreText", "gkx", "polarisFormatDate", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "\u2026",
        d = 120,
        m = /,? +/,
        p = s._( /*BTDS*/ "removed"),
        _ = s._( /*BTDS*/ "for");

    function f(e, t, n, a, i) {
        return n === void 0 && (n = p), a === void 0 && (a = _), i === void 0 && (i = o("PolarisContentChallengeConstants").VIOLATION_TYPE.UNKNOWN), t !== "" ? e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.COMMENT ? s._( /*BTDS*/ "Comment {actionType} {prepositionType} {violationText}", [s._param("actionType", n), s._param("prepositionType", a), s._param("violationText", t)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.STORY ? s._( /*BTDS*/ "Story {actionType} {prepositionType} {violationText}", [s._param("actionType", n), s._param("prepositionType", a), s._param("violationText", t)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.LIVE ? s._( /*BTDS*/ "Live {actionType} {prepositionType} {violationText}", [s._param("actionType", n), s._param("prepositionType", a), s._param("violationText", t)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.MESSAGE ? i === o("PolarisContentChallengeConstants").VIOLATION_TYPE.CEI && r("gkx")("6219") ? s._( /*BTDS*/ "Message removed for child nudity and sexual exploitation") : s._( /*BTDS*/ "Message {actionType} {prepositionType} {violationText}", [s._param("actionType", n), s._param("prepositionType", a), s._param("violationText", t)]) : s._( /*BTDS*/ "Post {actionType} {prepositionType} {violationText}", [s._param("actionType", n), s._param("prepositionType", a), s._param("violationText", t)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.COMMENT ? s._( /*BTDS*/ "Comment {actionType}", [s._param("actionType", n)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.STORY ? s._( /*BTDS*/ "Story {actionType}", [s._param("actionType", n)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.LIVE ? s._( /*BTDS*/ "Live {actionType}", [s._param("actionType", n)]) : e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.MESSAGE ? i === o("PolarisContentChallengeConstants").VIOLATION_TYPE.CEI && r("gkx")("6219") ? s._( /*BTDS*/ "Message removed for child nudity and sexual exploitation") : s._( /*BTDS*/ "Message {actionType}", [s._param("actionType", n)]) : s._( /*BTDS*/ "Post {actionType}", [s._param("actionType", n)])
    }

    function g(e) {
        return o("InstagramStringUtils").truncate(e, {
            maxLength: d,
            omission: c,
            preferredCutoff: m
        })
    }

    function h(e, t, n) {
        if (n === void 0 && (n = o("PolarisContentChallengeConstants").VIOLATION_TYPE.UNKNOWN), e === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.MESSAGE && n === o("PolarisContentChallengeConstants").VIOLATION_TYPE.CEI && !r("gkx")("6219")) return null;
        var a = new Date().getFullYear() === new Date(t * 1e3).getFullYear(),
            i = a ? o("PolarisContentChallengeConstants").DELETED_CONTENT_DATE_FORMAT_WITHOUT_YEAR : o("PolarisContentChallengeConstants").DELETED_CONTENT_DATE_FORMAT_WITH_YEAR;
        return s._( /*BTDS*/ "Posted {Date} at {Time}", [s._param("Date", r("polarisFormatDate")(t, i)), s._param("Time", r("polarisFormatDate")(t, o("PolarisContentChallengeConstants").DELETED_CONTENT_TIME_FORMAT))])
    }

    function y(e) {
        return s._( /*BTDS*/ "{Removal decision mode}", [s._param("Removal decision mode", e)])
    }

    function C(e) {
        var t = o("react-compiler-runtime").c(35),
            n = e.modeOfContentDetectionText,
            a = e.modeOfcontentRemovalText,
            i = e.responsibleContent;
        if (i == null || i.content_type === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.GUIDE) return null;
        var l;
        t[0] !== i.content_type ? (l = u.jsx(r("IGDSBox.react"), {
            alignContent: "start",
            flex: "none",
            paddingY: 2,
            position: "relative",
            children: u.jsx(r("PolarisDeletedContentIcon.react"), {
                contentType: i.content_type
            })
        }), t[0] = i.content_type, t[1] = l) : l = t[1];
        var s;
        t[2] !== i.action_type || t[3] !== i.content_type || t[4] !== i.preposition_type || t[5] !== i.violation_text || t[6] !== i.violation_type ? (s = f(i.content_type, i.violation_text, i.action_type, i.preposition_type, i.violation_type), t[2] = i.action_type, t[3] = i.content_type, t[4] = i.preposition_type, t[5] = i.violation_text, t[6] = i.violation_type, t[7] = s) : s = t[7];
        var c;
        t[8] !== s ? (c = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginStart: 2,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText"), {
                textAlign: "left",
                children: s
            })
        }), t[8] = s, t[9] = c) : c = t[9];
        var d;
        t[10] !== i.comment_text ? (d = i.comment_text && u.jsx(r("IGDSBox.react"), {
            marginBottom: 1,
            marginStart: 2,
            marginTop: 1,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body, {
                color: "ig-secondary-text",
                textAlign: "left",
                children: g(i.comment_text)
            })
        }), t[10] = i.comment_text, t[11] = d) : d = t[11];
        var m;
        t[12] !== i.content_type || t[13] !== i.taken_at || t[14] !== i.violation_type ? (m = h(i.content_type, i.taken_at, i.violation_type), t[12] = i.content_type, t[13] = i.taken_at, t[14] = i.violation_type, t[15] = m) : m = t[15];
        var p;
        t[16] !== m ? (p = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginStart: 2,
            marginTop: 2,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body2, {
                color: "ig-secondary-text",
                textAlign: "left",
                children: m
            })
        }), t[16] = m, t[17] = p) : p = t[17];
        var _;
        t[18] !== a ? (_ = a != null && a.length > 0 && u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginStart: 2,
            marginTop: 2,
            children: u.jsx(r("PolarisIGCoreText").Footnote, {
                color: "ig-secondary-text",
                textAlight: "left",
                children: a
            })
        }), t[18] = a, t[19] = _) : _ = t[19];
        var y;
        t[20] !== n ? (y = n != null && n.length > 0 && u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginStart: 2,
            marginTop: 2,
            children: u.jsx(r("PolarisIGCoreText").Footnote, {
                color: "ig-secondary-text",
                textAlign: "left",
                children: n
            })
        }), t[20] = n, t[21] = y) : y = t[21];
        var C;
        t[22] !== c || t[23] !== d || t[24] !== p || t[25] !== _ || t[26] !== y ? (C = u.jsxs(r("IGDSBox.react"), {
            alignContent: "start",
            direction: "column",
            flex: "grow",
            justifyContent: "start",
            paddingX: 2,
            paddingY: 2,
            position: "relative",
            children: [c, d, p, _, y]
        }), t[22] = c, t[23] = d, t[24] = p, t[25] = _, t[26] = y, t[27] = C) : C = t[27];
        var b;
        t[28] !== i.content_type || t[29] !== i.deleted_content_preview ? (b = i.deleted_content_preview && u.jsx(r("IGDSBox.react"), {
            alignContent: "end",
            flex: "none",
            marginStart: "auto",
            paddingY: 2,
            position: "relative",
            children: u.jsx(r("PolarisEscalationDeletedImage.react"), {
                contentType: i.content_type,
                src: i.deleted_content_preview
            })
        }), t[28] = i.content_type, t[29] = i.deleted_content_preview, t[30] = b) : b = t[30];
        var v;
        return t[31] !== l || t[32] !== C || t[33] !== b ? (v = u.jsxs(r("IGDSBox.react"), {
            alignItems: "start",
            direction: "row",
            display: "flex",
            justifyContent: "start",
            marginEnd: 4,
            marginStart: 4,
            position: "relative",
            children: [l, C, b]
        }), t[31] = l, t[32] = C, t[33] = b, t[34] = v) : v = t[34], v
    }
    l.getContentRemovalInfo = f, l.getCommentDisplayText = g, l.getPostedTime = h, l.getModeOfContentRemovalText = y, l.ResponsibleContent = C
}), 226)