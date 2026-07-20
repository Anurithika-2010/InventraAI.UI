import { useEffect, useState } from "react";

import stockTransactionService from "../../services/stockTransactionService";
import ProductAPI from "../../services/productService";
import EmployeeAPI from "../../services/employeeService";

import "../../styles/ManagerStockTransactions.css";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";


function ManagerStockTransactions() {


    const [transactions, setTransactions] = useState([]);
    const [products, setProducts] = useState([]);
    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);


    const [formData, setFormData] = useState({

        productId:"",
        employeeId:"",
        transactionType:"Stock In",
        quantity:"",
        remarks:""

    });



    useEffect(()=>{

        loadData();

    },[]);



    const loadData = async()=>{

        try{

            const transactionResponse =
                await stockTransactionService.getAll();

            const productResponse =
                await ProductAPI.get("");

            const employeeResponse =
                await EmployeeAPI.get("");

                console.log("Products:", productResponse.data);

console.log("Employees:", employeeResponse.data);


            setTransactions(transactionResponse.data);

            setProducts(productResponse.data);

            setEmployees(employeeResponse.data);


        }
        catch(error){

            console.log("Loading Error :",error);

        }
        finally{

            setLoading(false);

        }

    };




    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    };




    const handleSubmit=async(e)=>{

        e.preventDefault();


        try{


            const data={

                productId:Number(formData.productId),

                employeeId:Number(formData.employeeId),

                transactionType:formData.transactionType,

                quantity:Number(formData.quantity),

                remarks:formData.remarks

            };


            await stockTransactionService.create(data);



            alert("Stock Transaction Completed Successfully");


            setFormData({

                productId:"",
                employeeId:"",
                transactionType:"Stock In",
                quantity:"",
                remarks:""

            });



            loadData();


        }
        catch(error){

            console.log(error);

            alert(
                error.response?.data ||
                "Transaction Failed"
            );

        }


    };






return(

<div className="dashboard">


<ManagerSidebar/>


<div className="dashboard-content">


<Header/>



<div className="stock-transaction-container">


<h2>Stock Transactions</h2>



<div className="transaction-form">


<h3>Create Stock Transaction</h3>


<form onSubmit={handleSubmit}>


<select
name="productId"
value={formData.productId}
onChange={handleChange}
required
>

<option value="">
Select Product
</option>


{
products.map((product)=>(

<option
key={product.productId}
value={product.productId}
>

{product.productName}

</option>

))
}


</select>





<select
name="employeeId"
value={formData.employeeId}
onChange={handleChange}
required
>

<option value="">
Select Employee
</option>


{
employees.map((employee)=>(

<option
key={employee.employeeId}
value={employee.employeeId}
>

{employee.fullName}

</option>

))
}

</select>





<select
name="transactionType"
value={formData.transactionType}
onChange={handleChange}
>


<option>
Stock In
</option>


<option>
Stock Out
</option>


</select>




<input

type="number"

name="quantity"

placeholder="Quantity"

value={formData.quantity}

onChange={handleChange}

required

/>





<input

type="text"

name="remarks"

placeholder="Remarks"

value={formData.remarks}

onChange={handleChange}

/>




<button type="submit">

Save Transaction

</button>


</form>


</div>






{
loading ?

<p>Loading transactions...</p>

:

<div className="stock-table-container">


<table className="stock-table">


<thead>

<tr>

<th>ID</th>

<th>Product</th>

<th>Employee</th>

<th>Type</th>

<th>Quantity</th>

<th>Date</th>

<th>Remarks</th>

</tr>

</thead>



<tbody>


{

transactions.length > 0 ?


transactions.map((item)=>(


<tr key={item.stockTransactionId}>


<td>{item.stockTransactionId}</td>


<td>
{item.product?.productName}
</td>


<td>
{item.employee?.employeeName}
</td>


<td>
{item.transactionType}
</td>


<td>
{item.quantity}
</td>


<td>
{
new Date(
item.transactionDate
).toLocaleDateString()
}
</td>


<td>
{item.remarks}
</td>


</tr>


))


:


<tr>

<td colSpan="7">

No Stock Transactions Found

</td>

</tr>


}


</tbody>


</table>


</div>


}



</div>



</div>


</div>


);


}


export default ManagerStockTransactions;