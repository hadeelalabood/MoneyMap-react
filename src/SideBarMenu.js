export default function SideBarMenu({ activeCanvas, onCanvasChange }) {
  const menu = [
    { name: "map-outline", title: "Overview" },
    { name: "add-outline", title: "Add expense" },
    { name: "file-tray-full-outline", title: "Transactions" },
    { name: "podium-outline", title: "Insights" },
  ];
  return (
    <div className="sidebar-menu">
      <ul className="sidebar-list">
        {menu.map((menu) => (
          <li
            className={activeCanvas === menu.title ? "active" : ""}
            key={menu.title}
            onClick={() => onCanvasChange(menu.title)}
          >
            <span>
              <ion-icon className="icon" name={menu.name}></ion-icon>
            </span>
            <span>{menu.title}</span>
          </li>
        ))}
        {/* <li id="overview" >
          <span>
            <ion-icon className="icon" name="map-outline"></ion-icon>
          </span>
          <span>Overview</span>
        </li>
        <li id="add-expense">
          <span>
            <ion-icon className="icon" name="add-outline"></ion-icon>
          </span>
          <span>Add expense</span>
        </li>
        <li id="transactions">
          <span>
            <ion-icon className="icon" name="file-tray-full-outline"></ion-icon>
          </span>
          <span>Transactions</span>
        </li>
        <li id="insights">
          <span>
            <ion-icon className="icon" name="podium-outline"></ion-icon>
          </span>
          <span>Insights</span>
        </li> */}
      </ul>
    </div>
  );
}
