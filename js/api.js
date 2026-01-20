const URL = "https://6962551fd9d64c761907999d.mockapi.io/customers-api/customers";

export async function removeCustomer(id) {
  try {
    const response = await fetch(`${URL}/${id}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

export async function postData(nameTyped, emailTyped) {
  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ customer: nameTyped, email: emailTyped }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`HTTP ERROR  ${response.status}: ${errorBody}`);
    }

    let data = null;
    try {
      data = await response.json();
    } catch {}

    if (data) {
      return data;
    }
  } catch (error) {
    alert("Network error. Try again.");
  }
}

export async function getData() {
  try {
    const response = await fetch(URL, {
      method: "GET",
      headers: { "content-type": "application/json" },
    });
    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }
    const data = await response.json();
    if (data) {
      return [data];
    }
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}
