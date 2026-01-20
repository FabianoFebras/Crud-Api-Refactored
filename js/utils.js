export function checkData(name, email) {
  if (!name || !email) {
    alert("Fill in all the fields!");
    return false;
  } else {
    return true;
  }
}

export function renderCustomer(list, data) {
  data.forEach((customer) => {
    const li = document.createElement("li");
    li.innerHTML = `  
    ${customer.id + ") "}${customer.name} - ${customer.email}
    <button data-id="${customer.id}">❌</button>`;
    list.appendChild(li);
  });
}
