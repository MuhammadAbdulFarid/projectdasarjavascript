const readLineSync = require("readline-sync");
const chalk = require("chalk");

function kalkulator() {
  console.log(
    chalk.blue("===") +
      chalk.yellow(" KALKULATOR SEDERHANA ") +
      chalk.blue("===")
  );

  while (true) {
    console.log("Oprasi:");
    console.log("1. Penjumlahan (+)");
    console.log("2. Pengurangan (-)");
    console.log("3. Perkalian (*)");
    console.log("4. Pembagian (/)");
    console.log("5. Keluar");

    const pilihan = readLineSync.question("Pilih operasi (1-5): ");

    if (pilihan === "5") {
      console.log(chalk.yellow("Terima kasih!"));
      break;
    }

    const angka1 = parseFloat(
      readLineSync.question("Masukkan angka pertama: ")
    );
    const angka2 = parseFloat(readLineSync.question("Masukkan angka kedua: "));
    let hasil;

    switch (pilihan) {
      case "1":
        hasil = angka1 + angka2;
        console.log(chalk.green(`${angka1} + ${angka2} = ${hasil}`));
        break;
      case "2":
        hasil = angka1 - angka2;
        console.log(chalk.green(`${angka1} - ${angka2} = ${hasil}`));
        break;
      case "3":
        hasil = angka1 * angka2;
        console.log(chalk.green(`${angka1} * ${angka2} = ${hasil}`));
        break;
      case "4":
        if (angka2 === 0) {
          console.log(chalk.red("Error: Tidak bisa dibagi dengan nol!"));
        } else {
          hasil = angka1 / angka2;
          console.log(chalk.green(`${angka1} / ${angka2} = ${hasil}`));
        }
        break;
      default:
        console.log(chalk.red("Pilihan tidak valid!"));
        break;
    }

    readLineSync.question("Tekan Enter untuk melanjutkan...");
  }
}

kalkulator();
