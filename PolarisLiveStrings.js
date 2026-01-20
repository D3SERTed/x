__d("PolarisLiveStrings", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "LIVE"),
        u = s._( /*BTDS*/ "PRACTICE"),
        c = s._( /*BTDS*/ "Work");

    function d(e) {
        return s._( /*BTDS*/ "+ {count}", [s._param("count", e)])
    }
    var m = s._( /*BTDS*/ "Live Video Ended"),
        p = s._( /*BTDS*/ "Thank you for watching"),
        _ = s._( /*BTDS*/ "Post"),
        f = s._( /*BTDS*/ "Comments off"),
        g = s._( /*BTDS*/ "Add a comment\u2026"),
        h = s._( /*BTDS*/ "Enter Amount");

    function y(e) {
        return s._( /*BTDS*/ "{username} can show any of these questions on screen.", [s._param("username", e)])
    }
    var C = s._( /*BTDS*/ "Questions");

    function b(e) {
        return e === 1 ? s._( /*BTDS*/ "{likes} like", [s._param("likes", e)]) : s._( /*BTDS*/ "{likes} likes", [s._param("likes", e)])
    }
    var v = s._( /*BTDS*/ "Sent"),
        S = s._( /*BTDS*/ "Error"),
        R = s._( /*BTDS*/ "Send"),
        L = s._( /*BTDS*/ "Deleted");
    l.LIVE_STRING = e, l.PRACTICE_STRING = u, l.WORK_STRING = c, l.liveBroadcasters = d, l.LIVE_VIDEO_ENDED_TITLE = m, l.LIVE_VIDEO_ENDED_BODY = p, l.LIVE_COMMENT_BUTTON_STRING = _, l.LIVE_COMMENT_DISABLED_TEXT = f, l.LIVE_COMMENT_PLACEHOLDER_TEXT = g, l.LIVE_FUNDRAISER_ENTER_AMOUNT = h, l.liveQuestionsPrompt = y, l.LIVE_QUESTIONS_TITLE = C, l.liveQuestionLikes = b, l.QUESTION_SENT = v, l.QUESTION_ERROR = S, l.SEND_QUESTION = R, l.QUESTION_DELETE = L
}), 226)