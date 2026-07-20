import "../styles/Header.css";

function Header() {

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");


  return (
    <header className="header">

      <div>

        <h2>
          {role ? role : "Dashboard"}
        </h2>


        <p>
          Welcome back, {username} 👋
        </p>

      </div>


      <div className="header-profile">

        <span>🔔</span>

        <span>
          👤 {username}
        </span>

      </div>


    </header>
  );
}


export default Header;