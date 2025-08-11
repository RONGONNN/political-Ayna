
// ===== LOGIN SYSTEM =====
document.getElementById("loginBtn").addEventListener("click", function() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorBox = document.getElementById("loginError");

  if (username === "rongon" && password === "rongon1234") {
    // Hide login, show dashboard
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";
  } else {
    errorBox.style.display = "block";
  }
});

// ===== DASHBOARD CHART =====
const ctx = document.getElementById('activityChart').getContext('2d');

const chartData = {
  labels: ['আওয়ামী লীগ', 'বিএনপি', 'জামায়াত', 'GOP', 'NCP'],
  datasets: [
    {
      label: 'ভালো কাজ',
      data: [3, 1, 0, 2, 1],
      backgroundColor: 'green'
    },
    {
      label: 'সহিংসতা',
      data: [1, 2, 0, 0, 1],
      backgroundColor: 'red'
    },
    {
      label: 'মৃত্যু',
      data: [0, 1, 0, 0, 0],
      backgroundColor: 'black'
    }
  ]
};

const activityChart = new Chart(ctx, {
  type: 'bar',
  data: chartData,
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'দলীয় কর্মকাণ্ডের তুলনা'
      }
    }
  }
});

// ===== FORM HANDLER =====
document.getElementById('updateForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const partyIndex = parseInt(document.getElementById('partySelect').value);
  const good = parseInt(document.getElementById('goodInput').value) || 0;
  const violence = parseInt(document.getElementById('violenceInput').value) || 0;
  const death = parseInt(document.getElementById('deathInput').value) || 0;

  chartData.datasets[0].data[partyIndex] = good;
  chartData.datasets[1].data[partyIndex] = violence;
  chartData.datasets[2].data[partyIndex] = death;

  activityChart.update();
});