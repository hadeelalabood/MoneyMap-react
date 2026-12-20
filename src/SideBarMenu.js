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
      </ul>
    </div>
  );
}
