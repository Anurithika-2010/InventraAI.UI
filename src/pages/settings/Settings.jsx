import { useEffect, useState } from "react";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import SettingsAPI from "../../services/settingsService";

import "../../styles/Settings.css";

function Settings() {

    const [settings, setSettings] = useState({

        companyName: "",

        companyEmail: "",

        companyPhone: "",

        companyAddress: "",

        currency: "",

        lowStockThreshold: 0,

        theme: ""

    });

    useEffect(() => {

        loadSettings();

    }, []);

    const loadSettings = async () => {

        try {

            const response = await SettingsAPI.get("");

            setSettings(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load settings");

        }

    };

    const handleChange = (e) => {

        setSettings({

            ...settings,

            [e.target.name]: e.target.value

        });

    };
        const saveSettings = async (e) => {

        e.preventDefault();

        try {

            await SettingsAPI.put("", settings);

            alert("Settings Updated Successfully");

        }
        catch (error) {

            console.log(error);

            alert("Failed to Update Settings");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Header />

                <div className="settings-container">

                    <h2>System Settings</h2>

                    <form onSubmit={saveSettings} className="settings-form">

                        <label>Company Name</label>

                        <input
                            type="text"
                            name="companyName"
                            value={settings.companyName}
                            onChange={handleChange}
                        />

                        <label>Company Email</label>

                        <input
                            type="email"
                            name="companyEmail"
                            value={settings.companyEmail}
                            onChange={handleChange}
                        />

                        <label>Company Phone</label>

                        <input
                            type="text"
                            name="companyPhone"
                            value={settings.companyPhone}
                            onChange={handleChange}
                        />

                        <label>Company Address</label>

                        <textarea
                            name="companyAddress"
                            value={settings.companyAddress}
                            onChange={handleChange}
                        />

                        <label>Currency</label>

                        <input
                            type="text"
                            name="currency"
                            value={settings.currency}
                            onChange={handleChange}
                        />

                        <label>Low Stock Threshold</label>

                        <input
                            type="number"
                            name="lowStockThreshold"
                            value={settings.lowStockThreshold}
                            onChange={handleChange}
                        />

                        <label>Theme</label>

                        <select
                            name="theme"
                            value={settings.theme}
                            onChange={handleChange}
                        >
                            <option value="Light">Light</option>
                            <option value="Dark">Dark</option>
                        </select>

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Save Settings
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default Settings;