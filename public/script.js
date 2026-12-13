
const studentNameInput = document.getElementById("studentName");
const foodMenu = document.querySelector(".food-menu");
const genBillBtn = document.getElementById("generateBill");

foodMenu.addEventListener("click", function(event) {
    if (studentNameInput.value.trim() === "") {
        event.preventDefault();
        alert("Please enter your name first!");
        studentNameInput.focus();
    }
});

genBillBtn.addEventListener("click", generateBill);

async function generateBill() {
    const studentName = studentNameInput.value.trim();

    const biriyaniQty = parseInt(document.getElementById("biryaniQty").value) || 0;
    const dosaQty = parseInt(document.getElementById("dosaQty").value) || 0;
    const teaQty = parseInt(document.getElementById("teaQty").value) || 0;

    if (studentName === "") {
        alert("Please enter your name!");
        studentNameInput.focus();
        return;
    }

    if (biriyaniQty < 0 || dosaQty < 0 || teaQty < 0) {
        alert("Please enter valid quantities!");
        return;
    }

    const Bprice = 120;
    const Dprice = 60;
    const Tprice = 15;

    const btot = biriyaniQty * Bprice;
    const dtot = dosaQty * Dprice;
    const ttot = teaQty * Tprice;

    const subtot = btot + dtot + ttot;

    if (subtot === 0) {
        alert("Please select at least one item!");
        return;
    }

    const gst = subtot * 0.05;
    const total = subtot + gst;

    // Prepare order data
    const order = {
        studentName: studentName,
        items: [],
        subtotal: subtot,
        gst: Number(gst.toFixed(2)),
        total: Number(total.toFixed(2))
    };

    if (biriyaniQty > 0) {
        order.items.push({
            name: "Veg Biryani",
            quantity: biriyaniQty,
            price: Bprice
        });
    }

    if (dosaQty > 0) {
        order.items.push({
            name: "Masala Dosa",
            quantity: dosaQty,
            price: Dprice
        });
    }

    if (teaQty > 0) {
        order.items.push({
            name: "Tea",
            quantity: teaQty,
            price: Tprice
        });
    }

    // Send order to backend
    try {
        const response = await fetch("/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(order)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to save order!");
            return;
        }

        // Display generated bill
        const billSection = document.getElementById("billOutput");

        let billContent = `
            <h3>Bill for ${studentName}</h3>
            <p>Order ID: ${result.order.orderId}</p>
            <hr>
            <h4>Ordered Items:</h4>
        `;

        if (biriyaniQty > 0) {
            billContent += `<p>Veg Biryani x ${biriyaniQty} = ₹${btot}</p>`;
        }

        if (dosaQty > 0) {
            billContent += `<p>Masala Dosa x ${dosaQty} = ₹${dtot}</p>`;
        }

        if (teaQty > 0) {
            billContent += `<p>Tea x ${teaQty} = ₹${ttot}</p>`;
        }

        billContent += `<hr><p>Subtotal: ₹${subtot}</p>`;
        billContent += `<p>GST (5%): ₹${gst.toFixed(2)}</p>`;
        billContent += `<h4>Total: ₹${total.toFixed(2)}</h4>`;
        billContent += `<p style="color: green;">✓ ${result.message}</p>`;

        billSection.innerHTML = billContent;

    } catch (error) {
        console.error("Error:", error);
        alert("Cannot connect to the server. Please try again!");
    }
}
