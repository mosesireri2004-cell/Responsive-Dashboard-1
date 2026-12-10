const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");
const sideMenu = document.querySelector("aside");
const themeToggler = document.querySelector(".theme-toggler");

menuBtn.addEventListener("click", () => handleClick("show-menu"));
closeBtn.addEventListener("click", () => handleClick("close-menu"));

function handleClick(action) {
  switch (action) {
    case "show-menu":
      sideMenu.style.display = "block";
      break;

    default:
      sideMenu.style.display = "none";
      break;
  }
}

themeToggler.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme-variables");

  themeToggler.querySelector("span:nth-child(1)").classList.toggle("active");
  themeToggler.querySelector("span:nth-child(2)").classList.toggle("active");
});

Orders.forEach((order) => {
  const tableRow = document.createElement("tr");
  const tableRowContent = `
    <td>${order.productName}</td>
    <td>${order.productNumber}</td>
    <td>${order.paymentStatus}</td>
    <td class="${order.shipping === "Declined" ? "danger" : order.shipping === "Pending" ? "warning" : "primary"}">${order.shipping}</td>
    <td>Details</td>
        `;
  tableRow.innerHTML = tableRowContent;
  document.querySelector("table tbody").appendChild(tableRow);
});
