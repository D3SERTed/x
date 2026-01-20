__d("EBAPIQPLPoints", ["QPLUserFlow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            CREATE_WORKER_NETWORK_EXECUTE_END: "create_worker_network_execute_end",
            CREATE_WORKER_NETWORK_EXECUTE_START: "create_worker_network_execute_start",
            GRAPHQL_QUERY_END: "graphql_query_end",
            GRAPHQL_QUERY_START: "graphql_query_start"
        },
        s = {
            CLIENT_STATE_RETRIEVED: "client_state_retrieved",
            EB_NOT_ENABLED: "eb_not_enabled",
            EBLS_NOT_INITIALIZED: "ebls_not_initialized",
            EMPTY_DECRYPTION_RESPONSE: "empty_decryption_response",
            INVALID_CLIENT_STATE: "invalid_client_state",
            INVALID_GRAPHQL_RESPONSE: "invalid_graphql_response",
            INVALID_PARAMETERS: "invalid_parameters",
            LSDB_SINGLETON_RETRIEVED: "lsdb_singleton_retrieved",
            NO_CLIENT_STATE: "no_client_state",
            NULL_CHAT_JID: "null_chat_jid",
            RUNTIME_ERROR: "runtime_error",
            UNSUPPORTED_CONTEXT: "unsupported_context"
        },
        u = babelHelpers.extends({}, e),
        c = babelHelpers.extends({}, e, s, {
            BACKUP_ID_NULL: "backup_id_null",
            BATCH_RESTORE_AND_DECRYPT_FAILURE: "batch_restore_and_decrypt_failure",
            DELETE_MAILBOX: "delete_mailbox",
            DERIVE_AND_STORE_EPOCHS_END: "derive_and_store_epochs_end",
            DERIVE_AND_STORE_EPOCHS_START: "derive_and_store_epochs_start",
            SERVER_SIDE_EXCEPTION: "server_side_exception"
        }),
        d = {
            ADDED_ATTACHMENT_CONTEXT: "added_attachment_context",
            ADDED_ATTACHMENT_CONTEXT_LEGACY: "added_attachment_context_legacy",
            DEQUEUE: "added_to_queue_end",
            ENQUEUE: "added_to_queue_start",
            ENQUEUE_FAILURE: "enqueue_failure",
            GENERATE_BACKUP_DIRECTIVE_END: "generate_backup_directive_end",
            GENERATE_BACKUP_DIRECTIVE_START: "generate_backup_directive_start",
            GENERATE_REPORTING_META_END: "generate_reporting_meta_end",
            GENERATE_REPORTING_META_START: "generate_reporting_meta_start",
            GET_ATTACHMENT_CONTEXT_END: "get_attachment_context_end",
            GET_ATTACHMENT_CONTEXT_START: "get_attachment_context_start",
            MESSAGE_RESULT_FAILURE_OR_NULL: "message_result_failure_or_null",
            NO_INCOMING_MESSAGES: "no_incoming_messages",
            NO_PROCESSED_MESSAGES: "no_processed_messages",
            PROCESSED_MESSAGES: "processed_messages",
            RUNTIME_ERROR: "runtime_error",
            SUCCESSFULLY_PROCESSED_MESSAGE: "successfully_processed_message",
            UKNOWN_MESSAGE_VERSION_OR_PROTOCOL: "unknown_message_version_or_protocol",
            UNABLE_TO_CREATE_BACKUP_DIRECTIVE: "unable_to_create_backup_directive",
            UNKNOWN_MESSAGE_TYPE: "unknown_message_type",
            UNSUPPORTED_MESSAGE_TYPE: "unsupported_message_type",
            UPLOAD_DELETED_MESSAGE: "upload_deleted_message",
            UPLOAD_PAYLOAD_CREATED: "upload_payload_creation_success",
            UPLOAD_PAYLOAD_CREATION_FAILURE: "upload_payload_creation_failure",
            UPLOAD_PAYLOAD_CREATION_START: "upload_payload_creation_start"
        },
        m = {
            ADD_DEVICE_CHECK_RC_STATUS: "add_device_check_rc_status",
            ADD_DEVICE_COULD_NOT_FIND_BACKUP: "add_device_could_not_find_backup",
            ADD_DEVICE_EBSM_API_START: "add_device_ebsm_api_start",
            ADD_DEVICE_FAILED_DEVICE_REGISTRATION_ID_NULL: "add_device_failed_device_registration_id_null",
            ADD_DEVICE_FAILED_TO_GET_RC_STATUS: "add_device_failed_to_get_rc_status",
            ADD_DEVICE_FAILURE_BACKUP_NOT_FOUND: "add_device_failure_backup_not_found",
            ADD_DEVICE_OPTIMISTIC_STATUS: "add_device_optimistic_status",
            ADD_DEVICE_RUNTIME_ERROR: "add_device_runtime_error",
            ADD_DEVICE_SPROC_END: "add_device_sproc_end",
            ADD_DEVICE_SPROC_FAILURE: "add_device_sproc_failure",
            ADD_DEVICE_SPROC_START: "add_device_sproc_start",
            ADD_DEVICE_SUBSCRIPTION_END: "add_device_subscription_end",
            ADD_DEVICE_SUBSCRIPTION_START: "add_device_subscription_start",
            ADD_DEVICE_TASK_END: "add_device_task_end",
            ADD_DEVICE_TASK_START: "add_device_task_start",
            ADD_DEVICE_TIMEOUT: "add_device_timeout",
            ADD_DEVICE_WAIT_FOR_EBLS_END: "add_device_wait_for_ebls_end",
            ADD_DEVICE_WAIT_FOR_EBLS_START: "add_device_wait_for_ebls_start",
            INVALID_RECOVERY_CODE: "invalid_recovery_code",
            ON_START_BEGIN: "on_start_start",
            ON_START_SUCCESS: "on_start_end",
            OTC_ADD_DEVICE_SPROC_END: "otc_add_device_sproc_end",
            OTC_ADD_DEVICE_SPROC_ERROR: "otc_add_device_sproc_error",
            OTC_ADD_DEVICE_SPROC_FAILURE: "otc_add_device_sproc_failure",
            OTC_ADD_DEVICE_SPROC_START: "otc_add_device_sproc_start",
            OTC_ADD_DEVICE_SUCCESS: "otc_add_device_success",
            OTC_ADD_DEVICE_SYSTEM_ERROR: "otc_add_device_system_error",
            OTC_ADD_DEVICE_UNEXPECTED_RECOVERY_CODE_STATUS: "otc_add_device_unexpected_rc_status"
        },
        p = {
            ADD_DEVICE_FETCH_VD_GRAPHQL_END: "add_device_fetch_vd_graphql_end",
            ADD_DEVICE_FETCH_VD_GRAPHQL_FAIL: "add_device_fetch_vd_graphql_fail",
            ADD_DEVICE_FETCH_VD_GRAPHQL_START: "add_device_fetch_vd_graphql_start",
            ADD_DEVICE_GQL_END: "add_device_gql_end",
            ADD_DEVICE_GQL_FAIL: "add_device_gql_fail",
            ADD_DEVICE_GQL_START: "add_device_gql_start",
            ADD_DEVICE_MISSING_GRAPHQL_FIELDS: "add_device_missing_graphql_fields",
            ADD_DEVICE_PARSE_RECOVERY_CODE_END: "add_device_parse_recovery_code_end",
            ADD_DEVICE_PARSE_RECOVERY_CODE_FAIL: "add_device_parse_recovery_code_fail",
            ADD_DEVICE_PARSE_RECOVERY_CODE_START: "add_device_parse_recovery_code_start",
            ADD_DEVICE_VIRTUAL_DEVICE_EXISTS: "add_device_virtual_device_exists",
            ADD_DEVICE_VIRTUAL_DEVICE_KEY_SPROC_END: "add_device_vd_key_sproc_end",
            ADD_DEVICE_VIRTUAL_DEVICE_KEY_SPROC_FAIL: "add_device_vd_key_sproc_fail",
            ADD_DEVICE_VIRTUAL_DEVICE_KEY_SPROC_START: "add_device_vd_key_sproc_start"
        },
        _ = {
            FETCH_BACKUP_IDS_END: "fetch_backup_ids_end",
            FETCH_BACKUP_IDS_START: "fetch_backup_ids_start",
            GET_DB_END: "get_db_end",
            GET_DB_START: "get_db_start",
            INITIALIZE_BACKUP_END: "initialize_backup_end",
            INITIALIZE_BACKUP_FAIL: "initialize_backup_fail",
            INITIALIZE_BACKUP_FAIL_NO_RECOVERY_CODE: "initialize_backup_fail_no_recovery_code",
            INITIALIZE_BACKUP_RUNNING: "initialize_backup_running",
            INITIALIZE_BACKUP_SPROC_END: "initialize_backup_sproc_end",
            INITIALIZE_BACKUP_SPROC_FAIL: "initialize_backup_sproc_fail",
            INITIALIZE_BACKUP_SPROC_START: "initialize_backup_sproc_start",
            INITIALIZE_BACKUP_START: "initialize_backup_start",
            INITIALIZE_BACKUP_SUBSCRIPTION_DELETE: "initialize_backup_subscription_delete",
            INITIALIZE_BACKUP_TIMEOUT: "initialize_backup_timeout",
            INITIALIZE_BACKUP_WORKER_START: "initialize_backup_worker_start",
            OPTIMISTIC_CLIENT_STATE: "optimistic_client_state"
        },
        f = {
            DELETE_EB_BRIDGE_CALL_START: "delete_eb_bridge_call_start",
            DELETE_EB_GET_DB_END: "delete_eb_get_db_end",
            DELETE_EB_GET_DB_START: "delete_eb_get_db_start",
            DELETE_EB_NON_DELETE_OPERATION: "delete_eb_non_delete_operation",
            DELETE_EB_NON_PUT_OPERATION: "delete_eb_non_put_operation",
            DELETE_EB_SPROC_ERROR: "delete_eb_sproc_error",
            DELETE_EB_SPROC_FAIL: "delete_eb_sproc_fail",
            DELETE_EB_SPROC_START: "delete_eb_sproc_start",
            DELETE_EB_SPROC_SUCCESS: "delete_eb_sproc_success",
            DELETE_EB_START: "delete_eb_start",
            DELETE_EB_TASK_FAIL: "delete_eb_task_fail",
            DELETE_EB_TASK_START: "delete_eb_task_start",
            DELETE_EB_TASK_SUCCESS: "delete_eb_task_success",
            DELETE_EB_WORKER_START: "delete_eb_worker_start",
            FETCH_BACKUP_IDS_END: "fetch_backup_ids_end",
            FETCH_BACKUP_IDS_START: "fetch_backup_ids_start"
        },
        g = {
            FETCH_BACKUP_IDS_END: "fetch_backup_ids_end",
            FETCH_BACKUP_IDS_START: "fetch_backup_ids_start",
            OPT_OUT_BACKUP_ROW_EXISTS: "opt_out_backup_row_exists",
            OPT_OUT_BACKUP_ROW_NULL: "opt_out_backup_row_null",
            OPT_OUT_BACKUP_SPROC_END: "opt_out_backup_sproc_end",
            OPT_OUT_BACKUP_SPROC_FAIL: "opt_out_backup_sproc_fail",
            OPT_OUT_BACKUP_SPROC_START: "opt_out_backup_sproc_start",
            OPT_OUT_BACKUP_TASK_END: "opt_out_backup_task_end",
            OPT_OUT_BACKUP_TASK_FAIL: "opt_out_backup_task_fail",
            OPT_OUT_BACKUP_TASK_START: "opt_out_backup_task_start",
            OPT_OUT_BACKUP_WORKER_START: "opt_out_backup_worker_start",
            OPT_OUT_BRIDGE_CALL_START: "opt_out_bridge_call_start",
            OPT_OUT_START: "opt_out_start"
        },
        h = {
            SYNC_EPOCH_SPROC_END: "sync_epoch_sproc_end",
            SYNC_EPOCH_SPROC_START: "sync_epoch_sproc_start",
            SYNC_EPOCH_TIMEOUT: "sync_epoch_timeout"
        },
        y = {
            REVOKE_VIRTUAL_DEVICE_DB_END: "revoke_virtual_device_get_db_end",
            REVOKE_VIRTUAL_DEVICE_DB_ERROR: "revoke_virtual_device_get_db_error",
            REVOKE_VIRTUAL_DEVICE_DB_START: "revoke_virtual_device_get_db_start",
            REVOKE_VIRTUAL_DEVICE_SPROC_ERROR: "revoke_virtual_device_sproc_error",
            REVOKE_VIRTUAL_DEVICE_SPROC_FAILURE: "revoke_virtual_device_sproc_failure",
            REVOKE_VIRTUAL_DEVICE_STATUS_INTERNAL_ERROR: "revoke_virtual_device_get_status_internal_error"
        },
        C = {
            DERIVE_AND_STORE_EPOCHS_END: "derive_and_store_epochs_end",
            DERIVE_AND_STORE_EPOCHS_START: "derive_and_store_epochs_start",
            FETCH_VIRTUAL_DEVICE_END: "fetch_virtual_device_end",
            FETCH_VIRTUAL_DEVICE_START: "fetch_virtual_device_start",
            GET_CLIENT_STATE_END: "get_client_state_end",
            GET_CLIENT_STATE_START: "get_client_state_start",
            GET_EPOCHS_END: "get_epochs_end",
            GET_EPOCHS_START: "get_epochs_start",
            REPAIR_EPOCH_QUERY_END: "repair_epoch_query_end",
            REPAIR_EPOCH_QUERY_START: "repair_epoch_query_start",
            REPAIR_EPOCH_RETRY_END: "repair_epoch_retry_end",
            REPAIR_EPOCH_RETRY_START: "repair_epoch_retry_start",
            UNREACHABLE_EPOCH_FALLBACK_START: "unreachable_epoch_fallback_start"
        },
        b = {
            CLEAR_CLIENT_STATE_END: "clear_client_state_end",
            CLEAR_CLIENT_STATE_START: "clear_client_state_start",
            CLEAR_ENCRYPTED_BACKUPS_END: "clear_encrypted_backups_end",
            CLEAR_ENCRYPTED_BACKUPS_START: "clear_encrypted_backups_start",
            CLEAR_EPOCHS_END: "clear_epochs_end",
            CLEAR_EPOCHS_START: "clear_epochs_start",
            CLEAR_METADATA_END: "clear_metadata_end",
            CLEAR_METADATA_START: "clear_metadata_start",
            CLEAR_PENDING_BACKUPS_END: "clear_pending_backups_end",
            CLEAR_PENDING_BACKUPS_START: "clear_pending_backups_start",
            CLEAR_RECOVERY_CODE_END: "clear_recovery_code_end",
            CLEAR_RECOVERY_CODE_START: "clear_recovery_code_start",
            CLEAR_RECOVERY_CODE_STATUS_END: "clear_recovery_code_status_end",
            CLEAR_RECOVERY_CODE_STATUS_START: "clear_recovery_code_status_start",
            CLEAR_VIRTUAL_DEVICES_END: "clear_virtual_devices_end",
            CLEAR_VIRTUAL_DEVICES_START: "clear_virtual_devices_start",
            FETCH_BACKUP_IDS_END: "fetch_backup_ids_end",
            FETCH_BACKUP_IDS_START: "fetch_backup_ids_start",
            GET_DB_END: "get_db_end",
            GET_DB_START: "get_db_start",
            TRANSACTION_END: "transaction_end",
            TRANSACTION_START: "transaction_start"
        };

    function v(e, t, n, o, a) {
        r("QPLUserFlow").addPoint(t, n, {
            data: babelHelpers.extends({}, o, {
                bool: {
                    runningInWorker: e
                }
            }),
            instanceKey: a
        })
    }

    function S(e, t, n, o, a) {
        r("QPLUserFlow").endFailure(t, n, {
            annotations: babelHelpers.extends({}, a, {
                bool: {
                    runningInWorker: e
                }
            }),
            instanceKey: o
        })
    }

    function R(e, t, n, o) {
        r("QPLUserFlow").endSuccess(t, {
            annotations: babelHelpers.extends({}, o, {
                bool: {
                    runningInWorker: e
                }
            }),
            instanceKey: n
        })
    }
    l.EBAPIQPLCommonPoints = e, l.EBAPIQPLCommonErrorPoints = s, l.EBMessageMetadataQPLPoints = u, l.EBMessageRestoreQueryQPLPoints = c, l.EBUploadQueueQPLPoints = d, l.EBAddDeviceQPLPoints = m, l.EBAddDeviceGraphqlQPLPoints = p, l.EBBackupInitQPLPoints = _, l.EBDeleteEBQPLPoints = f, l.EBOptOutQPLPoints = g, l.EBSyncEpochsQPLPoints = h, l.EBRevokeVirtualDeviceQPLPoints = y, l.EBRepairEpochsQPLPoints = C, l.EBDeleteBackupsOnClientQPLPoints = b, l.ebAPIAddQPLPoint = v, l.ebAPIEndFailure = S, l.ebAPIEndSuccess = R
}), 98)