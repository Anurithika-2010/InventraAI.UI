import React, { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import "../../styles/stockalerts/StockAlert.css";


function StockAlertList() {


    const [alerts, setAlerts] = useState([]);


    const token = localStorage.getItem("token");



    const api = axios.create({

        baseURL:"https://localhost:7292/api",

        headers:{
            Authorization:`Bearer ${token}`
        }

    });




    useEffect(()=>{

        getAlerts();

    },[]);




    const getAlerts = async()=>{

        try{

            const response = await api.get("/StockAlert");

            setAlerts(response.data);

        }
        catch(error){

            console.log("Stock Alert Error:",error);

        }

    };





    const resolveAlert = async(id)=>{

        try{

            await api.put(`/StockAlert/${id}/resolve`);

            alert("Alert Resolved");

            getAlerts();

        }
        catch(error){

            console.log(error);

        }

    };





    const deleteAlert = async(id)=>{


        try{


            if(window.confirm("Delete this alert?"))
            {

                await api.delete(`/StockAlert/${id}`);

                alert("Alert Deleted");

                getAlerts();

            }


        }
        catch(error){

            console.log(error);

        }

    };






return (

<div className="dashboard">


    <Sidebar />



    <div className="dashboard-content">


        <Header />



        <div className="stock-alert-container">


            <div className="page-header">

                <h2>
                    Stock Alerts
                </h2>

            </div>





            <div className="alert-table-container">


            <table className="alert-table">


                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Product ID</th>

                        <th>Current Stock</th>

                        <th>Minimum Stock</th>

                        <th>Message</th>

                        <th>Status</th>

                        <th>Date</th>

                        <th>Action</th>

                    </tr>


                </thead>




                <tbody>


                {
                    alerts.length > 0 ?

                    alerts.map((alert)=>(


                    <tr key={alert.stockAlertId}>


                        <td>
                            {alert.stockAlertId}
                        </td>


                        <td>
                            {alert.productId}
                        </td>


                        <td>
                            {alert.currentStock}
                        </td>


                        <td>
                            {alert.minimumStock}
                        </td>


                        <td>
                            {alert.alertMessage}
                        </td>




                        <td>


                        {
                            alert.isResolved ?


                            <span className="resolved">
                                Resolved
                            </span>


                            :


                            <span className="pending">
                                Pending
                            </span>


                        }


                        </td>





                        <td>

                            {
                            new Date(alert.createdAt)
                            .toLocaleDateString()
                            }

                        </td>





                        <td>


                        {
                            !alert.isResolved &&


                            <button

                            className="resolve-btn"

                            onClick={()=>
                            resolveAlert(alert.stockAlertId)}

                            >

                                Resolve

                            </button>

                        }





                        <button

                        className="delete-btn"

                        onClick={()=>
                        deleteAlert(alert.stockAlertId)}

                        >

                            Delete

                        </button>



                        </td>



                    </tr>


                    ))


                    :


                    <tr>

                        <td colSpan="8">

                            No Stock Alerts Found

                        </td>

                    </tr>


                }


                </tbody>


            </table>


            </div>




        </div>


    </div>


</div>


);


}


export default StockAlertList;