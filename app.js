const data = {
    all: [10000, 7600, 5200, 2900],
    organic: [6000, 4920, 3540, 2200],
    paid: [4000, 2680, 1660, 700]
};

const names = [
    "Visit",
    "Sign up",
    "Start lesson",
    "Complete"
];


function draw(k) {
    const d = data[k];

    const fmt = n => n.toLocaleString("en-CA");

    document.getElementById("visitors").textContent = fmt(d[0]);

    document.getElementById("complete").textContent = fmt(d[3]);

    document.getElementById("rate").textContent =
        (d[3] / d[0] * 100).toFixed(1) + "%";


    document.getElementById("funnel").innerHTML = d.map((n, i) => `
        <div class="funnelrow">

            <span>${names[i]}</span>

            <div class="funnelbar">
                <i style="width:${n / d[0] * 100}%"></i>
            </div>

            <b>${fmt(n)}</b>

        </div>
    `).join("");


    document.getElementById("observation").textContent =
        `In the ${k} segment, ${fmt(d[1] - d[2])} users signed up but did not start a lesson. This is a place to investigate, not proof of the cause.`;
}


document.getElementById("segment").onchange = e => {
    draw(e.target.value);
};


draw("all");