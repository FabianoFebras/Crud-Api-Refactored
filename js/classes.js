export class Customer {
  constructor({ customerName, customerEmail, customerId }) {
    this.name = customerName;
    this.email = customerEmail;
    this.id = customerId;
  }
}

export class CustomerList {
  constructor() {
    this.customers = [];
  }

  setCustomers(customers) {
    this.customers = customers;
  }

  add(customer) {
    this.customers.push(customer);
  }

  remove(id) {
    this.customers = this.customers.filter((c) => c.id !== id);
  }

  getTotal() {
    return this.customers.length;
  }
}
