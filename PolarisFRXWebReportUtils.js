__d("PolarisFRXWebReportUtils", ["PolarisFRXWebReportConstants", "PolarisFRXWebReportStrings", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        switch (e) {
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.TAG_SELECTION:
                return o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.SUBMIT;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.POLICY_EDUCATION:
                return o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.POLICY_EDUCATION;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.PROCESS_EDUCATION:
                return r("vulture")("nBikwSOnMaIBOYkDq3vp3jFoT6Y="), o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.PROCESS_EDUCATION;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.ESCALATION:
                return r("vulture")("Ou87n_-nK2SxkMEdUkOB7jtSxHg="), o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.ESCALATION;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.SELECT_VICTIM:
                return o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.SELECT_VICTIM;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.IN_APP_ESCALATION_REPORT_TYPE:
                return r("vulture")("PNf5IjdwpxQ7Mn6tnoIwMG2ctXI="), o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.IN_APP_ESCALATION_REPORT_TYPE;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.COMPLIANCE_CARD:
                return r("vulture")("z5eZCixVmLjAjbsa76xgL17OanU="), o("PolarisFRXWebReportConstants").FRX_SCREEN_INPUT_REQUEST_TYPE_INTS.COMPLIANCE_CARD;
            case o("PolarisFRXWebReportConstants").FRX_SCREEN_PAYLOAD_TYPE_INTS.CONFIRMATION:
            default:
                return r("vulture")("vnBxM8_pbQC3TfUGV1GuKkWCMzs="), null
        }
    }

    function s(e, t) {
        return t.concat([e])
    }

    function u(e) {
        return e.slice(0, -1)
    }

    function c(e) {
        return e.length > 0 ? e[e.length - 1] : null
    }

    function d(e) {
        var t, n = e.response.prompt_button,
            r = e.response.primary_button,
            a = n || r;
        if (!a) return null;
        var i = a.action_type,
            l = a.title,
            s = a.url;
        return i == null ? null : {
            actionType: i,
            canSubmitOnClick: !s,
            href: s,
            label: (t = l == null ? void 0 : l.text) != null ? t : o("PolarisFRXWebReportStrings").DEFAULT_PROMPT_BUTTON_LABEL
        }
    }
    l.getNextFRXScreenInputRequestTypeFromScreenPayloadType = e, l.addNewScreenToHistoryStack = s, l.removeCurrentScreenFromHistoryStack = u, l.getCurrentScreenFromHistoryStack = c, l.getPromptButtonRenderPropsFromScreenPayload = d
}), 98)