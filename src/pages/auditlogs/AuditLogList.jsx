import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import AuditLogService from "../../services/auditLogService";
import "../../styles/AuditLog.css";

function AuditLogList() {

    const [logs, setLogs] = useState([]);

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        try {
            const data = await AuditLogService.getAll();
            setLogs(data);
        }
        catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-content">

                <Header />

                <div className="page-header">
                    <h2>Audit Logs</h2>
                </div>

                <div className="table-container">

                    <table className="audit-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User</th>
                                <th>Action</th>
                                <th>Module</th>
                                <th>Description</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: "center" }}>
                                        No Audit Logs Found
                                    </td>
                                </tr>
                            ) : (
                                logs.map((log) => (
                                    <tr key={log.auditLogId}>
                                        <td>{log.auditLogId}</td>
                                        <td>{log.userName}</td>
                                        <td>{log.action}</td>
                                        <td>{log.module}</td>
                                        <td>{log.description}</td>
                                        <td>
                                            {new Date(log.actionDate).toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AuditLogList;