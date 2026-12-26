function calculateSIP() {
    let p= document.getElementById("amount").value;
    let annualRate= document.getElementById("rate").value;
    let y= document.getElementById("time").value;
    let r= annualRate /12 /100;
    let n= y * 12;

    let FV=p*(((Math.pow(1 + r, n) - 1) / r) * (1 + r));

    document.getElementById("output").innerHTML=
    "Future Value: ₹"+ FV.toFixed(2);
}
