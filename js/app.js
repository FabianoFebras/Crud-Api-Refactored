"use strict";
import { getData, postData, removeCustomer } from "./api.js";
import { Customer, CustomerList } from "./classes.js";
import { renderCustomer, checkData } from "./utils.js";

const customerForm = document.querySelector("form");
const customerLog = document.querySelector("ul");
const customersList = new CustomerList();
const totalOfCustomers = document.querySelector("h2");

document.addEventListener("DOMContentLoaded", async () => {
  let data = await getData();
  data = data[0];
  data.forEach((element) => {
    customersList.add(new Customer({ customerName: element.customer, customerEmail: element.email, customerId: element.id }));
  });
  totalOfCustomers.textContent = `Total: ${customersList.getTotal()}`;
  renderCustomer(customerLog, customersList.customers);
});

customerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const nameTyped = customerForm.elements.name.value.trim();
  const emailTyped = customerForm.elements.email.value.trim();
  if (checkData(nameTyped, emailTyped)) {
    const data = await postData(nameTyped, emailTyped);
    customersList.add(
      new Customer({
        customerName: data.customer,
        customerEmail: data.email,
        customerId: data.id,
      }),
    );
    const lastClientAdded = customersList.customers.at(-1);
    totalOfCustomers.textContent = `Total: ${customersList.getTotal()}`;
    renderCustomer(customerLog, [lastClientAdded]);
    customerForm.reset();
  } else {
    customerForm.reset();
    return false;
  }
});

customerLog.addEventListener("click", async (event) => {
  if (event.target.tagName !== "BUTTON") return;

  const li = event.target.closest("li");
  const id = event.target.dataset.id;

  await removeCustomer(id);
  customersList.remove(id);
  totalOfCustomers.textContent = `Total: ${customersList.getTotal()}`;
  li.remove();
});
