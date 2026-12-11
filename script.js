document.addEventListener("DOMContentLoaded", function () {

    // 1. Salam + jam
    var judul = document.querySelector("h1");
    var info = document.createElement("p");
    info.style.textAlign = "center";
    info.style.color = "white";
    info.style.fontWeight = "bold";
    judul.after(info);

    function updateWaktu() {
        var now = new Date();
        var jam = now.getHours();
        var salam = "Selamat Malam";
        if (jam >= 4 && jam < 11) salam = "Selamat Pagi";
        else if (jam >= 11 && jam < 15) salam = "Selamat Siang";
        else if (jam >= 15 && jam < 18) salam = "Selamat Sore";
        info.textContent = salam + "! " + now.toLocaleDateString("id-ID") + " | " + now.toLocaleTimeString("id-ID");
    }
    updateWaktu();
    setInterval(updateWaktu, 1000);

    // 2. Foto bisa diklik untuk diperbesar
    var foto = document.querySelector(".container img");
    if (foto) {
        var besar = false;
        foto.style.cursor = "pointer";
        foto.addEventListener("click", function () {
            besar = !besar;
            foto.style.transform = besar ? "scale(1.4)" : "scale(1)";
        });
    }

    // 3. Tombol ke atas
    var tombol = document.createElement("button");
    tombol.textContent = "↑ Ke Atas";
    tombol.style.position = "fixed";
    tombol.style.bottom = "20px";
    tombol.style.right = "20px";
    tombol.style.display = "none";
    document.body.appendChild(tombol);

    window.addEventListener("scroll", function () {
        tombol.style.display = window.scrollY > 200 ? "block" : "none";
    });
    tombol.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// 4.Menghitung Umur otomatis dari date picker 

var inputTgl = document.getElementById("tanggal lahir");
var teksUmur = document.getElementById("hasil_Umur");

function hitungUmur() {
    if (inputTgl.value) return;

    var tglLahir = new Date(inputTgl.value);
    var hariIni = new Date();
    var umur = hariIni.getFullYear() - tglLahir.getFullYear();
    var selisihbulan = hariIni.getMonth() - tglLahir.getMonth();
}