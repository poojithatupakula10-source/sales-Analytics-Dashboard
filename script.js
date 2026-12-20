const salesData = [
    { month: "January", orders: 120, sales: 35000, profit: 9000, products: 250 },
    { month: "February", orders: 150, sales: 42000, profit: 11000, products: 300 },
    { month: "March", orders: 135, sales: 38000, profit: 9500, products: 280 },
    { month: "April", orders: 180, sales: 55000, profit: 14000, products: 360 },
    { month: "May", orders: 200, sales: 62000, profit: 16000, products: 420 },
    { month: "June", orders: 220, sales: 70000, profit: 19000, products: 480 }
];

// Calculate dashboard values
const totalRevenue = salesData.reduce((sum, item) => sum + item.sales, 0);
const totalOrders = salesData.reduce((sum, item) => sum + item.orders, 0);
const totalProducts = salesData.reduce((sum, item) => sum + item.products, 0);
const totalProfit = salesData.reduce((sum, item) => sum + item.profit, 0);

// Display dashboard cards
document.getElementById("revenue").textContent =
    "₹" + totalRevenue.toLocaleString("en-IN");

document.getElementById("orders").textContent =
    totalOrders.toLocaleString("en-IN");

document.getElementById("products").textContent =
    totalProducts.toLocaleString("en-IN");

document.getElementById("profit").textContent =
    "₹" + totalProfit.toLocaleString("en-IN");

// Display sales table
const table = document.getElementById("salesTable");

salesData.forEach(item => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${item.month}</td>
        <td>${item.orders}</td>
        <td>₹${item.sales.toLocaleString("en-IN")}</td>
        <td>₹${item.profit.toLocaleString("en-IN")}</td>
    `;

    table.appendChild(row);
});

// Create monthly sales chart
const ctx = document.getElementById("salesChart");

const salesChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: salesData.map(item => item.month),
        datasets: [{
            label: "Monthly Sales (₹)",
            data: salesData.map(item => item.sales),
            backgroundColor: "#45a247",
            borderRadius: 6
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Month filter functionality
document.getElementById("monthFilter").addEventListener("change", function () {
    const selectedMonth = this.value;

    const filteredData = selectedMonth === "all"
        ? salesData
        : salesData.filter(item => item.month === selectedMonth);

    salesChart.data.labels = filteredData.map(item => item.month);
    salesChart.data.datasets[0].data = filteredData.map(item => item.sales);

    salesChart.update();
});

// Category-wise sales data
const categoryData = {
    labels: ["Electronics", "Fashion", "Home & Living"],
    datasets: [{
        label: "Category Sales",
        data: [120000, 100000, 82000],
        backgroundColor: [
            "#4285F4",
            "#FF6384",
            "#FFCE56"
        ],
        borderWidth: 2
    }]
};

// Create category pie chart
const categoryCtx = document.getElementById("categoryChart");

new Chart(categoryCtx, {
    type: "pie",
    data: categoryData,
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    }
});

